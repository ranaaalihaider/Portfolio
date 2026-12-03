/**
 * PPT Remote and Mouse — Release & Auto-Update Configuration
 *
 * HOW AUTOMATIC VERSION UPDATES WORK:
 * 1. Create a public GitHub repository (e.g. "your-username/ppt-remote-and-mouse").
 * 2. Whenever you release a new version, open GitHub -> Releases -> "Draft a new release":
 *      - Tag version: e.g. v2.1.0
 *      - Attach your files:
 *          * PPT_Remote_and_Mouse.apk
 *          * PPT_Remote_and_Mouse_Setup_v2.1.exe   (filename containing "setup" or "installer")
 *          * PPT_Remote_and_Mouse.exe              (optional standalone portable EXE)
 *      - Click "Publish release".
 * 3. Put your GitHub username & repo name below. The website automatically fetches
 *    the latest version, file sizes, release notes, and 1-click direct download links!
 */
window.RELEASE_CONFIG = {
  // Connected to your GitHub Releases for live auto-updates:
  githubOwner: "ranaaalihaider",
  githubRepo: "PPT-Mouse-Controller-APK-and-Exe-Files-",

  // Fallback values (used only if GitHub API is unreachable or rate-limited;
  // live GitHub Releases automatically override these whenever you publish a new version):
  fallback: {
    version: "v2.0.1",
    releaseDate: "Latest Release",
    releasePageUrl: "https://github.com/ranaaalihaider/PPT-Mouse-Controller-APK-and-Exe-Files-/releases",
    android: {
      filename: "PPT_Remote_and_Mouse.apk",
      size: "68.5 MB",
      url: "https://github.com/ranaaalihaider/PPT-Mouse-Controller-APK-and-Exe-Files-/releases/latest/download/PPT_Remote_and_Mouse.apk"
    },
    windowsInstaller: {
      filename: "PPT_Remote_and_Mouse_Setup_v2.0.exe",
      size: "17.6 MB",
      url: "https://github.com/ranaaalihaider/PPT-Mouse-Controller-APK-and-Exe-Files-/releases/latest/download/PPT_Remote_and_Mouse_Setup_v2.0.exe"
    },
    windowsPortable: {
      filename: "PPT_Remote_and_Mouse.exe",
      size: "21.8 MB",
      url: "https://github.com/ranaaalihaider/PPT-Mouse-Controller-APK-and-Exe-Files-/releases/latest/download/PPT_Remote_and_Mouse.exe"
    }
  }
};
