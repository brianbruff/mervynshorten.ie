# mervynshorten.ie redesign

A redesign concept for Mervyn Shorten, Croom, Co. Limerick.

- `redesign/` is the built site, published to GitHub Pages on every push to `main`
- `redesign-src/` is the source. Edit `data.mjs` to change products or brands

Build, then check links and images (Node 20.11 or later, no dependencies):

    node redesign-src/build.mjs
    node redesign-src/check.mjs
