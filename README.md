## What's New in v2.1 (Drop-In Update — No Need to Delete GitHub/Vercel!)
1. **Fixed Screen Blinking & Lost Typing**: Background Firebase sync now checks whether data actually changed before refreshing the UI, updates chat messages **in-place** without touching the message box, and skips re-triggering page animations during syncs.
2. **WhatsApp-Style Profile Picture (DP)**: Tap your avatar in the header, sidebar, or **Settings → My Profile & Display Picture (DP)** to upload a new photo (auto-cropped & compressed for fast Firebase sync), download your DP, or remove it.
3. **Show/Hide Password Toggle**: Added an eye icon button to reveal/hide passwords on Sign In, Create Account, Forgot Password, and Add Team Member.
4. **No More 30-Day Cutoff**: In Firebase Console → **Realtime Database → Rules**, replace the expiring test-mode date rule with a rule scoped to your room (`oracle-media-main`) or Firebase Auth.

# Oracle Media v2.0 — Live Team Chat, Notifications, File Sharing & Calls

This updated package fixes the core limitation in v1.0 (which stored all data strictly in each user's local browser storage) and upgrades Oracle Media with **real-time cross-device sync**, **device notifications**, **file & report sharing**, **video & audio calls**, and **automatic updates** for already-installed apps.

## What Was Fixed & Added in v2.0
1. **Real-Time Cross-Device Sync (`config.js` + Settings → Live Cloud Sync)**
   - Uses Firebase Realtime Database (free Spark plan) over standard HTTPS + live streaming so messages, new member joins, sign-ins, content requests, stage updates, social posts, sermons, evaluations, and shared files sync across **all phones and laptops** in real time.
   - Also syncs instantly across multiple tabs on the same device via `BroadcastChannel`.
2. **Real Notifications & Notification Center**
   - Requests native browser/PWA notification permission (`Notification.requestPermission()`).
   - Displays native system notifications via the Service Worker (`sw.js`) with sound chimes when someone **joins**, **signs in**, **sends a message**, **shares a file or report**, **submits a request**, or **starts a video/audio call**.
   - Adds a live **Notification Bell Center** with unread badge counts and click-to-jump links.
3. **File & Report Sharing Inside Chats**
   - Attach images, PDFs, documents, CSVs, ZIPs, and media directly in chat messages (with inline image previews and one-click download buttons).
   - One-click **Share Report to Chat** on the Dashboard, Evaluational tab, and Chats toolbar posts a formatted live report card with a downloadable CSV attachment.
4. **Built-In Video & Audio Calls**
   - One-tap **Audio Call** and **Video Call** buttons in every chat thread (Media Team Chat & Direct Messages) powered by free, encrypted **Jitsi Meet** rooms (no API keys required).
   - Rings/alerts online members with an **Incoming Call banner** (`Join Video`, `Join Audio`, `Dismiss`), plus **Open in Browser / App** and **Copy Call Link** buttons for reliable mobile camera/mic support.
5. **Auto-Updates for Already-Installed Apps**
   - Upgraded `sw.js` to `oracle-media-pwa-v2` with **network-first** loading for `index.html`, `config.js`, and `manifest.json` so members who already downloaded/installed the app automatically receive v2.0 when they reopen it online.

---

## Step 1: Turn On Free Live Cloud Sync (3 Minutes)
Without a cloud database URL, every phone keeps its own private copy of data. To make every member share the same live team workspace:

1. Open [Firebase Console](https://console.firebase.google.com/) and sign in with Google.
2. Click **Create a project** (e.g., `oracle-media-app`). Disable Google Analytics if you want it faster, then finish.
3. In the left sidebar, click **Build → Realtime Database → Create Database**.
4. Choose a location close to you and start in **Test mode** (for quick testing; later restrict rules to your team).
5. Copy the **Database URL** shown at the top, for example:
   `https://oracle-media-app-default-rtdb.firebaseio.com`
6. Paste that URL into **`config.js`**:
   ```js
   firebaseDatabaseUrl: "https://oracle-media-app-default-rtdb.firebaseio.com",
   ```
   *(Alternatively, you can also paste it right inside the live app under **Settings → Live Cloud Sync**!)*

> **Security tip:** After testing, tighten your Firebase Realtime Database rules under **Realtime Database → Rules** or add Firebase Authentication if your workspace stores confidential files.

---

## Step 2: Upload to GitHub & Redeploy on Vercel
1. Unzip `oracle-media-live-v2.zip`.
2. Replace the files in your GitHub repository with everything **inside** the `oracle-media-live/` folder (including `index.html`, `config.js`, `sw.js`, `manifest.json`, `icons/`, and the logo images).
3. Commit and push to your `main` branch.
4. Vercel automatically rebuilds and updates `https://oraclemediaapp.vercel.app` within ~30 seconds (no build command needed; output directory is `./`).

---

## Step 3: How Already-Installed Members Get the Update
- Have everyone open the installed app while online (or visit `https://oraclemediaapp.vercel.app` and pull to refresh).
- They can also tap **Settings → Check for Updates** to force-fetch `v2.0.0`.
- When prompted, tap **Enable Notifications** so alerts pop up on their phone or computer when someone joins, posts a request, sends a message/file, or starts a call.

---

## File Size Note
- For fast real-time sync via Firebase Realtime Database, file attachments inside chat are automatically synced up to **450 KB** per file. For very large video files (`.mp4`/`.mov`), upload them to Google Drive / YouTube and share the link in chat or the **Flyers & Sermons** tab.
