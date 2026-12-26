<div align="center">

# CSS Challenge — Flexbox, Grid & Animations

**A focused CSS layout and animation showcase built with pure semantic HTML5 and CSS3 — zero JavaScript, zero frameworks, no build step.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-css--challenge-4F46E5?style=for-the-badge&logo=github&logoColor=white)](https://astik45.github.io/week1-assignments/css-challenge/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#tech-stack)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#tech-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-None-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#tech-stack)

[**🌐 View Live Site**](https://astik45.github.io/week1-assignments/css-challenge/) · [**Flexbox**](https://astik45.github.io/week1-assignments/css-challenge/flexbox-cards.html) · [**Grid**](https://astik45.github.io/week1-assignments/css-challenge/grid-dashboard.html) · [**Animations**](https://astik45.github.io/week1-assignments/css-challenge/animations.html)

</div>

---

## Overview

A four-page CSS showcase split into focused mini-exercises. Each challenge lives in its own HTML page and stylesheet on top of shared design tokens, so layout systems and motion patterns stay clean, readable, and easy to study.

Built with pure **HTML5** and **CSS3** — **no JavaScript**, no CSS frameworks, and no build step.

**🔗 Live site:** [astik45.github.io/week1-assignments/css-challenge](https://astik45.github.io/week1-assignments/css-challenge/)

## Pages

| Page | File | Purpose |
| :--- | :--- | :--- |
| **Overview** | [`index.html`](index.html) | Hub linking all three challenges, each with a live mini preview |
| **Flexbox Card Row** | [`flexbox-cards.html`](flexbox-cards.html) | 3 equal-height cards in a row that stack vertically on small screens |
| **CSS Grid Dashboard** | [`grid-dashboard.html`](grid-dashboard.html) | 7-card responsive telemetry dashboard + 6-item auto-fit gallery |
| **CSS Animations** | [`animations.html`](animations.html) | Button, loader, reveal, card-lift, nav-underline, and beacon motion demos |

## Challenges

### 1. Flexbox Card Row — `flexbox-cards.html` + `css/flexbox.css`

- 3 equal-height testimonial/feature cards in one row on desktop
- Stacks vertically at `768px` and below (`@media (max-width: 768px)`)
- Uses `justify-content`, `align-items`, `gap`, and `flex: 1 1 0` for flexible widths
- Subtle hover feedback plus a demonstrated CSS properties bar beneath the row

### 2. CSS Grid Dashboard & Gallery — `grid-dashboard.html` + `css/grid.css`

- **Telemetry dashboard:** 7 cards on `repeat(3, minmax(0, 1fr))` with `grid-column: span 2` emphasis tiles, mini bar charts, and themed `tile--*` colour accents
- **Auto-fit gallery:** 6 items on `repeat(auto-fit, minmax(270px, 1fr))` — 3 columns on desktop → 2 on tablet → 1 on mobile
- Dashboard rearranges to 2 columns at `≤ 900px` and 1 column at `≤ 560px`
- Every gallery tile is an `<article>` with an `aspect-ratio: 4 / 3` gradient artwork and hover lift

### 3. Subtle CSS Animations — `animations.html` + `css/animations.css`

- **Button hover** — lift + directional arrow slide (inherits page typography via `font-family: inherit`)
- **Loading states** — spinning border loader and staggered pulsing dots
- **Fade-in reveal** — staggered content reveal
- **Card lift** — elevation + shadow shift on `:hover` and keyboard `:focus-visible`
- **Animated underline** — center-outward navigation underline using `transform: scaleX()` (demo nav in a 2×2 grid)
- **Status beacon** — calm pulsing live indicator
- All motion is disabled or neutralised under `prefers-reduced-motion: reduce`

## CSS Techniques Demonstrated

| Technique | Where |
| :--- | :--- |
| Flexbox (`justify-content`, `align-items`, `gap`, `flex`) | `css/flexbox.css` |
| CSS Grid (`repeat()`, `minmax()`, `auto-fit`, `span`) | `css/grid.css` |
| Custom properties & shared tokens | `css/base.css` |
| `transition` & `transform` | `css/flexbox.css`, `css/animations.css` |
| `@keyframes` animations | `css/animations.css` |
| Responsive media queries | `css/flexbox.css`, `css/grid.css` |
| `prefers-reduced-motion` | `css/base.css` |
| `:hover` + `:focus-visible` states | all pages |
| Zero JavaScript | all pages |

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Markup** | Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`), ARIA labels, skip links |
| **Styling** | CSS3 — custom properties, Flexbox, CSS Grid, transitions, transforms, `@keyframes`, media queries, `prefers-reduced-motion` |
| **Typography** | Google Fonts — `Space Grotesk`, `Inter`, `JetBrains Mono` |
| **Scripting** | None — pure HTML + CSS |
| **Deployment** | [GitHub Pages](https://astik45.github.io/week1-assignments/css-challenge/) |

## Project Structure

```text
css-challenge/
├── index.html             # Overview hub
├── flexbox-cards.html     # Flexbox card row
├── grid-dashboard.html    # CSS Grid dashboard & gallery
├── animations.html        # Animation showcase
├── README.md
├── assets/
│   └── icons/
│       └── favicon.svg    # Custom SVG favicon
└── css/
    ├── base.css           # Shared tokens, reset & layout primitives
    ├── flexbox.css        # Flexbox challenge styles
    ├── grid.css           # Grid challenge styles
    └── animations.css     # Animation demos & keyframes
```

Screenshots are stored in the shared [`screenshots/CSS Challenge/`](../screenshots/CSS%20Challenge/) folder of this repository.

## Getting Started

No dependencies or build tools required.

```bash
# 1. Clone the repository
git clone https://github.com/astik45/week1-assignments.git
cd week1-assignments/css-challenge

# 2. Open index.html directly, or serve locally
python -m http.server 8093
```

Then open **http://localhost:8093** in your browser.

## Deployment

Live on **GitHub Pages** at **https://astik45.github.io/week1-assignments/css-challenge/** — served as a static site from the `main` branch of the [`week1-assignments`](https://github.com/astik45/week1-assignments) repository (`/css-challenge/` folder), with no build step.

## Screenshots

| Screenshot | View | What it shows |
| :--- | :--- | :--- |
| [`flex-desktop.png`](../screenshots/CSS%20Challenge/flex-desktop.png) | Flexbox layout — desktop (1440 px) | 3 equal-height cards in one row + demonstrated CSS properties bar |
| [`flex-mobile.png`](../screenshots/CSS%20Challenge/flex-mobile.png) | Flexbox layout — mobile (390 px @2x) | Cards stacked vertically with spacing and alignment preserved |
| [`grid-layout.png`](../screenshots/CSS%20Challenge/grid-layout.png) | Grid challenge — desktop (1440 px) | 7-card telemetry dashboard + 3×2 auto-fit gallery |
| [`animation-demo.png`](../screenshots/CSS%20Challenge/animation-demo.png) | Animation showcase — desktop (1440 px) | Active button hover state, keyboard-focused card lift state, loading spinner, reveal stack, and status beacon |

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
