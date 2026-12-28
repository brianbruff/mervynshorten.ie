# mervynshorten.ie redesign

> [!IMPORTANT]
> **This site is now offline.** It was published at `briankeating.net/mervynshorten.ie`, and that address no longer works. The results below were recorded on 28 December 2026, while it was live.

A redesign concept for Mervyn Shorten, Croom, Co. Limerick, optimised for search engines (SEO) and AI assistants (AEO).

![Home page of the redesigned Mervyn Shorten site](docs/screenshot.png)

## Result of the optimisation

**The optimised site reached page one of Google for 11 of 18 product and service searches. The existing site, mervynshorten.ie, reached it for 8.**

| Google page one | Existing site | Optimised site |
| --- | :---: | :---: |
| Product and service searches (18) | 8 | **11** |
| Searches where only this site appeared | 1 | **4** |
| Placed higher when both appeared (7) | **4** | 3 |
| Business name searches (3) | **3, all 1st** | 0 |

The gain was in searches for specific products, where the optimised site had a separate page for each product type. The existing site stayed ahead on the business name and on most searches that mention Croom.

[Read the full report (PDF)](docs/seo-aeo-report.pdf)

### Position by search

Position on page one of Google, where 1 is the top result. A dash means not on page one.

| Search | Existing site | Optimised site |
| --- | :---: | :---: |
| infrared diesel heaters limerick | 5 | **1** |
| slurry pumps limerick | – | **2** |
| hedge cutters limerick bomford | 6 | **3** |
| diet feeders limerick | 9 | **3** |
| disc harrows limerick | – | **4** |
| fertiliser spreaders limerick | – | **6** |
| robot lawnmower limerick mammotion | – | **7** |
| hardware shop croom | **2** | 4 |
| airrex heaters limerick | **2** | 4 |
| farm machinery croom | **3** | 7 |
| lawnmower servicing croom | **3** | 8 |
| bogballe fertiliser spreader limerick | **9** | – |
| mervyn shorten | **1** | – |
| mervyn shorten croom | **1** | – |
| mervyn shorten limerick | **1** | – |

Neither site reached page one for: chainsaws limerick, strimmers limerick, ride on lawnmowers limerick, log splitters limerick, slurry tanks limerick abbey, and lawnmowers croom limerick.

### How the sites are built

| | Existing site | Optimised site |
| --- | --- | --- |
| Pages linked from the homepage | 23 | 55 |
| Pages shown in Google (approximate) | 25 | 30 |
| Homepage files | 2.5 MB | 0.7 MB |
| Separate page per product type | No, sections of one page | Yes |
| Sitemap | None | 54 pages |
| Business structured data | None | Yes |
| Main headings on homepage | Rotating banner slogans | One clear heading |
| Missing pages | Show the homepage | Proper 404 page |

### How it was tested

Searches were run signed out by an automated browser on 28 December 2026, using Google results for Ireland and leaving out map listings. Rankings change by day and location, so these figures are a snapshot. The AEO findings come from checking how each site was built; how often AI assistants mention either site was not tested.

## Working on the site

- `redesign/` is the built site. It is not published: GitHub Pages is switched off and the `Publish site` workflow is disabled
- `redesign-src/` is the source. Edit `data.mjs` to change products or brands

Build, then check links and images (Node 20.11 or later, no dependencies):

    node redesign-src/build.mjs
    node redesign-src/check.mjs

The site address is `siteUrl` in `data.mjs`, still set to the old one. To publish again at a different address, change it there, and the canonical links, sitemap, sharing tags and `llms.txt` all follow.
