# Yui Kaminari's Garage

The Garage site for Yui Kaminari. Games are published on [itch.io](https://yui-kaminari.itch.io/). This repo is the static site only: plain HTML, CSS, and vanilla JavaScript, ready for [GitHub Pages](https://pages.github.com/).

## Preview locally

From this folder:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080

GitHub Pages caches static files for about 10 minutes (`Cache-Control: max-age=600`). `index.html` loads `main.js?v=32` and `styles.css?v=32`. The night-run script tag is commented out, so `drift.js` stays in the repo but does not load. `404.html` loads `styles.css?v=16`. Bump that `v` number whenever the scripts or styles change so browsers fetch the new file instead of the cached one.

## Game updates

The site no longer lists or hosts game downloads. Already-installed builds still read `updates/*.json` and `updates/index.json` at launch, so those manifests stay in the repo and should not be removed. New releases go to [itch.io](https://yui-kaminari.itch.io/).

## Publish on GitHub Pages

1. Create a GitHub repository and push this folder to it (the `index.html` should be at the repo root, or in the `/docs` folder if you prefer that option).
2. In the repo: **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the `main` (or `master`) branch and the `/ (root)` folder — or `/docs` if you put the site there — then save.
5. After a minute or two, the site is live at `https://<your-username>.github.io/<repo-name>/`.

If the repo is named `<your-username>.github.io`, the site is served from the root: `https://<your-username>.github.io/`.

All asset paths in this project are relative, so it works both as a user site and as a project site.

A custom domain is optional: add a `CNAME` file with your domain, then point the DNS as GitHub describes in the Pages settings.

## Art notes

The hero, About portraits, and Garage car are original illustrations of Yui and her coupe (no manufacturer names or logos). Swap them by replacing the WebP files in `assets/`:

- `yui-hero.webp` — full-body hero (transparent background)
- `yui-bust-smile.webp` / `yui-bust-wink.webp` — About portraits
- `car-touge.webp` — Garage mountain-pass painting

Keep new images as WebP or JPEG under about 400 KB. The official husky patch (`husky-patch.png`, `emblem-husky.png`) still appears in the header, dossier, and favicon.
