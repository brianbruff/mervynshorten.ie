# mervynshorten.ie redesign

**Live site: [briankeating.net/mervynshorten.ie](https://briankeating.net/mervynshorten.ie/)**

[![Home page of the redesigned Mervyn Shorten site](docs/screenshot.png)](https://briankeating.net/mervynshorten.ie/)

A redesign concept for Mervyn Shorten, Croom, Co. Limerick.

- `redesign/` is the built site, published to GitHub Pages on every push to `main`
- `redesign-src/` is the source. Edit `data.mjs` to change products or brands

Build, then check links and images (Node 20.11 or later, no dependencies):

    node redesign-src/build.mjs
    node redesign-src/check.mjs

The published address is `siteUrl` in `data.mjs`. Change it there when the site moves domain, and the canonical links, sitemap, sharing tags and `llms.txt` all follow.
