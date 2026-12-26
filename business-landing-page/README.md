# Steam & Stone — Responsive Business Landing Page

Warm, editorial responsive landing page for **Steam & Stone** — a fictional specialty coffee roastery & sourdough bakery in Koregaon Park, Pune — built for **WeIntern Pvt Ltd — Web Development Internship (Week 1)**.

## Objective

Design and build a realistic, brand-consistent business landing page using semantic HTML5, modern CSS3, and vanilla JavaScript following a clear conversion flow: **problem → value → offerings/services → trust → action**.

## Tech Stack

- **HTML5:** Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), accessible reservation form, descriptive `alt` text, ARIA attributes
- **CSS3:** CSS custom properties, mobile-first Flexbox & CSS Grid, responsive breakpoints (`640px`, `768px`, `1024px`), consistent border radius & shadows, smooth transitions
- **JavaScript (Vanilla):** Sticky header scroll state, mobile navigation drawer, active section highlight, `IntersectionObserver` scroll reveals, and inline client-side reservation form validation
- **Typography:** Google Fonts (`Fraunces` display serif + `Plus Jakarta Sans` body)
- **Visual Assets:** 3 editorial 4:3 café photographs (`hero-cafe.jpg`, `signature-coffee.jpg`, `about-roastery.jpg`), 5 lightweight 240×240 menu-item thumbnails (`menu-flat-white.jpg`, `menu-caramel-latte.jpg`, `menu-pour-over.jpg`, `menu-butter-croissant.jpg`, `menu-avocado-tartine.jpg`), and a custom SVG favicon/logo

## Features Implemented

- **Sticky Navigation Bar:** Brand mark (`Steam & Stone`), section links (`Home`, `Offerings`, `Menu`, `Story`, `Contact`), primary CTA (`Reserve a Table`), and mobile hamburger drawer
- **Hero Section (Above the Fold):** Clear value proposition, dual CTAs (`Reserve a Table`, `Explore Menu`), hours & location strip, real editorial coffee photography, and featured weekly roast card
- **Highlights Strip:** `4.9 ★` rating, `72 hrs` roast-to-cup freshness, `100%` single-origin Arabica, and daily in-house sourdough bakes
- **Offerings / Services Grid (6 Cards):** Specialty Espresso Bar, Slow Pour-Over Brews, Artisan Bakery & Kitchen, Table Reservations, Whole Bean Subscriptions, and Weekend Brewing Workshops
- **Signature Menu Highlights:** Clean scannable pricing list with a photo thumbnail for every item (`loading="lazy"`, descriptive `alt` text), subtle hover lift, paired with large café showcase photography
- **Roastery Story & Hours:** Direct-trade sourcing points, weekday/weekend hours card, and sunlit interior photograph
- **Guest Testimonials & Action Banner:** 3 authentic guest reviews + Saturday Cupping Club call-to-action
- **Validated Reservation Form:** Name (`required`), Email (`required`), optional Phone, Booking Type selector, Message/Preferred Date (`required`), with HTML5 + inline JavaScript validation and confirmation state
- **Mobile-First & Accessible:** Adapts smoothly below `768px`, proportional image scaling, touch-friendly controls (`≥ 46px` height), skip link, `:focus-visible` states, and `prefers-reduced-motion` support

## Folder Structure

```text
business-landing-page/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── icons/
    │   └── favicon.svg
    └── images/
        ├── hero-cafe.jpg
        ├── signature-coffee.jpg
        ├── about-roastery.jpg
        ├── menu-flat-white.jpg
        ├── menu-caramel-latte.jpg
        ├── menu-pour-over.jpg
        ├── menu-butter-croissant.jpg
        └── menu-avocado-tartine.jpg
```

## Setup & Run Locally

No build step or package installation required.

```bash
python -m http.server 8092 --directory business-landing-page
```

Then open `http://localhost:8092/index.html` (or double-click `index.html`).

## Live Deployment

- **Live URL:** _Add GitHub Pages / Netlify / Vercel link after deployment_

## Screenshots

All required screenshots are captured and stored in `week1-assignments/screenshots/Business Landing/`:

| Screenshot | View | What it shows |
| :--- | :--- | :--- |
| [`landing-desktop.png`](../screenshots/Business%20Landing/landing-desktop.png) | Full landing page — desktop (1440 px) | Complete conversion flow from hero through services, menu, story, testimonials, CTA, contact form, and footer |
| [`landing-hero-mobile.png`](../screenshots/Business%20Landing/landing-hero-mobile.png) | Hero section — mobile (390 px @2x) | Mobile header, value proposition, dual CTAs, hours/location, hero image, and featured roast card |
| [`landing-services.png`](../screenshots/Business%20Landing/landing-services.png) | Services / offerings — desktop (1440 px) | 6 offering cards in a 3×2 grid with icons, titles, and descriptions |
| [`landing-contact-form.png`](../screenshots/Business%20Landing/landing-contact-form.png) | Contact / reservation form — desktop (1440 px) | Contact details cards and the validated reservation & inquiry form |

## Image Credits

Menu-item thumbnails are free-to-use stock photos from [Pexels](https://www.pexels.com) (Pexels License, no attribution required), resized to 240×240 for fast loading:

- Flat White — Pexels photo [894696](https://www.pexels.com/photo/894696/)
- Caramel Latte — Pexels photo [5322559](https://www.pexels.com/photo/5322559/)
- Pour-Over (V60) — Pexels photo [2616164](https://www.pexels.com/photo/2616164/)
- Butter Croissant — Pexels photo [17581159](https://www.pexels.com/photo/17581159/)
- Avocado Tartine — Pexels photo [8775575](https://www.pexels.com/photo/8775575/)

## Author Details

- **Name:** Astik Pawar
- **Email:** astikspawar45@gmail.com
- **GitHub:** https://github.com/astik45
- **LinkedIn:** https://linkedin.com/in/astik-pawar
