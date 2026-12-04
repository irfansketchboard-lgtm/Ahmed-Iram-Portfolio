# How to publish your portfolio for free

The site is plain HTML, CSS and JavaScript. It needs no build step, database, or paid plan.
With the full films included, the whole folder is about 550 MB.

```
Portfolio/
├── index.html          ← the page
├── assets/
│   ├── projects.js     ← EDIT THIS: name, contact links, project text, YouTube ids
│   ├── style.css
│   └── app.js
└── media/
    ├── posters/        ← thumbnails (taken from your videos)
    ├── previews/       ← 7-second muted preview loops for the carousel
    └── films/          ← full films, web-encoded (H.264, Rec.709, each under 100 MB)
```

## The full films

Your masters are 0.2 to 1.4 GB each, so they were re-encoded for the web:

| Film | Resolution | Size |
|---|---|---|
| Borno AI, Lakh Takar, Teacher Missing | 1080p (high bitrate) | 30–60 MB |
| Campus Futsal Champ, Shopno Jabe Bari BTS | 1080p | ~85 MB |
| CCI Bangladesh | 1080p | ~90 MB |
| NOBO Aftermovie (6 min) | 720p | ~90 MB |

The project page plays these automatically. Nothing to set up.

---

## Put it online: GitHub Pages (recommended, free)

GitHub Pages suits a site with videos best: 1 GB of space and about 100 GB of visitor traffic
per month, free. That's roughly 1,000+ full film plays a month.

1. Make a free account at **https://github.com**
2. Install **GitHub Desktop** (free): https://desktop.github.com
3. In GitHub Desktop: **File → Add Local Repository →** choose the `Portfolio` folder.
   It will say it's not a repository yet. Click **"create a repository"**, then **Create Repository**.
4. Click **Publish repository**. Name it `yourusername.github.io` (use your real GitHub username),
   and **untick "Keep this code private"**. Publish.
5. On github.com, open that repository → **Settings → Pages** → under "Branch" pick `main` and `/ (root)` → **Save**.
6. After 1–2 minutes, your site is live at **`https://yourusername.github.io`**. That's the link you send people.

**To update later:** change files in the folder, then in GitHub Desktop write a short note
(e.g. "new project"), click **Commit to main**, then **Push origin**. The site updates in a minute or two.

> Why not drag-and-drop on github.com? The website upload only accepts files up to 25 MB, and the
> films are bigger. GitHub Desktop handles files up to 100 MB, and every film is under that.

---

## Connect your domain: colorbyiram.com

The site is already set up for it: the `CNAME` file in this folder tells GitHub Pages to answer
on `colorbyiram.com`. You only need to do three things.

### 1. Register the domain (if you haven't)
As of 4 Dec 2026 the .com registry shows **colorbyiram.com as not registered**. Buy it at any
registrar, e.g. **Cloudflare Registrar** (sells at cost), **Porkbun** or **Namecheap**. A .com is
roughly $10–12 a year. This is the only paid part; hosting stays free.

### 2. Point the domain at GitHub (in your registrar's DNS settings)
Delete any existing "parking" A / CNAME records for `@` and `www`, then add:

| Type  | Name / Host | Value |
|-------|-------------|-------|
| A     | `@`   | `185.199.108.153` |
| A     | `@`   | `185.199.109.153` |
| A     | `@`   | `185.199.110.153` |
| A     | `@`   | `185.199.111.153` |
| AAAA  | `@`   | `2606:50c0:8000::153` |
| AAAA  | `@`   | `2606:50c0:8001::153` |
| AAAA  | `@`   | `2606:50c0:8002::153` |
| AAAA  | `@`   | `2606:50c0:8003::153` |
| CNAME | `www` | `yourusername.github.io` (your real GitHub username) |

(If you use Cloudflare, set these records to **"DNS only"**, the grey cloud, not proxied.)

### 3. Turn it on in GitHub
1. Repository → **Settings → Pages → Custom domain**: it should already show `colorbyiram.com`
   (from the CNAME file). If not, type it and **Save**.
2. Wait for the DNS check to go green. This usually takes minutes, sometimes up to 24 hours.
3. Tick **Enforce HTTPS** (it becomes clickable once GitHub has issued the free certificate).
4. Recommended: your GitHub profile → **Settings → Pages → Add a domain** to *verify*
   colorbyiram.com, so no one else can ever claim it on GitHub.

Your portfolio is then live at **https://colorbyiram.com**, and `www.colorbyiram.com` redirects to it.

---

### Netlify Drop (quick, but limited with videos)
Dragging the folder onto https://app.netlify.com/drop still works, but Netlify's free plan
only covers about **15 GB of traffic a month**, roughly 150–200 full-film plays. After that the site
goes offline until the next month. Fine for sharing with a few people, risky as your main portfolio.

---

## Optional: use YouTube for the films (best quality)

If you upload the films to YouTube (Unlisted is fine), visitors get up to 4K playback and it
costs your site no traffic at all. Copy the video id from the link:

`https://youtu.be/AbC123xyz` → id is `AbC123xyz`

and paste it into that project's `youtube: ""` line in `assets/projects.js`. When a YouTube id
is set, the page uses YouTube in place of the file in `media/films/`. (Vimeo works too via `vimeo: ""`.)

> ⚠️ **Check with your clients first.** The Coca-Cola (CCI Bangladesh) film is an internal corporate piece.
> Make sure you're allowed to show it publicly. If not, remove that block from `projects.js`
> and delete `media/films/coca-cola.mp4`.

---

## Adding a new project later

1. Put a poster frame (JPG, about 1920 px wide) in `media/posters/`, a short muted clip
   (5–8 s, 960×540 MP4, under 5 MB) in `media/previews/`, and the full film (MP4, H.264,
   **under 100 MB**) in `media/films/`.
2. Copy one of the project blocks in `projects.js` and change the text and file names.
3. Commit and push in GitHub Desktop.
