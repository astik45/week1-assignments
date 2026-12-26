# Astik Pawar — Professional Portfolio Website

Responsive multi-page personal developer portfolio built for **WeIntern Pvt Ltd — Web Development Internship (Week 1)** using semantic HTML5, modern CSS3, and vanilla JavaScript.

## Objective

Present Astik Pawar's profile, technical skills, education, certifications, and engineering projects through a clean, accessible, mobile-first portfolio website with no external UI frameworks or build step required.

## Tech Stack

- **HTML5:** Semantic structure (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), accessible forms, ARIA attributes
- **CSS3:** CSS Custom Properties (dark & light themes), Flexbox, CSS Grid, mobile-first responsive media queries, subtle transitions & keyframe animations
- **JavaScript (Vanilla):** Theme switcher with `localStorage`, mobile drawer menu, `IntersectionObserver` scroll reveals, project category filtering, expandable architecture node inspector, and contact form validation + delivery via the FormSubmit.co AJAX endpoint (`fetch`)
- **Typography:** Google Fonts (`Space Grotesk`, `Playfair Display`, `Inter`, `JetBrains Mono`)

## Features Implemented

- **4 Complete Pages:** Home (`index.html`), About (`about.html`), Projects (`projects.html`), and Contact (`contact.html`)
- **Resume-Aligned Content:** Updated directly from `Astik_Resume.pdf` (contact info, professional summary, 7 skill domains, education timeline, certifications including Ideathon Competition 2026, and projects)
- **Projects Showcase:** `ResumeRank`, `QRCloud`, `Smart Face Attendance System`, and `IntervueAI` with interactive system architecture node inspection and category filtering (`All`, `AI & RAG Systems`, `Full-Stack Apps`, `Computer Vision`)
- **Dark / Light Mode Toggle:** Persisted in `localStorage` and respects system preference
- **Downloadable Resume:** Linked directly to `assets/resume/Astik_Resume.pdf`
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile screens (`< 768px`)
- **Accessibility:** Skip-to-content link, visible `:focus-visible` outlines, descriptive `alt` text, keyboard-accessible drawer & accordions, and `prefers-reduced-motion` support
- **Contact Form:** HTML5 + JavaScript validation with real email delivery through [FormSubmit.co](https://formsubmit.co) (AJAX `fetch`, no backend required) and a pre-filled `mailto:` fallback if the request fails. **One-time setup:** the very first live submission sends an activation email to `astikspawar45@gmail.com` — click the activation link once and all future messages arrive in the inbox.

## Folder Structure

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

## Setup & Run Locally

No build tools or package installation required.

1. Clone or download the repository.
2. Navigate to `week1-assignments/portfolio-website/`.
3. Open `index.html` directly in any modern browser, or serve locally with VS Code Live Server / Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Live Deployment

- **Live URL:** _Add GitHub Pages / Netlify / Vercel link after deployment_

## Screenshots

All required screenshots are captured and stored in `week1-assignments/screenshots/Portfolio Website/`:

| Screenshot | View | What it shows |
| :--- | :--- | :--- |
| [`portfolio-home-desktop.png`](../screenshots/Portfolio%20Website/portfolio-home-desktop.png) | Home — desktop full page (1440 px, dark theme) | Hero banner, stats, profile summary, technical stack, featured projects, CTA banner, and footer |
| [`portfolio-home-mobile.png`](../screenshots/Portfolio%20Website/portfolio-home-mobile.png) | Home — mobile full page (390 px @2x, dark theme) | Responsive stacked layout of the full homepage with mobile navigation |
| [`portfolio-projects.png`](../screenshots/Portfolio%20Website/portfolio-projects.png) | Projects — desktop (1440 px) | Category filters, expandable project cards, and interactive system architecture inspector |
| [`portfolio-contact.png`](../screenshots/Portfolio%20Website/portfolio-contact.png) | Contact — desktop (1440 px) | Direct contact cards, social links, and validated contact form |

## Author Details

- **Name:** Astik Pawar
- **Role:** AI Full-Stack Developer | Final-Year B.Tech CS (AI), GH Raisoni College of Engineering and Management, Pune
- **Email:** astikspawar45@gmail.com
- **Phone:** +91 9322809650
- **GitHub:** https://github.com/astik45
- **LinkedIn:** https://linkedin.com/in/astik-pawar
