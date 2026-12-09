# Jincai Digital English Website — V1 Demo

Static, zero-dependency V1 English website demonstration built under the confirmed Option A architecture (`HTML5 + CSS3 + Vanilla JS`).

## Local Preview

1. **Direct Browser Open (Zero Setup):**
   Double-click `index.html` in Windows File Explorer (or drag it into Chrome / Edge / Firefox / Safari). All navigation, tabs, solution filters, and form validation/mailto preview work over `file://`.

2. **Optional Local HTTP Server:**
   ```powershell
   cd site
   python -m http.server 8080
   ```
   Then open `http://localhost:8080/index.html`.

## Directory Layout

- `index.html` — Home page (Hero, 1+2+N blueprint, OpenPeppol/ISO credentials, 6 capability cards, standards band, anonymized practice preview)
- `products.html` — Interactive product explorer (6 product domains across Global Compliance & Enterprise China Tax/API) + 4-layer architecture
- `solutions.html` — 1+2+N & G-A-I-L governance, 3-tier cross-border data vault, 5-step overseas roadmap, filterable solutions & anonymized scenarios
- `about.html` — Company background, active certifications (OpenPeppol AP/SMP, 11 ISO standards, CMMI-5, MLPS Level 3), and ecosystem governance notice
- `contact.html` — Contact channels, static inquiry prototype (`mailto:` generator), 5-step cooperation workflow, and pending confirmation summary
- `assets/css/` — `tokens.css`, `base.css`, `pages.css`
- `assets/js/main.js` — Responsive navbar, accessible ARIA tabs, solution filters, and `:user-invalid` form validation
- `assets/images/` — Placeholder circular `JC` vector emblem (`favicon.svg`, `logo-placeholder.svg`)
