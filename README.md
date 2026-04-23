# Pandit shankarshastri – Astrologer Website

> Best Astrologer in karnataka · Vedic Astrology · Spiritual Healing

---

## 📁 Project Structure

```
raaghhu/
│
├── index.html              ← Single-Page App entry point (all pages)
│
├── css/                    ← Stylesheets (load order matters)
│   ├── global.css          ← CSS tokens, reset, keyframes, buttons
│   ├── nav.css             ← Ticker, navbar, social sidebar
│   ├── hero.css            ← Home hero + zodiac wheel
│   ├── sections.css        ← Services, why-us, advice, testimonials, contact
│   ├── pages.css           ← Page heroes, about, service detail
│   └── footer.css          ← Footer styles
│
├── js/                     ← Scripts (load order matters)
│   ├── data.js             ← SD object — all 15 service content blocks
│   ├── router.js           ← gp(), gs(), tf() — SPA page routing
│   ├── wheel.js            ← Zodiac wheel + star particle animations
│   ├── cursor.js           ← Custom gold cursor
│   └── ticker.js           ← Top ticker / marquee
│
└── assets/                 ← Static assets
    ├── images/             ← Local images (logo, team, etc.)
    ├── icons/              ← Favicon, app icons
    └── fonts/              ← Self-hosted fonts (if any)
```

---

## 🌐 Pages (SPA — all inside `index.html`)

| Page ID       | Route Function | Description                        |
|---------------|----------------|------------------------------------|
| `p-home`      | `gp('home')`   | Main landing page with hero        |
| `p-services`  | `gp('services')` | All 15 services grid             |
| `p-about`     | `gp('about')`  | About Pandit Raaghhu              |
| `p-service`   | `gs(name, id)` | Dynamic individual service detail  |
| `p-contact`   | `gp('contact')` | Contact form + map                |
| `p-blog`      | `gp('blog')`   | Blog (coming soon)                 |

---

## 🎨 CSS Architecture

| File           | Responsibility                                  |
|----------------|-------------------------------------------------|
| `global.css`   | `:root` tokens, resets, keyframes, `.btn-*`    |
| `nav.css`      | `.ticker`, `.nav`, `.ss` (social sidebar)      |
| `hero.css`     | `.hero`, `.zw` (zodiac wheel), `.hs` stats     |
| `sections.css` | `.svc-sec`, `.why-sec`, `.adv-sec`, `.test-sec`, `.ct-sec` |
| `pages.css`    | `.ph` (page hero), `.ab-wrap`, `.sp-wrap`, `.svc-list-sec` |
| `footer.css`   | `footer`, `.ft-*`                              |

---

## ⚙️ JS Architecture

| File         | Exports / Globals          | Purpose                              |
|--------------|---------------------------|--------------------------------------|
| `data.js`    | `window.SD`               | Service content data object          |
| `router.js`  | `gp()`, `gs()`, `tf()`    | Page switching, service detail fill  |
| `wheel.js`   | –                         | Zodiac wheel spokes, ticks, stars    |
| `cursor.js`  | –                         | Custom cursor `#cur` / `#cur2`       |
| `ticker.js`  | –                         | Auto-scroll ticker duplication       |

---

## 📞 Contact Details

- **Phone:** +91 9148874539  
- **Email:** shankarshastri1992@gmail.com 
- **Address:** Bengaluru,Karnataka

---

## 🛠️ Tech Stack

- **HTML5** — Semantic, accessible markup  
- **Vanilla CSS** — Custom properties, animations, responsive  
- **Vanilla JS** — Zero dependencies SPA router  
- **Google Fonts** — Cinzel Decorative, Cinzel, Playfair Display, Outfit  
