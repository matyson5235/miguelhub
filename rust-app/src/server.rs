use rust_embed::RustEmbed;
use std::io::Error as IoError;
use std::sync::{Arc, Mutex};
use std::thread::{self, JoinHandle};
use tiny_http::{Header, Method, Request, Response, Server, StatusCode};

/// The compiled Miguel Hub web app is embedded into the executable, so the
/// installed desktop app never depends on files sitting next to the binary.
#[derive(RustEmbed)]
#[folder = "../dist/"]
struct Assets;

/// Handle to the loopback-only asset server started for the webview.
pub struct ServerHandle {
    url: String,
    server: Arc<Server>,
    thread: Option<JoinHandle<()>>,
}

impl ServerHandle {
    /// Origin the webview should load, for example `http://127.0.0.1:49152/`.
    pub fn url(&self) -> &str {
        &self.url
    }

    /// Stops the server and waits for its background thread to exit.
    pub fn shutdown(mut self) {
        self.stop();
    }

    fn stop(&mut self) {
        self.server.unblock();
        if let Some(thread) = self.thread.take() {
            let _ = thread.join();
        }
    }

    #[cfg(test)]
    fn port(&self) -> u16 {
        use std::net::SocketAddr;

        self.url
            .trim_start_matches("http://")
            .trim_end_matches('/')
            .parse::<SocketAddr>()
            .expect("server handle URL should contain a socket address")
            .port()
    }
}

impl Drop for ServerHandle {
    fn drop(&mut self) {
        self.stop();
    }
}

/// Preferred loopback port. A stable origin lets the desktop webview keep its
/// local storage (favorites, room code, Firebase session) across launches.
/// If another process owns the port, fall back to an ephemeral one.
const PREFERRED_PORT: u16 = 47_821;

/// True when another Miguel Hub Desktop instance already listens on the
/// preferred port. A second launch then exits instead of moving to a new
/// origin, which would lose the saved login and local data.
pub fn running_instance() -> bool {
    use std::net::{SocketAddr, TcpStream};
    use std::time::Duration;

    let addr = SocketAddr::from(([127, 0, 0, 1], PREFERRED_PORT));
    let Ok(mut stream) = TcpStream::connect_timeout(&addr, Duration::from_millis(300)) else {
        return false;
    };
    let _ = stream.set_read_timeout(Some(Duration::from_millis(800)));
    let _ = stream.set_write_timeout(Some(Duration::from_millis(800)));
    let request = format!(
        "GET /__miguelhub_ping HTTP/1.1\r\nHost: 127.0.0.1:{PREFERRED_PORT}\r\nConnection: close\r\n\r\n"
    );
    if std::io::Write::write_all(&mut stream, request.as_bytes()).is_err() {
        return false;
    }
    let mut response = String::new();
    let _ = std::io::Read::read_to_string(&mut stream, &mut response);
    // Older builds answer the ping path with the app's SPA page, so accept both.
    response.contains("miguelhub-instance") || response.contains("Miguel Hub")
}

/// Serves the embedded web bundle on a `127.0.0.1` port.
pub fn start() -> Result<ServerHandle, Box<dyn std::error::Error + Send + Sync>> {
    let server =
        Server::http(("127.0.0.1", PREFERRED_PORT)).or_else(|_| Server::http(("127.0.0.1", 0)))?;
    let addr = server
        .server_addr()
        .to_ip()
        .ok_or_else(|| IoError::other("asset server did not bind to an IP address"))?;
    let url = format!("http://{addr}/");
    let server = Arc::new(server);
    let auth_payload: Arc<Mutex<Option<String>>> = Arc::new(Mutex::new(None));

    let loop_server = Arc::clone(&server);
    let loop_auth_payload = Arc::clone(&auth_payload);
    let thread = thread::Builder::new()
        .name("miguelhub-assets".to_owned())
        .spawn(move || {
            for request in loop_server.incoming_requests() {
                handle_request(request, &loop_auth_payload);
            }
        })?;

    Ok(ServerHandle {
        url,
        server,
        thread: Some(thread),
    })
}

#[derive(Debug, PartialEq, Eq)]
enum Route {
    Asset(String),
    SpaFallback,
    BadRequest,
    NotFound,
}

fn handle_request(request: Request, auth_payload: &Arc<Mutex<Option<String>>>) {
    let method = request.method().clone();

    if method != Method::Get && method != Method::Head {
        let response = Response::from_string("Method Not Allowed")
            .with_status_code(StatusCode(405))
            .with_header(header("Allow", "GET, HEAD"))
            .with_header(header("Content-Type", "text/plain; charset=utf-8"));
        let _ = request.respond(response);
        return;
    }

    let raw_url = request.url().to_owned();
    let path = raw_url.split(['?', '#']).next().unwrap_or("/");
    let is_head = method == Method::Head;

    if path == "/__desktop_auth" || path == "/__desktop_auth_result" {
        handle_desktop_auth(request, &raw_url, path, is_head, auth_payload);
        return;
    }

    if path == "/__miguelhub_ping" {
        let _ = respond(
            request,
            200,
            "text/plain; charset=utf-8",
            Some("no-store"),
            b"miguelhub-instance".to_vec(),
            is_head,
        );
        return;
    }

    let route = route_for(&raw_url);

    match route {
        Route::Asset(relative_path) => serve_asset(request, &relative_path, is_head),
        Route::SpaFallback => serve_asset(request, "index.html", is_head),
        Route::BadRequest => {
            let _ = respond(
                request,
                400,
                "text/plain; charset=utf-8",
                Some("no-store"),
                b"Bad Request".to_vec(),
                is_head,
            );
        }
        Route::NotFound => {
            let _ = respond(
                request,
                404,
                "text/plain; charset=utf-8",
                Some("no-store"),
                b"Not Found".to_vec(),
                is_head,
            );
        }
    }
}

/// Desktop Google sign-in handoff. The system browser returns the Google
/// credential to this loopback-only endpoint and the webview polls for it.
fn handle_desktop_auth(
    request: Request,
    raw_url: &str,
    path: &str,
    is_head: bool,
    auth_payload: &Arc<Mutex<Option<String>>>,
) {
    if path == "/__desktop_auth_result" {
        let payload = auth_payload
            .lock()
            .ok()
            .and_then(|mut slot| slot.take())
            .unwrap_or_else(|| "null".to_owned());
        let _ = respond(
            request,
            200,
            "application/json; charset=utf-8",
            Some("no-store"),
            payload.into_bytes(),
            is_head,
        );
        return;
    }

    let payload = query_param(raw_url, "payload")
        .filter(|value| value.len() <= 16_384 && value.trim_start().starts_with('{'));
    let Some(payload) = payload else {
        let _ = respond(
            request,
            400,
            "text/plain; charset=utf-8",
            Some("no-store"),
            b"Missing sign-in payload".to_vec(),
            is_head,
        );
        return;
    };

    if let Ok(mut slot) = auth_payload.lock() {
        *slot = Some(payload);
    }

    const PAGE: &str = r#"<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Miguel Hub sign-in complete</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0c0c0e; color: #f4f4f5; font: 16px/1.5 system-ui, sans-serif; }
  main { max-width: 420px; padding: 28px; text-align: center; }
  h1 { font-size: 22px; margin: 0 0 10px; }
  p { margin: 0; color: #a1a1aa; }
</style>
</head>
<body>
<main>
  <h1>You're signed in</h1>
  <p>You can close this tab and return to Miguel Hub Desktop.</p>
</main>
</body>
</html>
"#;

    let _ = respond(
        request,
        200,
        "text/html; charset=utf-8",
        Some("no-store"),
        PAGE.as_bytes().to_vec(),
        is_head,
    );
}

fn query_param(raw_url: &str, key: &str) -> Option<String> {
    let query = raw_url.split_once('?')?.1.split('#').next()?;
    for pair in query.split('&') {
        let (name, value) = pair.split_once('=')?;
        if name == key {
            return percent_decode(value);
        }
    }
    None
}

fn serve_asset(request: Request, relative_path: &str, is_head: bool) {
    let Some(asset) = Assets::get(relative_path) else {
        let _ = respond(
            request,
            404,
            "text/plain; charset=utf-8",
            Some("no-store"),
            b"Not Found".to_vec(),
            is_head,
        );
        return;
    };

    let content_type = content_type_for(relative_path);
    let cache_control = cache_control_for(relative_path);
    let _ = respond(
        request,
        200,
        &content_type,
        Some(cache_control),
        asset.data.into_owned(),
        is_head,
    );
}

fn respond(
    request: Request,
    status: u16,
    content_type: &str,
    cache_control: Option<&str>,
    body: Vec<u8>,
    is_head: bool,
) -> std::io::Result<()> {
    let mut response = if is_head {
        Response::empty(StatusCode(status)).boxed()
    } else {
        Response::from_data(body).boxed()
    }
    .with_status_code(StatusCode(status))
    .with_header(header("Content-Type", content_type))
    .with_header(header("X-Content-Type-Options", "nosniff"));

    if let Some(cache_control) = cache_control {
        response = response.with_header(header("Cache-Control", cache_control));
    }

    request.respond(response)
}

fn route_for(raw_url: &str) -> Route {
    let raw_path = raw_url.split(['?', '#']).next().unwrap_or("/");

    let Some(decoded) = percent_decode(raw_path) else {
        return Route::BadRequest;
    };

    // Reject backslashes and NUL bytes rather than trying to normalise them.
    if decoded.contains('\\') || decoded.contains('\0') {
        return Route::BadRequest;
    }

    let mut relative = decoded.trim_start_matches('/').to_owned();
    if relative.is_empty() {
        return Route::Asset("index.html".to_owned());
    }

    let had_trailing_slash = relative.ends_with('/');
    if had_trailing_slash {
        relative.push_str("index.html");
    }

    if relative
        .split('/')
        .any(|segment| segment == ".." || segment == ".")
    {
        return Route::BadRequest;
    }

    if Assets::get(&relative).is_some() {
        return Route::Asset(relative);
    }

    let last_segment = relative.rsplit('/').next().unwrap_or("");
    let looks_like_file = last_segment.contains('.');

    if had_trailing_slash || !looks_like_file {
        Route::SpaFallback
    } else {
        Route::NotFound
    }
}

fn header(name: &'static str, value: &str) -> Header {
    Header::from_bytes(name.as_bytes(), value.as_bytes())
        .expect("static header names and ASCII values should be valid")
}

fn content_type_for(relative_path: &str) -> String {
    let mime = mime_guess::from_path(relative_path).first_or_octet_stream();
    let mut value = mime.to_string();
    if value.starts_with("text/")
        || value == "application/javascript"
        || value == "application/json"
        || value == "image/svg+xml"
    {
        value.push_str("; charset=utf-8");
    }
    value
}

fn cache_control_for(relative_path: &str) -> &'static str {
    if relative_path == "index.html" {
        "no-cache"
    } else if relative_path.starts_with("assets/") || relative_path.starts_with("fonts/") {
        "public, max-age=31536000, immutable"
    } else {
        "public, max-age=3600"
    }
}

fn percent_decode(input: &str) -> Option<String> {
    let bytes = input.as_bytes();
    let mut output = Vec::with_capacity(bytes.len());
    let mut index = 0;

    while index < bytes.len() {
        if bytes[index] == b'%' {
            let high = hex_value(*bytes.get(index + 1)?)?;
            let low = hex_value(*bytes.get(index + 2)?)?;
            output.push((high << 4) | low);
            index += 3;
        } else {
            output.push(bytes[index]);
            index += 1;
        }
    }

    String::from_utf8(output).ok()
}

fn hex_value(byte: u8) -> Option<u8> {
    match byte {
        b'0'..=b'9' => Some(byte - b'0'),
        b'a'..=b'f' => Some(byte - b'a' + 10),
        b'A'..=b'F' => Some(byte - b'A' + 10),
        _ => None,
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::io::{Read, Write};
    use std::net::TcpStream;
    use std::time::Duration;

    fn request(port: u16, method: &str, path: &str) -> (u16, String, Vec<u8>) {
        let mut stream = TcpStream::connect(("127.0.0.1", port)).expect("connect to asset server");
        stream
            .set_read_timeout(Some(Duration::from_secs(5)))
            .expect("set read timeout");
        write!(
            stream,
            "{method} {path} HTTP/1.1\r\nHost: 127.0.0.1\r\nConnection: close\r\n\r\n"
        )
        .expect("write request");

        let mut raw = Vec::new();
        stream.read_to_end(&mut raw).expect("read response");
        let split = raw
            .windows(4)
            .position(|window| window == b"\r\n\r\n")
            .expect("response headers should end with a blank line");
        let head = String::from_utf8_lossy(&raw[..split]).to_ascii_lowercase();
        let body = raw[split + 4..].to_vec();
        let status = head
            .lines()
            .next()
            .and_then(|line| line.split_whitespace().nth(1))
            .and_then(|value| value.parse::<u16>().ok())
            .expect("HTTP status line");
        (status, head, body)
    }

    #[test]
    fn route_resolution_handles_assets_spa_routes_and_traversal() {
        assert_eq!(route_for("/"), Route::Asset("index.html".to_owned()));
        assert_eq!(
            route_for("/?utm_source=test"),
            Route::Asset("index.html".to_owned())
        );
        assert_eq!(route_for("/privacy"), Route::SpaFallback);
        assert_eq!(route_for("/privacy/"), Route::SpaFallback);
        assert_eq!(
            route_for("/favicon.svg"),
            Route::Asset("favicon.svg".to_owned())
        );
        assert_eq!(route_for("/assets/missing.js"), Route::NotFound);
        assert_eq!(route_for("/..%2fCargo.toml"), Route::BadRequest);
        assert_eq!(route_for("/%5cwindows"), Route::BadRequest);
        assert_eq!(route_for("/%zz"), Route::BadRequest);
    }

    #[test]
    fn serves_index_assets_spa_routes_and_errors() {
        let handle = start().expect("start asset server");
        let port = handle.port();

        let (status, head, body) = request(port, "GET", "/");
        assert_eq!(status, 200);
        assert!(head.contains("content-type: text/html"));
        assert!(head.contains("cache-control: no-cache"));
        assert!(head.contains("x-content-type-options: nosniff"));
        assert!(String::from_utf8_lossy(&body).contains("Miguel Hub"));

        let (status, head, body) = request(port, "GET", "/favicon.svg");
        assert_eq!(status, 200);
        assert!(head.contains("content-type: image/svg+xml"));
        assert!(String::from_utf8_lossy(&body).contains("<svg"));

        let (status, head, _) = request(port, "GET", "/privacy");
        assert_eq!(status, 200);
        assert!(head.contains("content-type: text/html"));

        let (status, _, _) = request(port, "GET", "/assets/does-not-exist.js");
        assert_eq!(status, 404);

        let (status, head, _) = request(port, "HEAD", "/");
        assert_eq!(status, 200);
        assert!(head.contains("content-type: text/html"));

        let (status, head, _) = request(port, "POST", "/");
        assert_eq!(status, 405);
        assert!(head.contains("allow: get, head"));
    }

    #[test]
    fn hands_desktop_auth_payload_to_the_webview_once() {
        let handle = start().expect("start asset server");
        let port = handle.port();

        let (status, head, body) = request(
            port,
            "GET",
            "/__desktop_auth?payload=%7B%22idToken%22%3A%22abc%22%7D",
        );
        assert_eq!(status, 200);
        assert!(head.contains("text/html"));
        assert!(String::from_utf8_lossy(&body).contains("signed in"));

        let (status, head, body) = request(port, "GET", "/__desktop_auth_result");
        assert_eq!(status, 200);
        assert!(head.contains("application/json"));
        assert_eq!(String::from_utf8_lossy(&body), "{\"idToken\":\"abc\"}");

        let (status, _, body) = request(port, "GET", "/__desktop_auth_result");
        assert_eq!(status, 200);
        assert_eq!(String::from_utf8_lossy(&body), "null");

        let (status, _, _) = request(port, "GET", "/__desktop_auth");
        assert_eq!(status, 400);
    }

    #[test]
    fn responds_to_instance_ping() {
        let handle = start().expect("start asset server");
        let port = handle.port();
        let (status, _, body) = request(port, "GET", "/__miguelhub_ping");
        assert_eq!(status, 200);
        assert_eq!(String::from_utf8_lossy(&body), "miguelhub-instance");
        if port == PREFERRED_PORT {
            assert!(running_instance());
        }
    }

    #[test]
    fn serves_the_hashed_javascript_bundle() {
        let handle = start().expect("start asset server");
        let port = handle.port();

        let js_path = Assets::iter()
            .find(|path| path.starts_with("assets/") && path.ends_with(".js"))
            .map(|path| format!("/{path}"))
            .expect("dist should contain a hashed JavaScript bundle");

        let (status, head, body) = request(port, "GET", &js_path);
        assert_eq!(status, 200);
        assert!(head.contains("content-type: text/javascript"));
        assert!(head.contains("cache-control: public, max-age=31536000, immutable"));
        assert!(body.len() > 10_000);
    }
}
