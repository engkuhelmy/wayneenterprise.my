# Wayne Enterprises — Corporate Portfolio & PWA (`wayneenterprises.my`)

Official static corporate website and Progressive Web App (PWA) for **Wayne Enterprises**, led by Executive Chairman **Engku Helmy**.

## Features
- **Gotham Corporate Neo-Gothic Theme**: Obsidian (`#0B0D12`), Slate (`#151922`), and Brushed Gold (`#C8A96A`) with subtle animated rain over Wayne Tower.
- **Bilingual (BM / EN)**: Instant Bahasa Melayu & English toggle persisted in `localStorage`.
- **Complete Ecosystem**: Hero, 5 Strategic Divisions, 4-Layer Wayne Cyber Defense with live MYT SOC telemetry, Filterable Iconic Project Archives with classified dossiers, Media Room with lightbox, and "The Signal" contact form (interactive confirmation modal + `mailto:` fallback).
- **Mobile-First PWA**: Installable (`manifest.json`), offline-ready (`sw.js`), and thumb-friendly mobile bottom navigation.
- **GitHub Pages Ready**: Pre-configured with `CNAME` (`wayneenterprises.my`), `.nojekyll`, and `.github/workflows/deploy.yml`.

## Quick Deploy to GitHub Pages

1. Push this folder to your GitHub repository (e.g. `wayneenterprises.my`) on the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Wayne Enterprises corporate PWA"
   git branch -M main
   git remote add origin https://github.com/<your-username>/wayneenterprises.my.git
   git push -u origin main
   ```
2. In GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions** (or **Deploy from a branch** → `main` / `/ (root)`).
4. Point your `wayneenterprises.my` DNS records to GitHub Pages:
   - `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Or `CNAME` for `www`: `<your-username>.github.io`
5. Enable **Enforce HTTPS** once DNS propagates.

## Optional Customizations
- **Contact Email / Formspree**: Edit `CONTACT_EMAIL` or `FORMSPREE_ENDPOINT` at the top of `app.js`.
- **Hero Video Loop**: Drop a muted MP4 (< 5MB) at `assets/hero-loop.mp4` and it will automatically activate over the hero poster image.
