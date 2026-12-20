#![cfg_attr(
    all(not(debug_assertions), target_os = "windows"),
    windows_subsystem = "windows"
)]

mod server;

use std::env;
use std::error::Error;
use std::fs;
use std::io::{Read, Write};
use std::net::TcpStream;
use std::path::{Path, PathBuf};
use std::time::{Duration, SystemTime, UNIX_EPOCH};
use tao::{
    dpi::LogicalSize,
    event::{Event, WindowEvent},
    event_loop::{ControlFlow, EventLoop},
    window::{Icon, WindowBuilder},
};
use wry::{NewWindowResponse, PageLoadEvent, WebContext, WebViewBuilder};

type AppResult<T> = Result<T, Box<dyn Error + Send + Sync>>;

const DEBUG_DIAGNOSTICS_SCRIPT: &str = r#"
(() => {
  const send = (message) => {
    try { window.ipc.postMessage(String(message).slice(0, 1500)); } catch (_) {}
  };
  window.addEventListener('error', (event) => {
    send('ERROR ' + event.message + ' @ ' + event.filename + ':' + event.lineno + ':' + event.colno);
  });
  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason;
    send('REJECTION ' + ((reason && (reason.stack || reason.message)) || reason));
  });
  window.addEventListener('DOMContentLoaded', () => {
    send('DOMContentLoaded bodyChildren=' + document.body.children.length);
  });
  window.addEventListener('load', () => send('LOAD title=' + document.title));
  setTimeout(() => {
    const root = document.getElementById('root');
    const text = (document.body.innerText || '').slice(0, 160).replace(/\s+/g, ' ');
    send('AFTER_5S rootChildren=' + (root ? root.children.length : 'missing') + ' text=' + text);
  }, 5000);
})();
"#;

const APP_NAME: &str = "Miguel Hub";
const WINDOW_ICON_PNG: &[u8] = include_bytes!("../icons/icon-256.png");
const MIN_WINDOW_WIDTH: f64 = 360.0;
const MIN_WINDOW_HEIGHT: f64 = 520.0;
const DEFAULT_WINDOW_WIDTH: f64 = 1280.0;
const DEFAULT_WINDOW_HEIGHT: f64 = 820.0;

const HELP: &str = "\
Miguel Hub Desktop — the meme, brainrot and funk vault in a native window

USAGE:
    miguelhub-desktop [OPTIONS]

OPTIONS:
    -h, --help        Show this help message and exit
    -V, --version     Show the app version and exit
        --smoke-test  Start the embedded asset server, verify it serves the
                      bundled web app, then exit without opening a window

ENVIRONMENT:
    MIGUELHUB_DEV_URL       Load a Vite dev server URL instead of the embedded
                            bundle (for example http://localhost:5173)
    MIGUELHUB_DOWNLOAD_DIR  Folder where exported files are saved
                            (defaults to ~/Downloads)
";

fn main() {
    if let Err(error) = run() {
        let mut message = format!("{APP_NAME}: {error}");
        let text = message.to_ascii_lowercase();
        if text.contains("webview2") {
            #[cfg(target_os = "windows")]
            {
                if let Some(folder) = find_webview2_runtime() {
                    message.push_str(&format!(
                        "\n\nA WebView2 Runtime was found at {}, but it could not start. Re-run the Miguel Hub installer to repair the app, or install the latest Microsoft Edge WebView2 Runtime.",
                        folder.display()
                    ));
                } else {
                    message.push_str(
                        "\n\nInstall the Microsoft Edge WebView2 Runtime, then open Miguel Hub again.",
                    );
                }
            }
            #[cfg(not(target_os = "windows"))]
            {
                message.push_str(
                    "\n\nInstall the Microsoft Edge WebView2 Runtime, then open Miguel Hub again.",
                );
            }
        }
        eprintln!("{message}");
        #[cfg(target_os = "windows")]
        show_windows_error(&message);
        std::process::exit(1);
    }
}

/// Locate an installed Microsoft Edge WebView2 Runtime so the app can point
/// the loader at it directly. This also works for per-user installs that older
/// registry-only checks can miss.
#[cfg(target_os = "windows")]
fn find_webview2_runtime() -> Option<PathBuf> {
    let mut roots: Vec<PathBuf> = Vec::new();
    if let Some(existing) = env::var_os("WEBVIEW2_BROWSER_EXECUTABLE_FOLDER") {
        let path = PathBuf::from(existing);
        if path.join("msedgewebview2.exe").is_file() {
            return Some(path);
        }
    }
    if let Some(local) = env::var_os("LOCALAPPDATA") {
        roots.push(
            PathBuf::from(local)
                .join("Microsoft")
                .join("EdgeWebView")
                .join("Application"),
        );
    }
    for key in [
        "ProgramFiles(x86)",
        "ProgramFiles",
        "PROGRAMFILES(X86)",
        "PROGRAMFILES",
    ] {
        if let Some(base) = env::var_os(key) {
            let root = PathBuf::from(base)
                .join("Microsoft")
                .join("EdgeWebView")
                .join("Application");
            if !roots.iter().any(|candidate| candidate == &root) {
                roots.push(root);
            }
        }
    }

    let mut best: Option<(Vec<u64>, PathBuf)> = None;
    for root in roots {
        let Ok(entries) = fs::read_dir(&root) else {
            continue;
        };
        for entry in entries.flatten() {
            let path = entry.path();
            if !path.join("msedgewebview2.exe").is_file() {
                continue;
            }
            let version: Vec<u64> = entry
                .file_name()
                .to_string_lossy()
                .split('.')
                .map_while(|part| part.parse::<u64>().ok())
                .collect();
            if best.as_ref().is_none_or(|(current, _)| version > *current) {
                best = Some((version, path));
            }
        }
    }
    best.map(|(_, path)| path)
}

#[cfg(target_os = "windows")]
fn run_webview2_bootstrapper(path: &Path) -> Result<(), String> {
    use std::os::windows::process::CommandExt;

    let status = std::process::Command::new(path)
        .args(["/silent", "/install"])
        .creation_flags(0x0800_0000) // CREATE_NO_WINDOW
        .status()
        .map_err(|error| format!("could not run {}: {error}", path.display()))?;
    if status.success() {
        Ok(())
    } else {
        Err(format!(
            "WebView2 bootstrapper exited with {}",
            status.code().unwrap_or(-1)
        ))
    }
}

#[cfg(target_os = "windows")]
fn prepare_windows_webview2() {
    if let Some(folder) = find_webview2_runtime() {
        env::set_var("WEBVIEW2_BROWSER_EXECUTABLE_FOLDER", folder);
        return;
    }

    // Fall back to the bootstrapper installed next to the executable and
    // install the Evergreen runtime per-user, then retry detection.
    let Some(exe_dir) = env::current_exe()
        .ok()
        .and_then(|path| path.parent().map(Path::to_path_buf))
    else {
        return;
    };
    for name in [
        "MicrosoftEdgeWebview2Setup.exe",
        "MicrosoftEdgeWebView2Setup.exe",
    ] {
        let bootstrapper = exe_dir.join(name);
        if !bootstrapper.is_file() {
            continue;
        }
        let _ = run_webview2_bootstrapper(&bootstrapper);
        if let Some(folder) = find_webview2_runtime() {
            env::set_var("WEBVIEW2_BROWSER_EXECUTABLE_FOLDER", folder);
            return;
        }
    }
}

#[cfg(target_os = "windows")]
fn show_windows_error(message: &str) {
    use std::ffi::OsStr;
    use std::os::windows::ffi::OsStrExt;

    #[link(name = "user32")]
    extern "system" {
        fn MessageBoxW(
            window: *mut std::ffi::c_void,
            text: *const u16,
            caption: *const u16,
            flags: u32,
        ) -> i32;
    }

    let wide = |value: &str| -> Vec<u16> {
        OsStr::new(value)
            .encode_wide()
            .chain(std::iter::once(0))
            .collect()
    };
    let text = wide(message);
    let caption = wide(APP_NAME);
    // MB_OK | MB_ICONERROR
    unsafe {
        MessageBoxW(
            std::ptr::null_mut(),
            text.as_ptr(),
            caption.as_ptr(),
            0x0000_0010,
        );
    }
}

fn run() -> AppResult<()> {
    let mut smoke_test = false;

    for argument in env::args().skip(1) {
        match argument.as_str() {
            "-h" | "--help" => {
                print!("{HELP}");
                return Ok(());
            }
            "-V" | "--version" => {
                println!("miguelhub-desktop {}", env!("CARGO_PKG_VERSION"));
                return Ok(());
            }
            "--smoke-test" => smoke_test = true,
            other => {
                return Err(format!("unknown argument `{other}`\n\n{HELP}").into());
            }
        }
    }

    if smoke_test {
        return smoke_test_assets();
    }

    // One window per user. A second launch exits so the saved login and local
    // data stay on the stable loopback origin instead of moving to a new port.
    let has_dev_url = env::var("MIGUELHUB_DEV_URL")
        .ok()
        .is_some_and(|value| !value.trim().is_empty());
    if !has_dev_url && server::running_instance() {
        return Ok(());
    }

    #[cfg(target_os = "windows")]
    prepare_windows_webview2();

    run_gui()
}

/// Persistent webview profile folder so login, favorites and local data survive
/// every restart on all three platforms.
fn webview_data_dir() -> Option<PathBuf> {
    #[cfg(target_os = "windows")]
    {
        env::var_os("LOCALAPPDATA").map(|base| PathBuf::from(base).join("MiguelHub"))
    }
    #[cfg(target_os = "macos")]
    {
        env::var_os("HOME").map(|home| {
            PathBuf::from(home)
                .join("Library")
                .join("Application Support")
                .join("MiguelHub")
        })
    }
    #[cfg(all(unix, not(target_os = "macos")))]
    {
        let base = env::var_os("XDG_DATA_HOME").map(PathBuf::from).or_else(|| {
            env::var_os("HOME").map(|home| PathBuf::from(home).join(".local").join("share"))
        });
        base.map(|dir| dir.join("miguelhub-desktop"))
    }
}

fn run_gui() -> AppResult<()> {
    // WebKitGTK's DMA-BUF renderer can show a blank window on some Linux GPU
    // and virtual-machine setups. The safer renderer is fast enough for this UI.
    #[cfg(target_os = "linux")]
    if env::var_os("WEBKIT_DISABLE_DMABUF_RENDERER").is_none() {
        env::set_var("WEBKIT_DISABLE_DMABUF_RENDERER", "1");
    }

    let dev_url = env::var("MIGUELHUB_DEV_URL")
        .ok()
        .map(|value| value.trim().to_owned())
        .filter(|value| !value.is_empty());

    // Keep the asset server alive for as long as the window exists.
    let asset_server = match dev_url {
        Some(_) => None,
        None => Some(server::start()?),
    };

    let start_url = match (&dev_url, &asset_server) {
        (Some(url), _) => url.clone(),
        (None, Some(server)) => server.url().to_owned(),
        (None, None) => unreachable!("either a dev URL or an asset server must exist"),
    };

    let app_origin = origin_of(&start_url);

    #[cfg(target_os = "macos")]
    let event_loop = {
        use tao::platform::macos::{ActivationPolicy, EventLoopExtMacOS};
        let mut event_loop = EventLoop::new();
        event_loop.set_activation_policy(ActivationPolicy::Regular);
        event_loop
    };
    #[cfg(not(target_os = "macos"))]
    let event_loop = EventLoop::new();

    let window = WindowBuilder::new()
        .with_title(APP_NAME)
        .with_inner_size(LogicalSize::new(
            DEFAULT_WINDOW_WIDTH,
            DEFAULT_WINDOW_HEIGHT,
        ))
        .with_min_inner_size(LogicalSize::new(MIN_WINDOW_WIDTH, MIN_WINDOW_HEIGHT))
        .with_window_icon(load_window_icon())
        .build(&event_loop)?;

    let navigation_origin = app_origin.clone();
    let popup_origin = app_origin;
    let debug_diagnostics = env::var_os("MIGUELHUB_DESKTOP_DEBUG").is_some();

    let data_dir = webview_data_dir();
    if let Some(dir) = &data_dir {
        let _ = fs::create_dir_all(dir);
    }
    let mut web_context = WebContext::new(data_dir);
    let mut webview_builder = WebViewBuilder::new_with_web_context(&mut web_context)
        .with_url(&start_url)
        .with_background_color((12, 12, 14, 255))
        .with_clipboard(true)
        .with_hotkeys_zoom(true)
        .with_initialization_script("window.__MIGUELHUB_DESKTOP__ = true;")
        .with_devtools(cfg!(debug_assertions) || debug_diagnostics)
        .with_navigation_handler(move |url| {
            // Keep Firebase auth pages inside the webview; sending them to the
            // system browser only shows a blank Firebase site.
            if is_app_url(&url, &navigation_origin) || is_media_embed_url(&url) || is_auth_url(&url)
            {
                true
            } else {
                open_external(&url);
                false
            }
        })
        .with_new_window_req_handler(move |url, _features| {
            if is_app_url(&url, &popup_origin) || is_auth_url(&url) {
                NewWindowResponse::Allow
            } else {
                open_external(&url);
                NewWindowResponse::Deny
            }
        })
        .with_download_started_handler(|url, destination| {
            match prepare_download(&url, destination) {
                Ok(()) => true,
                Err(error) => {
                    eprintln!("{APP_NAME}: blocked download from {url}: {error}");
                    false
                }
            }
        })
        .with_download_completed_handler(|url, path, success| {
            if success {
                match path {
                    Some(path) => eprintln!("{APP_NAME}: saved download to {}", path.display()),
                    None => eprintln!("{APP_NAME}: download finished: {url}"),
                }
            } else {
                eprintln!("{APP_NAME}: download failed: {url}");
            }
        });

    if debug_diagnostics {
        webview_builder = webview_builder
            .with_on_page_load_handler(|event, url| match event {
                PageLoadEvent::Started => eprintln!("[debug] page load started: {url}"),
                PageLoadEvent::Finished => eprintln!("[debug] page load finished: {url}"),
            })
            .with_ipc_handler(|request| eprintln!("[debug] webview: {}", request.body()))
            .with_initialization_script(DEBUG_DIAGNOSTICS_SCRIPT);
    }

    // On Linux, attach the WebView directly to tao's GTK window. wry's default
    // X11 path wraps the window in a foreign GdkWindow, which can paint a blank
    // window on WebKitGTK 2.52 and does not support native Wayland.
    #[cfg(target_os = "linux")]
    let webview = {
        use gtk::prelude::{Cast, ContainerExt};
        use tao::platform::unix::WindowExtUnix;
        use wry::WebViewBuilderExtUnix;
        let gtk_window = window.gtk_window();
        // tao's GtkApplicationWindow already holds a GtkBox child; add the
        // WebView to that box instead of replacing the window's single child.
        let box_container = gtk_window
            .children()
            .into_iter()
            .find_map(|child| child.downcast::<gtk::Box>().ok());
        if let Some(container) = box_container {
            webview_builder.build_gtk(&container)?
        } else {
            webview_builder.build_gtk(gtk_window)?
        }
    };
    #[cfg(not(target_os = "linux"))]
    let webview = webview_builder.build(&window)?;

    event_loop.run(move |event, _, control_flow| {
        *control_flow = ControlFlow::Wait;

        // Keep the window, webview and asset server alive for the whole loop.
        let _keep_alive = (&window, &webview, &asset_server);

        if let Event::WindowEvent {
            event: WindowEvent::CloseRequested | WindowEvent::Destroyed,
            ..
        } = event
        {
            *control_flow = ControlFlow::Exit;
        }
    });
}

fn load_window_icon() -> Option<Icon> {
    let image = image::load_from_memory(WINDOW_ICON_PNG).ok()?.into_rgba8();
    let (width, height) = image.dimensions();
    Icon::from_rgba(image.into_raw(), width, height).ok()
}

fn origin_of(url: &str) -> String {
    match url.split_once("://") {
        Some((scheme, rest)) => {
            let authority = rest.split(['/', '?', '#']).next().unwrap_or(rest);
            format!("{scheme}://{authority}")
        }
        None => url.to_owned(),
    }
}

fn is_app_url(candidate: &str, origin: &str) -> bool {
    if candidate == "about:blank"
        || candidate.starts_with("data:")
        || candidate.starts_with("blob:")
        || candidate.starts_with("javascript:")
    {
        return true;
    }

    let Some(rest) = candidate.strip_prefix(origin) else {
        return false;
    };

    rest.is_empty() || rest.starts_with(['/', '?', '#'])
}

/// Firebase Auth and Google sign-in endpoints stay inside the app webview.
fn is_auth_url(candidate: &str) -> bool {
    let lower = candidate.to_ascii_lowercase();
    let Some((scheme, rest)) = lower.split_once("://") else {
        return false;
    };
    if scheme != "https" && scheme != "http" {
        return false;
    }
    let authority = rest.split(['/', '?', '#']).next().unwrap_or(rest);
    let authority = authority.rsplit('@').next().unwrap_or(authority);
    let host = authority.split(':').next().unwrap_or(authority);
    [
        "firebaseapp.com",
        "firebase.com",
        "accounts.google.com",
        "google.com",
        "googleusercontent.com",
        "gstatic.com",
        "apis.google.com",
    ]
    .iter()
    .any(|domain| host == *domain || host.ends_with(&format!(".{domain}")))
}

fn is_media_embed_url(candidate: &str) -> bool {
    let lower = candidate.to_ascii_lowercase();
    let Some((scheme, rest)) = lower.split_once("://") else {
        return false;
    };
    if scheme != "https" && scheme != "http" {
        return false;
    }
    let authority = rest.split(['/', '?', '#']).next().unwrap_or(rest);
    let authority = authority.rsplit('@').next().unwrap_or(authority);
    let host = authority.split(':').next().unwrap_or(authority);
    [
        "youtube.com",
        "youtube-nocookie.com",
        "ytimg.com",
        "googlevideo.com",
    ]
    .iter()
    .any(|domain| host == *domain || host.ends_with(&format!(".{domain}")))
}

fn open_external(url: &str) {
    let lower = url.to_ascii_lowercase();
    let allowed = lower.starts_with("https://")
        || lower.starts_with("http://")
        || lower.starts_with("mailto:");

    if !allowed {
        eprintln!("{APP_NAME}: blocked external URL {url}");
        return;
    }

    if let Err(error) = open::that_detached(url) {
        eprintln!("{APP_NAME}: could not open {url} in the default browser: {error}");
    }
}

fn downloads_dir() -> Option<PathBuf> {
    if let Some(override_dir) = env::var_os("MIGUELHUB_DOWNLOAD_DIR") {
        if !override_dir.is_empty() {
            return Some(PathBuf::from(override_dir));
        }
    }

    let home = env::var_os("HOME")
        .or_else(|| env::var_os("USERPROFILE"))
        .map(PathBuf::from)?;

    Some(home.join("Downloads"))
}

fn prepare_download(url: &str, destination: &mut PathBuf) -> Result<(), String> {
    let folder =
        downloads_dir().ok_or_else(|| "could not locate the Downloads folder".to_owned())?;
    fs::create_dir_all(&folder)
        .map_err(|error| format!("could not create {}: {error}", folder.display()))?;

    let file_name = suggested_file_name(url, destination)
        .unwrap_or_else(|| format!("miguelhub-export-{}.wav", unix_timestamp()));
    let target = unique_destination(&folder, &file_name);

    *destination = target;
    Ok(())
}

fn suggested_file_name(url: &str, destination: &Path) -> Option<String> {
    if let Some(name) = destination
        .file_name()
        .and_then(|name| name.to_str())
        .filter(|name| !name.trim().is_empty() && !name.starts_with('.'))
    {
        return Some(sanitize_file_name(name));
    }

    let lower = url.to_ascii_lowercase();
    if lower.starts_with("http://") || lower.starts_with("https://") {
        let path = url.split(['?', '#']).next().unwrap_or(url);
        let segment = path.rsplit('/').next().unwrap_or("");
        let decoded = percent_decode(segment);
        if !decoded.is_empty() {
            return Some(sanitize_file_name(&decoded));
        }
    }

    None
}

fn sanitize_file_name(name: &str) -> String {
    let mut cleaned: String = name
        .chars()
        .map(|character| match character {
            '/' | '\\' | ':' | '*' | '?' | '"' | '<' | '>' | '|' => '_',
            character if character.is_control() => '_',
            character => character,
        })
        .collect();

    cleaned = cleaned.trim().trim_matches('.').trim().to_owned();

    if cleaned.is_empty() {
        cleaned = "download".to_owned();
    }

    // Keep well below common 255-byte filename limits while keeping the extension.
    if cleaned.chars().count() > 120 {
        let extension = Path::new(&cleaned)
            .extension()
            .and_then(|value| value.to_str())
            .map(|value| format!(".{value}"))
            .unwrap_or_default();
        let keep = 120usize.saturating_sub(extension.chars().count());
        let stem: String = cleaned.chars().take(keep).collect();
        cleaned = format!("{stem}{extension}");
    }

    let upper = cleaned.to_ascii_uppercase();
    let reserved = matches!(upper.as_str(), "CON" | "PRN" | "AUX" | "NUL")
        || (upper.len() == 4
            && (upper.starts_with("COM") || upper.starts_with("LPT"))
            && upper.as_bytes()[3].is_ascii_digit());

    if reserved {
        cleaned.insert(0, '_');
    }

    cleaned
}

fn unique_destination(folder: &Path, file_name: &str) -> PathBuf {
    let candidate = folder.join(file_name);
    if !candidate.exists() {
        return candidate;
    }

    let path = Path::new(file_name);
    let stem = path
        .file_stem()
        .and_then(|value| value.to_str())
        .unwrap_or(file_name);
    let extension = path.extension().and_then(|value| value.to_str());

    for index in 1u32.. {
        let next_name = match extension {
            Some(extension) => format!("{stem} ({index}).{extension}"),
            None => format!("{stem} ({index})"),
        };
        let next = folder.join(next_name);
        if !next.exists() {
            return next;
        }
    }

    unreachable!("the counter is unbounded")
}

fn percent_decode(input: &str) -> String {
    let bytes = input.as_bytes();
    let mut output = Vec::with_capacity(bytes.len());
    let mut index = 0;

    while index < bytes.len() {
        if bytes[index] == b'%' {
            let decoded = bytes
                .get(index + 1)
                .zip(bytes.get(index + 2))
                .and_then(|(high, low)| {
                    let high = hex_value(*high)?;
                    let low = hex_value(*low)?;
                    Some((high << 4) | low)
                });
            if let Some(byte) = decoded {
                output.push(byte);
                index += 3;
                continue;
            }
        }
        output.push(bytes[index]);
        index += 1;
    }

    String::from_utf8_lossy(&output).into_owned()
}

fn hex_value(byte: u8) -> Option<u8> {
    match byte {
        b'0'..=b'9' => Some(byte - b'0'),
        b'a'..=b'f' => Some(byte - b'a' + 10),
        b'A'..=b'F' => Some(byte - b'A' + 10),
        _ => None,
    }
}

fn unix_timestamp() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|duration| duration.as_secs())
        .unwrap_or(0)
}

fn smoke_test_assets() -> AppResult<()> {
    let handle = server::start()?;
    let base_url = handle.url().to_owned();

    let (status, head, index_body) = http_get(&base_url, "/")?;
    if status != 200
        || !head
            .to_ascii_lowercase()
            .contains("content-type: text/html")
    {
        return Err(format!("embedded index failed smoke test (HTTP {status})").into());
    }
    if index_body.is_empty() {
        return Err("embedded index response was empty".into());
    }

    let index_html = String::from_utf8_lossy(&index_body);
    let asset_path = find_script_source(&index_html)
        .ok_or("could not find the bundled JavaScript asset in index.html")?;
    let (asset_status, _, asset_body) = http_get(&base_url, &asset_path)?;
    if asset_status != 200 || asset_body.is_empty() {
        return Err(
            format!("embedded asset {asset_path} failed smoke test (HTTP {asset_status})").into(),
        );
    }

    println!(
        "smoke-test ok: {} served index.html and {} ({} response bytes)",
        base_url,
        asset_path,
        asset_body.len()
    );

    handle.shutdown();
    Ok(())
}

fn http_get(base_url: &str, path: &str) -> AppResult<(u16, String, Vec<u8>)> {
    let addr = base_url
        .strip_prefix("http://")
        .ok_or("smoke test only supports http:// URLs")?
        .trim_end_matches('/');

    let mut stream = TcpStream::connect(addr)?;
    stream.set_read_timeout(Some(Duration::from_secs(10)))?;
    write!(
        stream,
        "GET {path} HTTP/1.1\r\nHost: {addr}\r\nConnection: close\r\n\r\n"
    )?;

    let mut raw = Vec::new();
    stream.read_to_end(&mut raw)?;
    let split = raw
        .windows(4)
        .position(|window| window == b"\r\n\r\n")
        .ok_or("asset server returned a malformed HTTP response")?;
    let head = String::from_utf8_lossy(&raw[..split]).into_owned();
    let body = raw[split + 4..].to_vec();
    let status = head
        .lines()
        .next()
        .and_then(|line| line.split_whitespace().nth(1))
        .and_then(|value| value.parse::<u16>().ok())
        .ok_or("asset server response is missing an HTTP status")?;

    Ok((status, head, body))
}

fn find_script_source(html: &str) -> Option<String> {
    let mut rest = html;
    while let Some(index) = rest.find("<script") {
        let tag = &rest[index..];
        let tag_end = tag.find('>')?;
        let tag = &tag[..tag_end];
        if let Some(src_index) = tag.find("src=\"") {
            let value = &tag[src_index + 5..];
            if let Some(end) = value.find('"') {
                let src = &value[..end];
                if src.starts_with("/assets/") && src.ends_with(".js") {
                    return Some(src.to_owned());
                }
            }
        }
        rest = &tag[tag_end..];
    }
    None
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn extracts_and_checks_origins() {
        assert_eq!(origin_of("http://127.0.0.1:4000/"), "http://127.0.0.1:4000");
        assert_eq!(
            origin_of("http://localhost:5173/app?x=1"),
            "http://localhost:5173"
        );
        assert!(is_app_url(
            "http://127.0.0.1:4000/",
            "http://127.0.0.1:4000"
        ));
        assert!(is_app_url(
            "http://127.0.0.1:4000/privacy",
            "http://127.0.0.1:4000"
        ));
        assert!(is_app_url(
            "http://127.0.0.1:4000/?x=1",
            "http://127.0.0.1:4000"
        ));
        assert!(is_app_url(
            "blob:http://127.0.0.1:4000/abc",
            "http://127.0.0.1:4000"
        ));
        assert!(!is_app_url(
            "http://127.0.0.1:40000/",
            "http://127.0.0.1:4000"
        ));
        assert!(!is_app_url("https://example.com/", "http://127.0.0.1:4000"));
    }

    #[test]
    fn allows_youtube_embed_hosts_inside_the_webview() {
        assert!(is_media_embed_url(
            "https://www.youtube-nocookie.com/embed/abc?enablejsapi=1"
        ));
        assert!(is_media_embed_url("https://www.youtube.com/embed/abc"));
        assert!(is_media_embed_url(
            "https://rr1---sn.googlevideo.com/videoplayback?id=1"
        ));
        assert!(!is_media_embed_url(
            "https://youtube.com.evil.example/embed"
        ));
        assert!(!is_media_embed_url("https://evil-youtube.com/embed"));
        assert!(!is_media_embed_url("javascript:alert(1)"));
    }

    #[test]
    fn sanitizes_download_file_names() {
        assert_eq!(sanitize_file_name("../evil.wav"), "_evil.wav");
        assert_eq!(sanitize_file_name("  ..track?.wav... "), "track_.wav");
        assert_eq!(sanitize_file_name("..."), "download");
        assert_eq!(sanitize_file_name("CON"), "_CON");
        let long = format!("{}.wav", "a".repeat(300));
        let cleaned = sanitize_file_name(&long);
        assert_eq!(cleaned.chars().count(), 120);
        assert!(cleaned.ends_with(".wav"));
    }

    #[test]
    fn generates_unique_download_destinations() {
        let dir = env::temp_dir().join(format!(
            "miguelhub-desktop-test-{}-{}",
            std::process::id(),
            unix_timestamp()
        ));
        fs::create_dir_all(&dir).expect("create temp dir");

        let first = unique_destination(&dir, "drop.wav");
        assert_eq!(
            first.file_name().and_then(|name| name.to_str()),
            Some("drop.wav")
        );
        fs::write(&first, b"one").expect("write first file");

        let second = unique_destination(&dir, "drop.wav");
        assert_eq!(
            second.file_name().and_then(|name| name.to_str()),
            Some("drop (1).wav")
        );
        fs::write(&second, b"two").expect("write second file");

        let third = unique_destination(&dir, "drop.wav");
        assert_eq!(
            third.file_name().and_then(|name| name.to_str()),
            Some("drop (2).wav")
        );

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn finds_the_bundled_script_tag() {
        let html = r#"<html><head><script type="module" crossorigin src="/assets/index-abc.js"></script></head></html>"#;
        assert_eq!(
            find_script_source(html).as_deref(),
            Some("/assets/index-abc.js")
        );
        assert_eq!(find_script_source("<html></html>"), None);
    }
}
