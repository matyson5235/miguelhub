use std::path::PathBuf;
use std::env;

const LOADER_NAME: &str = "WebView2Loader.dll";

fn main() {
    let target_dir = std::env::var("CARGO_TARGET_DIR").unwrap_or_else(|_| "target".into());
    let profile = std::env::var("PROFILE").unwrap_or_else(|_| "debug".into());
    let out_dir = PathBuf::from(&target_dir).join(profile);

    let loader_src = find_loader().expect("failed to find WebView2Loader.dll");
    let loader_dst = out_dir.join(LOADER_NAME);
    if loader_dst.exists() {
        std::fs::remove_file(&loader_dst).unwrap_or_default();
    }
    std::fs::copy(&loader_src, &loader_dst).unwrap_or_else(|e| {
        panic!("failed to copy WebView2Loader.dll to {:?}: {}", loader_dst, e);
    });
    println!("Copied WebView2Loader.dll to {:?}", loader_dst);

    let html_name = "window.html";
    let html_src = PathBuf::from(env::var("CARGO_MANIFEST_DIR").unwrap()).join(html_name);
    if !html_src.exists() {
        panic!("expected project file not found: {:?}", html_src);
    }
    let html_dst = out_dir.join(html_name);
    if html_dst.exists() {
        std::fs::remove_file(&html_dst).unwrap_or_default();
    }
    std::fs::copy(&html_src, &html_dst).unwrap_or_else(|e| {
        panic!("failed to copy window.html to {:?}: {}", html_dst, e);
    });
    println!("Copied window.html to {:?}", html_dst);
}

fn find_loader() -> Result<PathBuf, Box<dyn std::error::Error + Send + Sync>> {
    let candidate = PathBuf::from(env::var("CARGO_MANIFEST_DIR").unwrap()).join(LOADER_NAME);
    if candidate.exists() {
        return Ok(candidate);
    }
    let fallback = PathBuf::from("C:\\Program Files\\Microsoft Office\\root\\Office16\\WebView2Loader.dll");
    if fallback.exists() {
        return Ok(fallback);
    }
    Err(format!("WebView2Loader.dll not found next to the project or at {:?}", fallback).into())
}
