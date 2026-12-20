; Miguel Hub Desktop Windows installer (NSIS).
; Build with rust-app/packaging/windows/build-installer.sh.

Unicode true
ManifestDPIAware true

!include "MUI2.nsh"
!include "LogicLib.nsh"

!ifndef VERSION
  !define VERSION "1.0.2"
!endif
!ifndef SOURCE_EXE
  !define SOURCE_EXE "target\release\miguelhub-desktop.exe"
!endif
!ifndef WEBVIEW2_LOADER
  !define WEBVIEW2_LOADER "WebView2Loader.dll"
!endif
!ifndef WEBVIEW2_BOOTSTRAPPER
  !define WEBVIEW2_BOOTSTRAPPER "MicrosoftEdgeWebview2Setup.exe"
!endif
!ifndef OUTFILE
  !define OUTFILE "MiguelHub-${VERSION}-windows-x64-setup.exe"
!endif
!ifndef ICON_FILE
  !define ICON_FILE "..\icons\icon.ico"
!endif

!define APP_NAME "Miguel Hub"
!define APP_ID "MiguelHubDesktop"
!define APP_PUBLISHER "matyson5235"
!define APP_EXE "miguelhub-desktop.exe"
!define UNINSTALL_KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_ID}"
!define WEBVIEW2_CLIENT_GUID "{F3017226-FE2A-4295-8BEB-4C0C8A1C4B4D}"

Name "${APP_NAME}"
OutFile "${OUTFILE}"
InstallDir "$LOCALAPPDATA\Programs\Miguel Hub"
InstallDirRegKey HKCU "Software\${APP_ID}" "InstallDir"
RequestExecutionLevel user
BrandingText "${APP_NAME} ${VERSION}"

VIProductVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "${APP_NAME}"
VIAddVersionKey "ProductVersion" "${VERSION}"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "FileDescription" "${APP_NAME} installer"
VIAddVersionKey "CompanyName" "${APP_PUBLISHER}"
VIAddVersionKey "LegalCopyright" "MIT License"

!define MUI_ICON "${ICON_FILE}"
!define MUI_UNICON "${ICON_FILE}"
!define MUI_ABORTWARNING
!define MUI_FINISHPAGE_RUN "$INSTDIR\${APP_EXE}"
!define MUI_FINISHPAGE_RUN_TEXT "Launch ${APP_NAME}"

!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH

!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES

!insertmacro MUI_LANGUAGE "English"

Function IsWebView2Installed
  ; $0 becomes "1" when the WebView2 Runtime is registered or its
  ; msedgewebview2.exe exists in a standard per-user/system install folder.
  StrCpy $0 ""
  SetRegView 64
  ReadRegStr $1 HKLM "SOFTWARE\Microsoft\EdgeUpdate\Clients\${WEBVIEW2_CLIENT_GUID}" "pv"
  StrCmp $1 "" 0 webview2_found
  ReadRegStr $1 HKLM "SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\${WEBVIEW2_CLIENT_GUID}" "pv"
  StrCmp $1 "" 0 webview2_found
  SetRegView 32
  ReadRegStr $1 HKLM "SOFTWARE\Microsoft\EdgeUpdate\Clients\${WEBVIEW2_CLIENT_GUID}" "pv"
  StrCmp $1 "" 0 webview2_found
  ReadRegStr $1 HKCU "Software\Microsoft\EdgeUpdate\Clients\${WEBVIEW2_CLIENT_GUID}" "pv"
  StrCmp $1 "" 0 webview2_found

  ; Some installs register under a different EdgeUpdate view or the registry
  ; entry is missing, so also check the actual runtime folders.
  FindFirst $R0 $R1 "$LOCALAPPDATA\Microsoft\EdgeWebView\Application\*"
  webview2_local_loop:
    StrCmp $R1 "" webview2_local_done
    IfFileExists "$LOCALAPPDATA\Microsoft\EdgeWebView\Application\$R1\msedgewebview2.exe" webview2_found
    FindNext $R0 $R1
    Goto webview2_local_loop
  webview2_local_done:
    FindClose $R0

  FindFirst $R0 $R1 "$PROGRAMFILES32\Microsoft\EdgeWebView\Application\*"
  webview2_x86_loop:
    StrCmp $R1 "" webview2_x86_done
    IfFileExists "$PROGRAMFILES32\Microsoft\EdgeWebView\Application\$R1\msedgewebview2.exe" webview2_found
    FindNext $R0 $R1
    Goto webview2_x86_loop
  webview2_x86_done:
    FindClose $R0

  FindFirst $R0 $R1 "$PROGRAMFILES64\Microsoft\EdgeWebView\Application\*"
  webview2_x64_loop:
    StrCmp $R1 "" webview2_x64_done
    IfFileExists "$PROGRAMFILES64\Microsoft\EdgeWebView\Application\$R1\msedgewebview2.exe" webview2_found
    FindNext $R0 $R1
    Goto webview2_x64_loop
  webview2_x64_done:
    FindClose $R0
  Return

webview2_found:
  StrCpy $0 "1"
  Return
FunctionEnd

Function .onInit
  ; The WebView2 Runtime ships with Windows 11 and recent Windows 10 builds.
  ; If it is missing, run Microsoft's bundled Evergreen bootstrapper silently.
  InitPluginsDir
  Call IsWebView2Installed
  StrCmp $0 "1" webview2_ok

  DetailPrint "Installing Microsoft Edge WebView2 Runtime..."
  SetOutPath "$PLUGINSDIR"
  File /oname=$PLUGINSDIR\MicrosoftEdgeWebview2Setup.exe "${WEBVIEW2_BOOTSTRAPPER}"
  ExecWait '"$PLUGINSDIR\MicrosoftEdgeWebview2Setup.exe" /silent /install' $2
  Sleep 500
  Call IsWebView2Installed
  StrCmp $0 "1" webview2_ok

  MessageBox MB_OKCANCEL|MB_ICONEXCLAMATION \
    "${APP_NAME} needs the Microsoft Edge WebView2 Runtime, and it could not be installed automatically (exit code $2).$\n$\nClick OK to open Microsoft's download page. You can finish setup after installing the runtime." \
    IDOK webview2_fallback IDCANCEL cancel_install
webview2_fallback:
  ExecShell "open" "https://go.microsoft.com/fwlink/p/?LinkId=2124703"
  Abort
cancel_install:
  Abort

webview2_ok:
FunctionEnd

Section "Miguel Hub" SecMain
  SectionIn RO
  SetOutPath "$INSTDIR"
  File "${SOURCE_EXE}"
  File "${WEBVIEW2_LOADER}"
  ; Keep the bootstrapper next to the app so a missing runtime can also be
  ; installed automatically on first launch.
  File /oname=MicrosoftEdgeWebview2Setup.exe "${WEBVIEW2_BOOTSTRAPPER}"

  WriteUninstaller "$INSTDIR\uninstall.exe"

  CreateDirectory "$SMPROGRAMS\${APP_NAME}"
  CreateShortCut "$SMPROGRAMS\${APP_NAME}\${APP_NAME}.lnk" "$INSTDIR\${APP_EXE}" "" "$INSTDIR\${APP_EXE}" 0
  CreateShortCut "$SMPROGRAMS\${APP_NAME}\Uninstall ${APP_NAME}.lnk" "$INSTDIR\uninstall.exe"
  CreateShortCut "$DESKTOP\${APP_NAME}.lnk" "$INSTDIR\${APP_EXE}" "" "$INSTDIR\${APP_EXE}" 0

  WriteRegStr HKCU "Software\${APP_ID}" "InstallDir" "$INSTDIR"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "DisplayName" "${APP_NAME}"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "Publisher" "${APP_PUBLISHER}"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "DisplayIcon" "$INSTDIR\${APP_EXE}"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNINSTALL_KEY}" "UninstallString" '"$INSTDIR\uninstall.exe"'
  WriteRegDWORD HKCU "${UNINSTALL_KEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNINSTALL_KEY}" "NoRepair" 1
SectionEnd

Section "Uninstall"
  Delete "$DESKTOP\${APP_NAME}.lnk"
  Delete "$SMPROGRAMS\${APP_NAME}\${APP_NAME}.lnk"
  Delete "$SMPROGRAMS\${APP_NAME}\Uninstall ${APP_NAME}.lnk"
  RMDir "$SMPROGRAMS\${APP_NAME}"

  Delete "$INSTDIR\${APP_EXE}"
  Delete "$INSTDIR\WebView2Loader.dll"
  Delete "$INSTDIR\MicrosoftEdgeWebview2Setup.exe"
  Delete "$INSTDIR\uninstall.exe"
  RMDir "$INSTDIR"

  DeleteRegKey HKCU "${UNINSTALL_KEY}"
  DeleteRegKey HKCU "Software\${APP_ID}"
SectionEnd
