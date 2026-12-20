use std::env;
use std::path::PathBuf;

fn main() {
    let manifest_dir = PathBuf::from(env::var("CARGO_MANIFEST_DIR").expect("CARGO_MANIFEST_DIR"));
    let dist_dir = manifest_dir.join("..").join("dist");
    let index = dist_dir.join("index.html");

    println!("cargo:rerun-if-changed={}", dist_dir.display());

    if !index.is_file() {
        panic!(
            "Miguel Hub web bundle not found at {}.\n\
             Build the web app first from the repository root:\n\
             \n    npm ci && npm run build\n",
            index.display()
        );
    }
}
