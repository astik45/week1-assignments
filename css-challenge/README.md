# CSS Challenge — Flexbox, Grid & Animations

A focused CSS layout and animation showcase built for **WeIntern Pvt Ltd — Web Development Internship (Week 1)** using pure semantic HTML5 and CSS3 (zero JavaScript).

## Objective

Demonstrate practical mastery of **Flexbox**, **CSS Grid**, and **CSS Animations** through clean, separated stylesheets, purpose-based class names, and responsive layouts verified across desktop, tablet, and mobile viewports.

## Tech Stack

- **HTML5:** Semantic structure (`header`, `nav`, `main`, `section`, `article`, `footer`) and accessibility landmarks
- **CSS3:** Custom properties, Flexbox, CSS Grid (`repeat()`, `minmax()`, `auto-fit`, `span`), `transition`, `transform`, `@keyframes`, and `prefers-reduced-motion`
- **Typography:** Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`)

## Challenges Implemented

1. **Flexbox Card Row (`flexbox-cards.html` + `css/flexbox.css`):**
   - 3 equal-height testimonial/feature cards in a row on desktop
   - Stacks vertically at `768px` and below (`@media (max-width: 768px)`)
   - Uses `justify-content`, `align-items`, `gap`, `flex: 1 1 0`, and hover feedback
2. **CSS Grid Dashboard & Gallery (`grid-dashboard.html` + `css/grid.css`):**
   - 7-card telemetry dashboard using `repeat(3, minmax(0, 1fr))` and `grid-column: span 2`
   - 6-item auto-fit gallery using `repeat(auto-fit, minmax(270px, 1fr))` — 3 columns on desktop, 2 on tablet, 1 on mobile
   - Dashboard rearranges smoothly on tablet (`<= 900px`, 2 columns) and mobile (`<= 560px`, 1 column)
   - Every tile is an `<article>` with an `aspect-ratio: 4 / 3` gradient and hover lift
3. **Subtle CSS Animations (`animations.html` + `css/animations.css`):**
   - Button hover lift & directional arrow slide (inherits page typography)
   - Spinning border loader & staggered pulsing dots
   - Staggered fade-in content reveal
   - Interactive card lift & shadow elevation on both `:hover` and keyboard `:focus-visible`
   - Animated center-outward navigation underline (`scaleX`)
   - Calm live status beacon pulse
   - All motion is disabled/neutralized under `prefers-reduced-motion: reduce`

## Folder Structure

```text
css-challenge/
├── index.html             (Overview hub)
├── flexbox-cards.html     (Challenge 1: Flexbox)
├── grid-dashboard.html    (Challenge 2: CSS Grid)
├── animations.html        (Challenge 3: Animations)
├── README.md
├── assets/
│   └── icons/
│       └── favicon.svg    (Custom SVG favicon)
└── css/
    ├── base.css           (Shared tokens & layout)
    ├── flexbox.css
    ├── grid.css
    └── animations.css
```

## Setup & Run Locally

No build step required. Open `index.html` directly or serve locally:

```bash
python -m http.server 8093 --directory css-challenge
```

Then visit `http://localhost:8093/index.html`.

## Live Deployment

- **Live URL:** _Add GitHub Pages / Netlify / Vercel link after deployment_

## Screenshots

All required screenshots are captured and stored in `week1-assignments/screenshots/CSS Challenge/`:

| Screenshot | View | What it shows |
| :--- | :--- | :--- |
| [`flex-desktop.png`](../screenshots/CSS%20Challenge/flex-desktop.png) | Flexbox layout — desktop (1440 px) | 3 equal-height cards in one row + demonstrated CSS properties bar |
| [`flex-mobile.png`](../screenshots/CSS%20Challenge/flex-mobile.png) | Flexbox layout — mobile (390 px @2x) | Cards stacked vertically with spacing and alignment preserved |
| [`grid-layout.png`](../screenshots/CSS%20Challenge/grid-layout.png) | Grid challenge — desktop (1440 px) | 7-card telemetry dashboard + 3×2 auto-fit gallery |
| [`animation-demo.png`](../screenshots/CSS%20Challenge/animation-demo.png) | Animation showcase — desktop (1440 px) | Active button hover state, keyboard-focused card lift state, loading spinner, reveal stack, and status beacon |

## Author Details

- **Name:** Astik Pawar
- **Email:** astikspawar45@gmail.com
- **GitHub:** https://github.com/astik45
- **LinkedIn:** https://linkedin.com/in/astik-pawar
