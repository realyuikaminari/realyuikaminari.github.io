# Game update manifests

Windows builds check these files at launch. Each game has `updates/<id>.json`:

```json
{
  "id": "fomx-gang-most-wanted",
  "title": "Fomx Gang Most Wanted",
  "version": "1.0.4",
  "url": "https://github.com/realyuikaminari/realyuikaminari.github.io/releases/download/…/Game.exe",
  "notes": "Latest build of Fomx Gang Most Wanted.",
  "releasedAt": "2026-11-28"
}
```

`url` is the direct `.exe` download. `updates/index.json` lists every game as `{ "<id>": { "version", "url" } }`.

When a game's version changes in `games.js`, update `updates/<id>.json` and `updates/index.json` in the same commit. The version and download URL in those three places must match.

Shipped Fomx Gang Most Wanted builds request `updates/fomx-most-wanted.json`. That file must stay identical to `updates/fomx-gang-most-wanted.json`, including `sha256`. Update both in the same commit.
