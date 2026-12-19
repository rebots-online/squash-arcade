; Portable x64 launcher. No installation or persistent extraction of game files.
Unicode true
Name "Squash Arcade"
Caption "Squash Arcade"
OutFile "${DEST}"
Icon "${ICON}"
RequestExecutionLevel user
SilentInstall silent
SetCompressor zlib
VIProductVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "Squash Arcade"
VIAddVersionKey "FileDescription" "Squash Arcade portable launcher"
VIAddVersionKey "FileVersion" "${DISPLAY_VERSION}"
VIAddVersionKey "ProductVersion" "${DISPLAY_VERSION}"
VIAddVersionKey "LegalCopyright" "Copyright (C)2026 Robin L. M. Cheung, MBA. All rights reserved."
Section
  InitPluginsDir
  SetOutPath "$PLUGINSDIR"
  File "${RELEASE}/WebView2Loader.dll"
  File "${RELEASE}/squash-arcade.exe"
  ClearErrors
  ExecWait '"$PLUGINSDIR\squash-arcade.exe"' $0
  IfErrors launchError
  SetErrorLevel $0
  Goto done
  launchError:
    MessageBox MB_OK|MB_ICONSTOP "Failed to launch Squash Arcade. Check that Microsoft Edge WebView2 Runtime is installed."
    SetErrorLevel 1
  done:
  SetOutPath "$TEMP"
SectionEnd
