<div align="center">

# Steam & Stone — Business Landing Page

**A warm, editorial responsive landing page for a fictional specialty coffee roastery & sourdough bakery in Pune — built with semantic HTML5, CSS3, and vanilla JavaScript.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-business--landing--page-6F4E37?style=for-the-badge&logo=github&logoColor=white)](https://astik45.github.io/week1-assignments/business-landing-page/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#tech-stack)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#tech-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#tech-stack)

[**🌐 View Live Site**](https://astik45.github.io/week1-assignments/business-landing-page/) · [**☕ Explore the Menu**](https://astik45.github.io/week1-assignments/business-landing-page/#menu) · [**📅 Reserve a Table**](https://astik45.github.io/week1-assignments/business-landing-page/#contact)

</div>

---

## Overview

**Steam & Stone** is a fictional specialty coffee roastery and sourdough bakery in Koregaon Park, Pune. This landing page presents the brand through a clear, conversion-focused narrative — **problem → value → offerings → trust → action** — using a warm editorial palette, serif display typography, real café photography, and a consistent spacing system.

Built with pure **HTML5**, **CSS3**, and **vanilla JavaScript** — no UI frameworks, no CSS libraries, and no build step.

**🔗 Live site:** [astik45.github.io/week1-assignments/business-landing-page](https://astik45.github.io/week1-assignments/business-landing-page/)

## Page Sections

| Section | Anchor | Highlights |
| :--- | :--- | :--- |
| **Sticky Navigation** | — | Brand mark, section links (`Home`, `Offerings`, `Menu`, `Story`, `Contact`), primary *Reserve a Table* CTA, and a mobile drawer |
| **Hero** | `#home` | Value proposition, dual CTAs (`Reserve a Table`, `Explore Menu`), hours & location strip, editorial café photograph, and a featured weekly roast card |
| **Highlights Strip** | — | `4.9 ★` guest rating, `72 hrs` roast-to-cup freshness, `100%` single-origin Arabica, and daily in-house sourdough bakes |
| **Offerings** | `#services` | 6 service cards: Specialty Espresso Bar, Slow Pour-Over Brews, Artisan Bakery & Kitchen, Table Reservations, Whole Bean Subscriptions, and Weekend Brewing Workshops |
| **Signature Menu** | `#menu` | 5 menu highlights with prices, descriptions, and a photo thumbnail for every item |
| **Roastery Story** | `#about` | Direct-trade sourcing story, opening-hours card, and sunlit interior photograph |
| **Guest Reviews** | — | 3 five-star guest testimonials |
| **CTA Banner** | — | Weekend tasting session call-to-action |
| **Contact & Reservation** | `#contact` | Address, phone, and email cards beside a validated reservation & inquiry form |
| **Footer** | — | Brand summary, explore links, hours, contact details, and credits |

## Features

- **Sticky Header with Scroll State** — elevated header appears once you scroll, and the active section link updates as you move through the page
- **Mobile Navigation Drawer** — animated hamburger toggle with `aria-expanded`, Escape-to-close, and auto-close on link tap
- **Scroll Reveal Animations** — subtle `IntersectionObserver` reveals with a no-observer fallback and `prefers-reduced-motion` support
- **Validated Reservation Form** — HTML5 attributes (`required`, `minlength`, `type="email"`) enhanced with inline JavaScript validation, per-field error messages (`role="alert"`), and an accessible confirmation state; includes Name, Email, optional Phone, Booking Type selector, and Message / Preferred Date
- **Back-to-Top Control** — appears after scrolling and returns smoothly to the top of the page
- **Fully Responsive** — mobile-first layout using Flexbox and CSS Grid with breakpoints at `640px`, `768px`, and `1024px`, plus a `480px` refinement; navigation stays usable below `768px`
- **Accessible** — skip link, semantic landmarks, visible `:focus-visible` states, descriptive `alt` text, ARIA labels, and touch-friendly controls (`≥ 46px` height)
- **Optimized Assets** — progressive JPEG editorial photos (~140–175 KB), lazy-loaded 240×240 menu thumbnails (8–13 KB each), and a custom SVG favicon

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Markup** | Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`), ARIA attributes, accessible form markup |
| **Styling** | CSS3 custom properties (brand palette, spacing, radii, shadows), mobile-first Flexbox & CSS Grid, media queries, transitions |
| **Interactivity** | Vanilla JavaScript (ES6+) — scroll state, mobile drawer, active-nav tracking, `IntersectionObserver`, form validation |
| **Typography** | Google Fonts — `Fraunces` (display serif) + `Plus Jakarta Sans` (body) |
| **Imagery** | Editorial café photography + [Pexels](https://www.pexels.com) menu thumbnails (see credits below) |
| **Deployment** | [GitHub Pages](https://astik45.github.io/week1-assignments/business-landing-page/) |

## Project Structure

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

Screenshots are stored in the shared [`screenshots/Business Landing/`](../screenshots/Business%20Landing/) folder of this repository.

## Getting Started

No dependencies or build tools required.

```bash
# 1. Clone the repository
git clone https://github.com/astik45/week1-assignments.git
cd week1-assignments/business-landing-page

# 2. Open index.html directly, or serve locally
python -m http.server 8092
```

Then open **http://localhost:8092** in your browser.

> **Note:** Steam & Stone is a fictional brand. The address, phone number, and email are placeholders, and the reservation form is a front-end demo — it validates input and shows a confirmation state, but does not send data to a backend.

## Deployment

The page is live on **GitHub Pages** at **https://astik45.github.io/week1-assignments/business-landing-page/** — served as a static site from the `main` branch of the [`week1-assignments`](https://github.com/astik45/week1-assignments) repository (`/business-landing-page/` folder), with no build step.

## Screenshots

| Screenshot | View | What it shows |
| :--- | :--- | :--- |
| [`landing-desktop.png`](../screenshots/Business%20Landing/landing-desktop.png) | Full landing page — desktop (1440 px) | Complete conversion flow from hero through services, menu, story, testimonials, CTA, contact form, and footer |
| [`landing-hero-mobile.png`](../screenshots/Business%20Landing/landing-hero-mobile.png) | Hero section — mobile (390 px @2x) | Mobile header, value proposition, dual CTAs, hours/location, hero image, and featured roast card |
| [`landing-services.png`](../screenshots/Business%20Landing/landing-services.png) | Services / offerings — desktop (1440 px) | 6 offering cards in a 3×2 grid with icons, titles, and descriptions |
| [`landing-contact-form.png`](../screenshots/Business%20Landing/landing-contact-form.png) | Contact / reservation form — desktop (1440 px) | Contact detail cards beside the validated reservation & inquiry form |

## Image Credits

Menu-item thumbnails are free-to-use stock photos from [Pexels](https://www.pexels.com) (Pexels License, no attribution required), resized to 240×240 for fast loading:

- Flat White — Pexels photo [894696](https://www.pexels.com/photo/894696/)
- Caramel Latte — Pexels photo [5322559](https://www.pexels.com/photo/5322559/)
- Pour-Over (V60) — Pexels photo [2616164](https://www.pexels.com/photo/2616164/)
- Butter Croissant — Pexels photo [17581159](https://www.pexels.com/photo/17581159/)
- Avocado Tartine — Pexels photo [8775575](https://www.pexels.com/photo/8775575/)

## Connect

**Astik Pawar** — AI Full-Stack Developer

[![Email](https://img.shields.io/badge/Email-astikspawar45%40gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:astikspawar45@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-astik--pawar-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/astik-pawar)
[![GitHub](https://img.shields.io/badge/GitHub-astik45-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/astik45)
[![Portfolio](https://img.shields.io/badge/Portfolio-astik--s--portfolio.netlify.app-FF5A1F?style=flat-square&logo=netlify&logoColor=white)](https://astik-s-portfolio.netlify.app)

---

<div align="center">

Designed & built by **Astik Pawar**

</div>
