# Miguel Hub Desktop (Rust)

A small Windows desktop wrapper around Miguel Hub. It opens the live site
in a native window using Tao and Wry.

## Build

Install Rust (GNU toolchain) and MinGW, then run:

```sh
set RUSTUP_HOME=C:\Users\<you>\scoop\persist\rustup-msvc\.rustup
set CARGO_HOME=C:\Users\<you>\scoop\persist\rustup-msvc\.cargo
set PATH=%CARGO_HOME%\bin;C:\Users\<you>\scoop\apps\mingw\current\bin;%PATH%
set CARGO_TARGET_DIR=C:\rust-target
cd rust-app
cargo build --release
```

The executable is created at `C:\rust-target\release\miguelhub-desktop.exe`.

Use a clone path without spaces or accented characters if the build fails.