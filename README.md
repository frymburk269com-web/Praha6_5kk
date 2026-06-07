# Byt 5+1 · Areál Hvězda, Praha 6 — landing page

A premium single-property landing page for Sibo Estate, built as a natural
extension of [sibo-estate.com](https://www.sibo-estate.com) (same palette,
typography, logo, and button style).

- **Static** — semantic HTML + one CSS file + one vanilla-JS file. No build step,
  no framework, no dependencies.
- **Fast** — all photos pre-optimised (full ≈ 200–300 KB, thumbnails served in the
  grid, hero ≈ 250 KB). Lazy-loaded images, deferred JS.
- **Multilingual** — CZ default with **EN · RU · DE · UA** in a header dropdown
  (remembers the visitor's choice).
- **Responsive** — mobile-first, no horizontal scroll down to 320 px.
- **Netlify Forms** — lead form emails you with zero backend, honeypot spam trap.

---

## 1. Deploy to Netlify

The main domain is already on Netlify, so this goes up as a new site that you'll
point a subdomain at (e.g. `praha6.sibo-estate.com`).

### Option A — drag & drop (fastest)
1. Log in to Netlify → **Add new site → Deploy manually**.
2. Drag the **`praha6-hvezda-landing`** folder onto the upload area.
3. Done. Netlify gives you a temporary `*.netlify.app` URL to preview.

### Option B — Git (recommended for ongoing edits)
1. Push this folder to a Git repo (GitHub/GitLab/Bitbucket).
2. Netlify → **Add new site → Import from Git** → pick the repo.
3. Build settings are read automatically from [`netlify.toml`](netlify.toml):
   - Publish directory: `.`  ·  Build command: *(none)*

### Point the subdomain
1. Site → **Domain management → Add a domain** → `praha6.sibo-estate.com`.
2. In your DNS (where `sibo-estate.com` is managed) add the CNAME Netlify shows,
   typically:
   `praha6  CNAME  <your-site>.netlify.app`
   *(If the domain is managed inside Netlify DNS, it offers to add this for you.)*
3. HTTPS is provisioned automatically.

---

## 2. Lead form → your inbox

The form uses **Netlify Forms** and is detected automatically on deploy
(`data-netlify="true"`, form name **`prohlidka-praha6`**).

To receive submissions by email:
1. Netlify → **Forms → prohlidka-praha6 → Settings & notifications**.
2. **Add notification → Email notification** → enter the address(es) to notify.

Spam protection is built in: a hidden honeypot field (`bot-field`) plus Netlify's
own filtering. The visitor sees an inline **“Děkujeme!” / “Thank you!”** state on
success (no page reload).

---

## 3. Where to drop your content

| What | Where | Notes |
|------|-------|-------|
| **Property photos** | `assets/images/gallery/` | See *“Replacing photos”* below — keep the same filenames and they just work. |
| **Hero photo** | `assets/images/hero.jpg` | The full-bleed top image. Replace the file (keep the name). |
| **Agent photo** | `assets/images/agent.jpg` | Already wired (Ing. Igor Salikov). Replace the file to update it. |
| **Property PDF** | `assets/docs/prezentace-praha6.pdf` | A generated 1-page A4 sheet (brand-styled). Regenerate it anytime with `python gen_pdf.py`, or overwrite the file with your own. |
| **Floor plan** | `assets/images/` | Optional — see *“Floor plan”* below. |

### Replacing photos
The gallery and floor-plan previews are driven by one list at the top of
[`assets/js/main.js`](assets/js/main.js) — the **`IMAGES`** array. Each entry:

```js
{ file: '01-obyvaci-pokoj', span: 'sq', cz: 'Obývací pokoj', en: 'Living room' }
```

- `file` — filename **without** extension, expecting `assets/images/gallery/<file>.jpg`
  **and** a matching thumbnail at `assets/images/gallery/thumb/<file>.jpg`.
- `span` — tile size in the mosaic: `wide`, `tall`, `sq`, or `2`.
- `cz` / `en` — caption shown on hover and in the lightbox.

To add a photo: drop `myroom.jpg` into `gallery/` **and** a smaller copy into
`gallery/thumb/`, then add a line to the `IMAGES` array. (A quick way to make the
thumbnail is any image resizer at ~800 px wide, quality ~80.)

> The originals you supplied were ~2 MB PNGs; they were resized and re-compressed
> to web JPEGs so the page loads fast. Your full-resolution originals remain
> untouched in the parent folder.

### Floor plan
The *Dispozice* section shows the supplied **floor plan** (`assets/images/floorplan.jpg`)
— click it to open it large in the lightbox — followed by an **interactive room
preview** (click a room → its photo appears).
- To replace the plan, overwrite `assets/images/floorplan.jpg` (keep the name).
  Source it from `ChatGPT Image … .png` in the parent folder if you want to
  re-export at a different size.
- Want clickable rooms *on the plan itself* (hotspots that highlight)? That can be
  layered on top of this image — just say the word.

---

## 4. Editing text & price

- **All copy in all 5 languages lives in one file:**
  [`assets/js/i18n.js`](assets/js/i18n.js). It's a simple dictionary — find the
  key, edit the string for each language (`cs`, `en`, `ru`, `de`, `uk`). The
  page elements reference these keys via `data-i18n` attributes in `index.html`,
  so you normally only touch `i18n.js`.
  - `cap.*` = gallery captions, `room.*` = floor-plan room names.
  - To add another language: add it to the `langs` list at the top and copy one
    language block into a new `xx: { … }` section.
- **Price:** shown as `29 900 000 Kč` in the hero (edit it directly in
  `index.html`, the `price-value` span). To switch to *“Cena na vyžádání” /
  “Price on request”*, change one attribute in `index.html`:

  ```html
  <div class="hero-price" data-mode="show">   <!-- show the figure -->
  <div class="hero-price" data-mode="request"><!-- show "Cena na vyžádání" -->
  ```

- **Contact details** (phone `+420 702 741 108`, email `info@sibo-estate.com`)
  appear in the header, agent card, contact section and footer — update all if
  the agent uses a direct line.
- **Privacy:** per the brief, only the *neighbourhood* is shown (map centred on
  Praha 6 / Petřiny, no pin, no street). The exact address is intentionally not
  published anywhere on the page.

---

## 5. Local preview

Any static server works, e.g. from inside `praha6-hvezda-landing/`:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

---

## File map

```
praha6-hvezda-landing/
├── index.html               # the whole page (bilingual content lives here)
├── netlify.toml             # Netlify config: publish dir, headers, caching
├── robots.txt
├── assets/
│   ├── css/styles.css       # brand system + all styles
│   ├── js/
│   │   ├── i18n.js          # ALL copy, 5 languages (CZ·EN·RU·DE·UA)
│   │   └── main.js          # language switch, gallery+lightbox, floor plan, form
│   ├── docs/
│   │   └── prezentace-praha6.pdf   # placeholder — replace with final PDF
│   └── images/
│       ├── hero.jpg
│       ├── floorplan.jpg    # the supplied půdorys
│       ├── agent.jpg        # agent portrait (Ing. Igor Salikov)
│       └── gallery/         # full-size + /thumb versions
└── README.md
```

— Built to match the Sibo Estate brand. Questions or tweaks welcome.
