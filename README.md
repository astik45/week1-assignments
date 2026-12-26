# Web Development Internship — Week 1 Projects

A collection of three frontend projects built for **WeIntern Pvt Ltd — Web Development Internship (Week 1)** using pure semantic **HTML5**, modern **CSS3**, and vanilla **JavaScript** (no external UI frameworks or build step required).

## Projects Overview

| Project | Folder | Summary | Live Link |
| :--- | :--- | :--- | :--- |
| **Portfolio Website** | [`portfolio-website/`](portfolio-website/) | Multi-page developer portfolio (`index`, `about`, `projects`, `contact`) aligned with `Astik_Resume.pdf`, featuring dark/light mode toggle, downloadable resume, project filtering, and interactive architecture node inspection. | [astik-s-portfolio.netlify.app](https://astik-s-portfolio.netlify.app) |
| **Business Landing Page — Steam & Stone** | [`business-landing-page/`](business-landing-page/) | Editorial specialty coffee roastery & café landing page for **Steam & Stone** (Pune) with sticky nav, above-the-fold hero + real café photography, 6 offering cards, signature menu, roastery story & hours, testimonials, and a validated reservation form. | [astik45.github.io/week1-assignments/business-landing-page](https://astik45.github.io/week1-assignments/business-landing-page/) |
| **CSS Challenge — Flexbox, Grid & Animations** | [`css-challenge/`](css-challenge/) | Focused CSS layout and animation showcase with responsive Flexbox card rows, CSS Grid dashboards & galleries (`repeat()`, `minmax()`, `span`), and subtle CSS animations (`transition`, `transform`, `@keyframes`). | [astik45.github.io/week1-assignments/css-challenge](https://astik45.github.io/week1-assignments/css-challenge/) |

## Tech Stack

- **HTML5** — Semantic structure, accessible forms, ARIA landmarks
- **CSS3** — CSS custom properties, Flexbox, CSS Grid, mobile-first media queries, transitions & keyframe animations
- **JavaScript (ES6+)** — Vanilla interactivity (`localStorage` theme persistence, mobile menus, `IntersectionObserver` reveals, filtering, form validation)

## Repository Structure

```text
week1-assignments/
├── portfolio-website/
│   ├── index.html
│   ├── about.html
│   ├── projects.html
│   ├── contact.html
│   ├── README.md
│   ├── css/style.css
│   ├── js/script.js
│   └── assets/
│       ├── icons/favicon.svg
│       ├── images/profile.jpeg
│       └── resume/Astik_Resume.pdf
├── business-landing-page/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   ├── js/script.js
│   └── assets/
│       ├── icons/favicon.svg
│       └── images/
│           ├── hero-cafe.jpg
│           ├── signature-coffee.jpg
│           ├── about-roastery.jpg
│           ├── menu-flat-white.jpg
│           ├── menu-caramel-latte.jpg
│           ├── menu-pour-over.jpg
│           ├── menu-butter-croissant.jpg
│           └── menu-avocado-tartine.jpg
├── css-challenge/
│   ├── index.html
│   ├── flexbox-cards.html
│   ├── grid-dashboard.html
│   ├── animations.html
│   ├── README.md
│   ├── assets/
│   │   └── icons/favicon.svg
│   └── css/
│       ├── base.css
│       ├── flexbox.css
│       ├── grid.css
│       └── animations.css
├── screenshots/
│   ├── Portfolio Website/
│   │   ├── portfolio-home-desktop.png
│   │   ├── portfolio-home-mobile.png
│   │   ├── portfolio-projects.png
│   │   └── portfolio-contact.png
│   ├── Business Landing/
│   │   ├── landing-desktop.png
│   │   ├── landing-hero-mobile.png
│   │   ├── landing-services.png
│   │   └── landing-contact-form.png
│   └── CSS Challenge/
│       ├── flex-desktop.png
│       ├── flex-mobile.png
│       ├── grid-layout.png
│       └── animation-demo.png
├── .gitignore
└── README.md
```

## Setup & Local Preview

No dependencies or build tools are required. Clone this repository and open any project's `index.html` directly, or serve locally with Python:

```bash
# Portfolio Website
python -m http.server 8091 --directory portfolio-website

# Business Landing Page — Steam & Stone
python -m http.server 8092 --directory business-landing-page

# CSS Challenge
python -m http.server 8093 --directory css-challenge
```

## Project Screenshots (`screenshots/`)

**Portfolio Website** (`screenshots/Portfolio Website/`)
- [x] `portfolio-home-desktop.png`
- [x] `portfolio-home-mobile.png`
- [x] `portfolio-projects.png`
- [x] `portfolio-contact.png`

**Business Landing Page — Steam & Stone** (`screenshots/Business Landing/`)
- [x] `landing-desktop.png`
- [x] `landing-hero-mobile.png`
- [x] `landing-services.png`
- [x] `landing-contact-form.png`

**CSS Challenge** (`screenshots/CSS Challenge/`)
- [x] `flex-desktop.png`
- [x] `flex-mobile.png`
- [x] `grid-layout.png`
- [x] `animation-demo.png`

## Author Details

- **Name:** Astik Pawar
- **Program:** B.Tech Computer Science (Artificial Intelligence), 2023–2027
- **College:** GH Raisoni College of Engineering and Management, Pune
- **Email:** astikspawar45@gmail.com
- **Phone:** +91 9322809650
- **GitHub:** https://github.com/astik45
- **LinkedIn:** https://linkedin.com/in/astik-pawar
