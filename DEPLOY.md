# MNVN 2026 · Deployment Guide
## Live Website + Mobile App Setup

---

## STEP 1 — Generate Your Icons

1. Open `generate-icons.html` in your browser (double-click it)
2. Click **"Generate All Icons"**
3. Click each download link → save each file
4. Create a folder called `icons` next to your `index.html`
5. Move all downloaded icon files into that `icons/` folder

Your folder should look like:
```
📁 mnvn2026/
  ├── index.html
  ├── style.css
  ├── app.js
  ├── manifest.json
  ├── sw.js
  ├── generate-icons.html
  └── 📁 icons/
       ├── icon-72.png
       ├── icon-96.png
       ├── icon-128.png
       ├── icon-144.png
       ├── icon-152.png
       ├── icon-192.png
       ├── icon-384.png
       └── icon-512.png
```

---

## STEP 2 — Host on GitHub Pages (Free, Live URL)

### Create GitHub Account
1. Go to https://github.com → Sign up (free)
2. Choose a username — this becomes part of your URL

### Create Repository
1. Click **"New"** (green button) or go to https://github.com/new
2. Repository name: `mnvn2026`
3. Keep it **Public** (required for free GitHub Pages)
4. Click **"Create repository"**

### Upload Your Files
**Option A — Web Upload (easiest):**
1. In your new repo, click **"uploading an existing file"**
2. Drag ALL your files and the `icons/` folder into the upload area
3. Click **"Commit changes"**

**Option B — Git (if you know it):**
```bash
git init
git add .
git commit -m "MNVN 2026 — initial launch"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/mnvn2026.git
git push -u origin main
```

### Enable GitHub Pages
1. In your repo, go to **Settings** → **Pages** (left sidebar)
2. Under "Source" → select **"Deploy from a branch"**
3. Branch: **main** → Folder: **/ (root)**
4. Click **Save**
5. Wait 1–2 minutes

### Your live URL will be:
```
https://YOURUSERNAME.github.io/mnvn2026/
```
🎉 Share this link with anyone — it's live on the internet!

---

## STEP 3 — Install as Mobile App

### On Android (Chrome)
1. Open your live URL in Chrome browser
2. Tap the **3-dot menu** (top right)
3. Tap **"Add to Home Screen"** or **"Install App"**
4. Tap **"Install"** in the popup
5. Done — MNVN icon appears on your home screen! 🚀

### On iPhone (Safari)
1. Open your live URL in **Safari** (must be Safari, not Chrome)
2. Tap the **Share button** (box with arrow at bottom)
3. Scroll down → tap **"Add to Home Screen"**
4. Tap **"Add"** in the top right
5. Done — MNVN icon appears on your home screen! 🚀

### What the app gets:
- ✅ Full screen (no browser address bar)
- ✅ Works offline (cached via Service Worker)
- ✅ Home screen icon with MNVN branding
- ✅ Bottom nav bar on mobile
- ✅ Native app feel
- ✅ App shortcuts (long-press icon → quick access to Tracker, Journal, Finance)

---

## STEP 4 — Update Your App Later

Whenever you change your files:

**Via GitHub web:**
1. Go to your repo
2. Click the file you want to update
3. Click the pencil icon ✏️ to edit
4. Make changes → click **"Commit changes"**
5. GitHub Pages auto-deploys in ~30 seconds

**Via Git:**
```bash
git add .
git commit -m "update: description of what you changed"
git push
```

---

## OPTIONAL: Custom Domain

Want `mnvn.com` instead of `github.io`?

1. Buy a domain from Namecheap / GoDaddy (~₹800/year)
2. In GitHub Pages settings → add your custom domain
3. In your domain registrar → add a CNAME record pointing to `YOURUSERNAME.github.io`
4. Enable **"Enforce HTTPS"** in GitHub Pages settings

---

## TROUBLESHOOTING

**App won't install on phone:**
- Make sure your site is on HTTPS (GitHub Pages provides this automatically)
- Service Workers require HTTPS — they won't work on `file://` (local)
- On iPhone: must use Safari, not Chrome

**Icons not showing:**
- Make sure the `icons/` folder is uploaded to GitHub
- Check that filenames exactly match: `icon-192.png`, `icon-512.png`, etc.

**Changes not updating on phone:**
- Clear browser cache
- Or hard refresh: pull down on the page

**Offline not working:**
- Visit the site once on WiFi first — this caches everything
- Then it works offline

---

## YOUR FINAL SETUP SUMMARY

| Item | Status |
|------|--------|
| Live URL | `https://YOURUSERNAME.github.io/mnvn2026/` |
| Hosting cost | FREE (GitHub Pages) |
| Mobile app | PWA — install via browser |
| Offline support | ✅ Service Worker cached |
| Data storage | localStorage (stays on your device) |
| Updates | Push to GitHub → live in 30 seconds |

---

*Built by MNVN · 2026 · Your dashboard, your rules.*
