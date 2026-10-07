# Project Roadmap: Portfolio Polish & Upgrade

```mermaid
gantt
    title Portfolio Upgrade Roadmap
    dateFormat  YYYY-MM-DD
    section Phase 1: Foundations & Assets
    SEO, Meta Tags & Asset Compression    :p1, 2026-10-07, 1d
    section Phase 2: Nav & Hero
    Navbar Spy & Hero Section Redesign    :p2, after p1, 1d
    section Phase 3: Projects & Skills
    Interactive Filtering & Cards Polish  :p3, after p2, 1d
    section Phase 4: Timeline & Contact
    Timeline, Contact UX & Verification   :p4, after p3, 1d
```

## Milestone Summary
- **Goal**: Elevate the portfolio from a standard template into a high-converting, performance-optimized, polished showcase.
- **Mode**: Balanced / Quality Profile
- **Active Phase**: Phase 1

---

### Phase 1: Foundations, SEO & Asset Optimization
- **Goal**: Establish rock-solid SEO metadata, semantic document structure, and lightweight image assets.
- **Tasks**:
  - `T1.1`: Update `index.html` with title, meta tags, OpenGraph card, favicon, and theme color.
  - `T1.2`: Audit and compress heavyweight PNG assets (>1MB) to optimize bundle size and load speed.
  - `T1.3`: Ensure semantic HTML5 wrapper hierarchy (`<main>`, `<section id="...">`, `<footer>`) in `App.jsx`.
- **Deliverables**: Fast initial load, proper social link previews, structured layout.
- **Verification**: `npm run build` generates optimized bundle without asset warnings.

---

### Phase 2: Navigation & Hero Experience
- **Goal**: Create an engaging, sleek first impression with smooth navigation and high-impact hero.
- **Tasks**:
  - `T2.1`: Modernize `Navbar` with backdrop blur, active section highlighting, and responsive mobile menu.
  - `T2.2`: Polish `About` / Hero section typography, typing effect parameters, and responsive button CTAs.
  - `T2.3`: Fine-tune `BlurBlob.jsx` and background animations for 60fps performance on all devices.
- **Deliverables**: Fluid header navigation, responsive mobile drawer, impactful above-the-fold hero.
- **Verification**: Smooth scrolling and mobile menu toggle verified across viewports.

---

### Phase 3: Projects Gallery & Skills Showcase
- **Goal**: Showcase technical competence through interactive project exploration and clean skill grids.
- **Tasks**:
  - `T3.1`: Add interactive category filtering (All / Fullstack / Frontend / JavaScript) to `Work` section.
  - `T3.2`: Polish project cards with subtle tilt depth, live preview buttons, repository links, and tech badges.
  - `T3.3`: Reorganize `Skills` section into structured categories with consistent badge aesthetics.
- **Deliverables**: Engaging, searchable project showcase with direct demo/code links.
- **Verification**: Category filter updates project grid seamlessly without layout shifts.

---

### Phase 4: Timeline, Contact Form & Final Polish
- **Goal**: Complete professional story with smooth timelines, reliable contact form, and zero-defect audit.
- **Tasks**:
  - `T4.1`: Upgrade `Experience` and `Education` timeline UI for clean chronological readability.
  - `T4.2`: Enhance `Contact` form with input validation, submitting loader, feedback toasts, and reset logic.
  - `T4.3`: Run full quality pass: `npm run lint` and `npm run build` verification.
- **Deliverables**: Polished timeline entries, functional email contact workflow, production ready artifact.
- **Verification**: Zero lint errors, 100% build pass.
