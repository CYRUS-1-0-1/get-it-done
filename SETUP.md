# GET IT DONE — PWA Setup Guide

## Files in this folder
- `index.html` — The app
- `manifest.json` — Makes it installable
- `sw.js` — Service worker (offline + background notifications)
- `icon-192.svg` — App icon
- `icon-512.svg` — App icon (large)

---

## How to publish with GitHub Pages (Step by Step)

### Step 1 — Create a GitHub repo
1. Go to https://github.com and sign in
2. Click the **+** icon → **New repository**
3. Name it: `get-it-done`
4. Set it to **Public**
5. Click **Create repository**

### Step 2 — Upload the files
1. On your new repo page, click **"uploading an existing file"**
2. Drag and drop ALL 5 files from this folder
3. Click **Commit changes**

### Step 3 — Enable GitHub Pages
1. Go to your repo → **Settings** tab
2. Scroll down to **Pages** (left sidebar)
3. Under **Source**, select **Deploy from a branch**
4. Branch: `main` | Folder: `/ (root)`
5. Click **Save**

### Step 4 — Get your URL
After ~2 minutes your app is live at:
`https://YOUR-USERNAME.github.io/get-it-done/`

---

## Install on Android (Chrome)
1. Open your URL in **Chrome**
2. Tap the **⋮ menu** → **"Add to Home screen"**
3. Tap **Add**
4. Done — icon appears on your home screen!

## Enable background notifications
When you first open the app, tap **ENABLE** on the notification prompt.
This allows the app to nag you even when it's closed.
