# Nexus Widget Demo

A single static page showing how the Nexus chat widget embeds into any site with one script tag.

- `index.html` — demo landing page, embeds the widget via the real snippet format used by the Nexus dashboard's Deploy tab.
- `widget-loader.js` — the actual loader script from `Nexus-frontend/public/widget-loader.js` (unmodified).
- `widget/demo-bot.html` — a static mock of the chat panel the widget's iframe loads. No backend call is made; it's for visual/demo purposes only (the real widget talks to the Nexus API).

## Run locally

Any static file server works, e.g.:

```bash
npx serve .
```

## Deploy

```bash
vercel --prod
```
