# Dilim Ogakwu - Portfolio Website

A fast, responsive, and modern portfolio website showcasing 3D art, motion design, interactive tech, and digital visual identity.

## 📂 Project Structure

```
d:/BACKUP/Antigravity/Portfolio Site/
├── index.html          # Semantic HTML5 layout & sections (Hero, Portfolio, About, Contact, Footer)
├── style.css           # Vanilla CSS design system with custom properties & responsive layout
├── script.js           # Project catalog, category filters, interactive video modal & lightbox
├── download_assets.js  # Node.js asset downloader for scraping/saving media offline
├── scrape.py           # Python alternative asset downloader
└── assets/             # Local media files
    ├── images/         # High-resolution artwork and portraits
    └── videos/         # MP4 animations and motion reels
```

## 💻 How to Run Locally

Because this project is built with vanilla HTML5, CSS3, and JavaScript, no complicated build tools or bundlers are required.

### Option 1: Quick Local Server (Recommended)
Using a lightweight local HTTP server provides full support for browser caching, video streaming headers, and clean URL routing:

- **Using Node.js (npx):**
  ```powershell
  npx serve .
  ```
  *(or `npx http-server`)*

- **Using Python:**
  ```powershell
  python -m http.server 3000
  ```
  Then open `http://localhost:3000` in your browser.

- **Using VS Code / Antigravity IDE:**
  Right-click `index.html` and select **"Open with Live Server"**.

### Option 2: Direct File Open
You can directly open `index.html` in any browser by double-clicking it.

---

## 🌐 How to Host Online (Free & Instant)

You can host this entire static portfolio for free on any of these platforms:

### 1. Netlify (Drag & Drop — Fastest)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and log in.
2. Drag and drop the whole `Portfolio Site` folder into the drop zone.
3. Your site is live immediately with a free SSL certificate and custom domain support.

### 2. Vercel
- **Via Terminal:**
  ```powershell
  npx vercel
  ```
  Follow the simple prompts (default settings work out-of-the-box).
- **Via Dashboard:** Push this folder to a GitHub repository, import it into [vercel.com](https://vercel.com), and click **Deploy**.

### 3. GitHub Pages
1. Push this project to a GitHub repository (e.g. `your-username.github.io` or a portfolio repo).
2. In your repo, go to **Settings > Pages**.
3. Under **Branch**, select `main` (root) and click **Save**.
4. Your site will be published at `https://your-username.github.io/`.

### 4. Cloudflare Pages
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) > **Workers & Pages**.
2. Select **Upload Assets** (Direct Upload) or connect your GitHub repository.
3. Upload the `Portfolio Site` directory.
