/**
 * PPT Remote and Mouse — Release & Auto-Update Configuration
 *
 * Live releases are fetched automatically from /api/releases/ppt-remote
 * (server-side cached, immune to browser GitHub API rate limits, and resolves
 * the newest Android APK and Windows EXE across releases independently).
 */
window.RELEASE_CONFIG = {
  apiEndpoint: "/api/releases/ppt-remote",
  githubOwner: "ranaaalihaider",
  githubRepo: "PPT-Mouse-Controller-APK-and-Exe-Files-",

  // Fallback values (used only if offline or API unreachable):
  fallback: {
    version: "v2.1.0",
    androidVersion: "v2.1.0",
    windowsVersion: "v2.0.1",
    releaseDate: "Latest Release",
    releasePageUrl: "https://github.com/ranaaalihaider/PPT-Mouse-Controller-APK-and-Exe-Files-/releases",
    android: {
      filename: "PPT_Remote_and_Mouse.apk",
      size: "68.5 MB",
      url: "https://github.com/ranaaalihaider/PPT-Mouse-Controller-APK-and-Exe-Files-/releases/download/v2.1.0/PPT_Remote_and_Mouse.apk"
    },
    windowsInstaller: {
      filename: "PPT_Remote_and_Mouse_Setup_v2.0.exe",
      size: "17.6 MB",
      url: "https://github.com/ranaaalihaider/PPT-Mouse-Controller-APK-and-Exe-Files-/releases/download/v2.0.1/PPT_Remote_and_Mouse_Setup_v2.0.exe"
    },
    windowsPortable: {
      filename: "PPT_Remote_and_Mouse.exe",
      size: "21.8 MB",
      url: "https://github.com/ranaaalihaider/PPT-Mouse-Controller-APK-and-Exe-Files-/releases/download/v2.0.1/PPT_Remote_and_Mouse.exe"
    }
  }
};
