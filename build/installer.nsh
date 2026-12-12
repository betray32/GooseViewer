; Explorer integration: right-click a folder (or empty space inside one) -> "Abrir con GooseViewer".
; Per-user install, so everything lives under HKCU and needs no admin rights.
!macro customInstall
  WriteRegStr HKCU "Software\Classes\Directory\shell\GooseViewer" "" "Abrir con GooseViewer"
  WriteRegStr HKCU "Software\Classes\Directory\shell\GooseViewer" "Icon" "$INSTDIR\${APP_EXECUTABLE_FILENAME}"
  WriteRegStr HKCU "Software\Classes\Directory\shell\GooseViewer\command" "" '"$INSTDIR\${APP_EXECUTABLE_FILENAME}" "%1"'
  WriteRegStr HKCU "Software\Classes\Directory\Background\shell\GooseViewer" "" "Abrir con GooseViewer"
  WriteRegStr HKCU "Software\Classes\Directory\Background\shell\GooseViewer" "Icon" "$INSTDIR\${APP_EXECUTABLE_FILENAME}"
  WriteRegStr HKCU "Software\Classes\Directory\Background\shell\GooseViewer\command" "" '"$INSTDIR\${APP_EXECUTABLE_FILENAME}" "%V"'
!macroend

!macro customUnInstall
  DeleteRegKey HKCU "Software\Classes\Directory\shell\GooseViewer"
  DeleteRegKey HKCU "Software\Classes\Directory\Background\shell\GooseViewer"
!macroend
