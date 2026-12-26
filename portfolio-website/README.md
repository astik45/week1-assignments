<div align="center">

# Astik Pawar — Portfolio Website

**A modern, responsive multi-page developer portfolio built with semantic HTML5, CSS3, and vanilla JavaScript — no frameworks, no build step.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-astik--s--portfolio.netlify.app-FF5A1F?style=for-the-badge&logo=netlify&logoColor=white)](https://astik-s-portfolio.netlify.app)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#tech-stack)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#tech-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#tech-stack)

[**🌐 View Live Site**](https://astik-s-portfolio.netlify.app) · [**📄 Download Resume**](assets/resume/Astik_Resume.pdf) · [**💼 LinkedIn**](https://linkedin.com/in/astik-pawar)

</div>

---

## Overview

Personal developer portfolio of **Astik Pawar**, a final-year B.Tech Computer Science (AI) student and AI Full-Stack Developer based in Pune, India. The site presents his profile, technical skills, education, certifications, and engineering projects through a clean, accessible, mobile-first interface.

Built with pure **HTML5**, **CSS3**, and **vanilla JavaScript** — no UI frameworks, no CSS libraries, and no build step.

**🔗 Live site:** [astik-s-portfolio.netlify.app](https://astik-s-portfolio.netlify.app)

## Pages

| Page | File | Highlights |
| :--- | :--- | :--- |
| **Home** | [`index.html`](index.html) | Hero banner, quick stats, professional summary, technical stack, featured projects, and contact CTA |
| **About** | [`about.html`](about.html) | Profile summary, career interests, 7 skill domains, education timeline, and certifications |
| **Projects** | [`projects.html`](projects.html) | 4 engineering projects with category filters and an interactive system architecture inspector |
| **Contact** | [`contact.html`](contact.html) | Direct contact cards, social links, and a validated contact form with real email delivery |

## Features

- **Dark / Light Theme** — one-click toggle persisted in `localStorage`, with system preference detection on first visit
- **Fully Responsive** — mobile-first layouts built with Flexbox and CSS Grid across desktop, tablet, and mobile
- **Smooth Scroll Reveals** — subtle `IntersectionObserver` animations with `prefers-reduced-motion` support
- **Project Filtering** — filter projects by category (`All`, `AI & RAG Systems`, `Full-Stack Apps`, `Computer Vision`)
- **Interactive Architecture Inspector** — expand project cards and hover, tap, or focus pipeline nodes to inspect each stage
- **Downloadable Resume** — one-click PDF download from the hero and navigation
- **Working Contact Form** — HTML5 + JavaScript validation, delivered by email via [FormSubmit.co](https://formsubmit.co) (AJAX, no backend) with a pre-filled `mailto:` fallback
- **Accessible** — skip-to-content link, semantic landmarks, ARIA attributes, visible `:focus-visible` states, descriptive `alt` text, and a keyboard-friendly mobile drawer
- **SEO Ready** — descriptive meta tags, custom SVG favicon, and clean semantic markup

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Markup** | Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), ARIA, accessible forms |
| **Styling** | CSS3 custom properties (theming), Flexbox, CSS Grid, mobile-first media queries, transitions & keyframes |
| **Interactivity** | Vanilla JavaScript (ES6+) — `localStorage`, `IntersectionObserver`, `fetch`, DOM filtering |
| **Typography** | Google Fonts — Space Grotesk, Playfair Display, Inter, JetBrains Mono |
| **Form Delivery** | [FormSubmit.co](https://formsubmit.co) AJAX endpoint + native form fallback |
| **Deployment** | [Netlify](https://astik-s-portfolio.netlify.app) |

## Project Structure

```text
portfolio-website/
├── index.html
├── about.html
├── projects.html
├── contact.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── icons/
    │   └── favicon.svg
    ├── images/
    │   └── profile.jpeg
    └── resume/
        └── Astik_Resume.pdf
```

Screenshots are stored in the shared [`screenshots/Portfolio Website/`](../screenshots/Portfolio%20Website/) folder of this repository.

## Getting Started

No dependencies or build tools required.

```bash
# 1. Clone the repository
git clone https://github.com/astik45/week1-assignments.git
cd week1-assignments/portfolio-website

# 2. Open index.html directly, or serve locally
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

> **Contact form note:** the first live submission triggers a one-time activation email from FormSubmit.co to `astikspawar45@gmail.com`. Click the activation link once and all future messages arrive in the inbox.

## Deployment

The site is live on **Netlify** at **https://astik-s-portfolio.netlify.app** (a static deployment of this folder — no build command, publish directory `/`).

## Screenshots

| Screenshot | View | What it shows |
| :--- | :--- | :--- |
| [`portfolio-home-desktop.png`](../screenshots/Portfolio%20Website/portfolio-home-desktop.png) | Home — desktop full page (1440 px, dark theme) | Hero banner, stats, profile summary, technical stack, featured projects, CTA banner, and footer |
| [`portfolio-home-mobile.png`](../screenshots/Portfolio%20Website/portfolio-home-mobile.png) | Home — mobile full page (390 px @2x, dark theme) | Responsive stacked layout of the full homepage with mobile navigation |
| [`portfolio-projects.png`](../screenshots/Portfolio%20Website/portfolio-projects.png) | Projects — desktop (1440 px) | Category filters, expandable project cards, and interactive system architecture inspector |
| [`portfolio-contact.png`](../screenshots/Portfolio%20Website/portfolio-contact.png) | Contact — desktop (1440 px) | Direct contact cards, social links, and validated contact form |

## Connect

**Astik Pawar** — AI Full-Stack Developer · Final-Year B.Tech CS (AI), GH Raisoni College of Engineering and Management, Pune

[![Email](https://img.shields.io/badge/Email-astikspawar45%40gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:astikspawar45@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-astik--pawar-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/astik-pawar)
[![GitHub](https://img.shields.io/badge/GitHub-astik45-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/astik45)
[![Portfolio](https://img.shields.io/badge/Portfolio-astik--s--portfolio.netlify.app-FF5A1F?style=flat-square&logo=netlify&logoColor=white)](https://astik-s-portfolio.netlify.app)

---

<div align="center">

Designed & built by **Astik Pawar**

</div>
