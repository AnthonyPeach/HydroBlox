# HydroBlox.com — Project Context

This is the consolidated HydroBlox marketing site. It replaces two Wix sites
(hydroblox.com + hydrobloxtech.com) with one static site deployed to Netlify at
**www.hydroblox.com**. This file is the source of truth for a new session — read it first.

## What this is
- A 23-page static HTML site. No framework, no build step required to deploy — Netlify serves the files directly.
- `gen.py` is a Python generator that stamps a consistent SEO `<head>` + shared nav + footer onto pages. Not required at runtime; used when regenerating pages.
- The homepage was migrated out of a single-file SPA into real, indexable pages. Do not reintroduce SPA/JS view-switching — every page must be a real URL for SEO.

## CRM connection (added 2026-12-04)
- `js/hb-track.js` (loaded by a `<script>` tag inside every page's `<footer>`): remembers where a visitor first came from
  (UTM tags, gclid/fbclid, landing page, referring site) and, when the contact or engineering-guide form is sent, also
  sends the lead to the HydroBlox CRM. The Netlify form still submits, so the email copy keeps coming.
- Keep that script tag in the footer of every page, including new blog posts (it's part of the verbatim footer).
- The form token in it is public by design: it can only create leads, and only from www.hydroblox.com / the Netlify site.
- Google Analytics loads only when `HB_GA_ID` in that file is filled in.

## Brand system (do not drift)
- Source of truth: **HydroBlox Brand Guidelines 2026 — Sky Blue** (replaced the teal version on 2026-11-30). Logo = ribbon drop + "Hydro" (Source Serif 4 Bold) + "*Blox*" (Source Serif 4 Italic, Sky Blue; light blue `#7CC7F2` on navy) + byline "MOVING WATER RESPONSIBLY" (tracked Inter caps). Never restyle or recolor it.
- Logo on the site: `.logo` lockup in `.nav-template.html` / `.footer-template.html` (drop images `img/hydroblox-drop.png`, `img/hydroblox-drop-reverse.png` for dark backgrounds). Favicon/app icon = drop in a navy tile (`img/favicon-32.png`, `img/apple-touch-icon.png`, `img/icon-512.png`). Share image `img/hydroblox-social.jpg`.
- Fonts: **Source Serif 4 Bold** every headline, always upright; the italic payoff (`<em>` in a heading) in **Source Serif 4 Italic**, sky blue; **Inter** body; **JetBrains Mono** labels.
- Colors (tokens in `css/site.css`): Deep Navy `#0E1F2F` (`--navy`), Sky Blue `#1B78B8` (`--sky`: "Blox", emphasis, buttons), Water `#3BA5E0` (`--sky2`: accents on navy, diagrams), Ice `#E6F3FC` (`--mint`: washes), Paper `#F4F9FD` (`--off`: page background). `--teal` `#145F94` is the darker hover shade (name kept for old code).
- Signature: navy→deep-sky diagonal gradients; alternating white/off "ruled" section bands; the pressure-fed "0.0% grade" mechanism diagram.
- Four cutaway feature icons (Clog-Free, Natural Pressure, 40,000 lbs, 100% Recycled) live on the homepage benefit cards. Light variants on light sections.
- Photos are still missing: `.img-ph` placeholders hold every photo slot. Drop real assets into `/img` and replace placeholders.

## Positioning (the messaging spine)
- Dual-track: **circularity hooks, drainage converts.** "Waste in. Infrastructure out." is the attention line; the spec data closes.
- Unifying idea: a French drain moves water into gravel that clogs; an MRF moves film to landfill. Both relocate the problem. HydroBlox ends it. Recycled content is the *mechanism*, not a virtue.
- Voice: Ed's technical edge + brand authority. Short sentences. Name the villain (gravel, fabric, the MRF). Numbers over adjectives. No exclamation points, no "innovative/seamless/hassle-free."

## CLAIMS — hard rules (legal)
NEVER put these on any page (all were scrubbed; keep them out):
- "Federally Approved" — no such designation exists for a drainage product.
- "NPDES/MS4 certified/compliant" — these regulate the discharger, not the product. Allowed phrasing: "supports NPDES / MS4 permit documentation."
- "Never clogs / never fails / clog-free forever" — use "nothing to clog" (structural fact: no aggregate, no geotextile).
- "World's most advanced" or any unsubstantiated superlative.
- Age claim is **18 years**, everywhere. Never 15+, "over fifteen," or "over ten."
- Reach claim is **"installed worldwide"** (Anthony, 2026-12-04). Keep "nationwide" only where the sentence is about a US fact (Home Depot Pro, NPDES/MS4 rules, US soils/farmland).
- Solar figures (rows 15 ft apart instead of 25 ft; time on site 260 → 12 days a year) are approved for HydroBlox: Anthony confirmed on 2026-12-04 that they came from Ed. Used in the Solar & Wind calculator.
- The "~65% install-cost savings (Cumberland, MD)" claim was removed 2026-12-09 (Anthony: "remove it for now"); keep it off until Ed confirms it in writing.
- Calculators show what HydroBlox gives back (play, events, output, upkeep). Never put a price or install cost for the job on the site.

## Verified specs (safe to use)
40,000 lbs/ft² compression · 14.25 gal/min flow per 40" plank · 0.0% slope · 100% recycled film ·
sold via Home Depot Pro nationwide + regional distributors (US, Canada, Puerto Rico) · phone 724-719-2660.

## OPEN — `[SOURCE NEEDED]` (blocks publish; get from Ed Grieser, HydroBlox Technologies)
Search the tree for `SOURCE NEEDED` to find every flag. They include:
ASTM designations + test results, install count ("thousands" is unverified), tonnage diverted,
load ratings for products, flow rates per product, DOT approvals (roadway), Class I/AREMA (rail),
named reference projects + permission (slope, turf), stormwater-filtering removal efficiencies,
transition-box sizes, warranty terms. Also: replace the gmail contact address with a domain email.

## Structure
```
index.html  about  sustainability  gallery  blog  where-to-buy  contact
products/{hydroplanks,stormwater-retention-box,hydronoodles,transition-boxes}
specs/index + {how-it-works,installation,downloads,roadway-underdrains,railroad,
               slope-stabilization,turf-sports,solar-wind,stormwater-filtering}
serve/{agriculture,municipalities,residential,industrial-commercial,golf-courses,golf-drainage-audit,home-drainage-checklist}
   ("Who We Serve" menu; hand-built from specs/turf-sports.html, not by gen.py. The menu also
    links Sports Complexes, Roadways, Railways, Solar & Wind to their specs/ pages)
   Golf funnel: golf blog posts + Golf Courses page -> calculator -> golf-drainage-audit (Netlify form
   "golf-audit", not in the menus on purpose) -> HydroBlox team. Golf posts end with the audit CTA.
   Home funnel: residential blog posts + Residential page -> home-drainage-checklist (Netlify form
   "home-drainage-check", not in menus) -> HydroBlox team. Residential posts end with the checklist CTA.
legal/{privacy-policy,terms}
css/site.css · _redirects · netlify.toml · robots.txt · sitemap.xml · gen.py
```

## Links and addresses (SEO, 2026-12-09)
- Internal links leave off ".html" (`href="../contact"`, `href="../"` for home, `href="specs/"` for the specs hub) so they match each page's canonical address. Netlify serves the .html file behind it.
- The specs hub's official address is `/specs/` (with the slash). `sitemap.xml` has a `<lastmod>` per page: update it when a page changes.
- `_redirects` sends every old Wix URL (both sites) to its closest new page; add any newly found old URL there.

## Photos
Real project photos (added 2026-12-06) live in `img/photos/` (full size, 1600px) and `img/photos/sm/` (thumbnails, 720px), with all hidden data (GPS, camera) stripped. Originals: /Volumes/G-RAID/HydroBlox/Images. Each industry page has a "From the field" section (`id="photos"`) of 6 photos above its closing call to action; `gallery.html` shows all 74 with filter buttons. `js/hb-photos.js` is the tap-to-enlarge viewer. Avoid photos where children's faces are visible. The Agriculture folder holds plant-growth trials, not farm fields: swap in real farm photos when Anthony has them.

## Blog
Grok writes the blog posts (Anthony, 2026-12-05). The old Claude auto-publish workflow was
deleted (2026-12-05); there is no automated blog job. Don't add one back unless Anthony asks.
`.claude/blog-playbook.md` and `.claude/blog-topics.md` are still the house rules and topic list.

## SEO conventions (every page)
Unique title ≤60 chars, unique description ~150-160, canonical to https://www.hydroblox.com/<path>,
OG + Twitter tags, one intent-matched `<h1>`, JSON-LD (Organization on home, Product on product pages,
BreadcrumbList on sub-pages). `_redirects` 301s every hydrobloxtech.com URL to its new home — preserve it.
Canonical host is **www**; bare domain 301s to www.

## Known refinements (not blockers)
1. The 3 product pages currently share the products-view body — give each its own product-only content.
2. Specs sub-pages have real structure but `[SOURCE NEEDED]` placeholders for hard numbers.
3. `/img` is empty — placeholders until real photography lands.
4. Contact form is wired to Netlify Forms (name="contact"); confirm notification routing after deploy.

## Deploy
Netlify, publish directory = repo root. `netlify.toml` forces www + sets security headers.
After first deploy: point hydrobloxtech.com at this site so `_redirects` can 301 it.

## Pre-launch: hidden from Google (17 Dec 2026)

`netlify.toml` sends `X-Robots-Tag: noindex, nofollow` on every page, at Anthony's request, until the site launches. Remove that line on launch day. Leave `robots.txt` allowing crawling, since Google has to fetch a page to see the header.
