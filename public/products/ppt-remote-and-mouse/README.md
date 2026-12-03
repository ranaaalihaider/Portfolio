# PPT Remote and Mouse — Official Website

Single-page static HTML/CSS/JS product website for **PPT Remote and Mouse** (Android Controller + Windows PC Companion).

## Project Structure

- `index.html` — Single-page application with auto-advancing Mobile + Desktop showcase slider, download dock, feature breakdown, architecture/security details, and FAQ.
- `css/styles.css` — Responsive Light & Dark theme stylesheet aligned with the app's design tokens and brand palette.
- `js/release-config.js` — Single configuration file to connect GitHub Releases (or custom direct download URLs).
- `js/app.js` — Auto-advancing showcase slider, live synchronized PPT/file-transfer animations, theme toggle, and GitHub Releases API auto-updater.
- `assets/logo.png` — Official teal app icon.

## How to Publish & Enable Auto-Updating Downloads (100% Free)

1. **Create a Public GitHub Repository** (e.g. `your-username/ppt-remote-and-mouse`).
2. **Upload Your APK & EXE to GitHub Releases**:
   - Open your repo → **Releases** → **Draft a new release**.
   - Enter a version tag (e.g. `v2.0.0`, and next time `v2.1.0`).
   - Attach your compiled files:
     - `PPT_Remote_and_Mouse.apk`
     - `PPT_Remote_and_Mouse_Setup_v2.0.exe` (keep `Setup` or `Installer` in the filename)
     - `PPT_Remote_and_Mouse.exe` (optional standalone portable EXE)
   - Add bullet points in the release description (automatically displayed in the website's **What's New** section).
   - Click **Publish release**.
3. **Connect the Website**:
   - Open `js/release-config.js` and fill in:
     ```js
     githubOwner: "your-username",
     githubRepo: "ppt-remote-and-mouse",
     ```
4. **Host the Website Free**:
   - Push this folder to GitHub and enable **Settings → Pages → Deploy from branch (`main` / root)** — or drag & drop the folder onto **Netlify Drop** / **Cloudflare Pages**.
   - Every time you publish a new GitHub Release, the website automatically updates the version badge, file sizes, changelog, and 1-click direct download links with zero code edits!
