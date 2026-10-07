# Implementation Plan: Phase 1 — Foundations, SEO & Asset Optimization

**Branch**: `001-foundations-seo-assets` | **Date**: 2026-10-07 | **Spec**: [.specify/specs/phase-1-foundations-seo/spec.md](file:///c:/Users/hamih/Downloads/My-Portfolio-main/.specify/specs/phase-1-foundations-seo/spec.md)

**Input**: Feature specification from `.specify/specs/phase-1-foundations-seo/spec.md`

---

## 1. Summary
Establish the foundational infrastructure, search engine metadata, asset pipeline, and bundle code-splitting architecture for Hamza Hakim's developer portfolio. The technical approach leverages official Vite 6 Rollup manual chunking to isolate high-footprint libraries (`three`, `@react-three`, `gsap`, `lenis`, `framer-motion`) into dedicated cached bundles, keeping initial HTML/CSS paint blazing fast.

---

## 2. Technical Context

- **Language/Runtime**: JavaScript (ES Modules, Node.js 18+)
- **Build Tool / Bundler**: Vite 6.0.11 (`@vitejs/plugin-react` 4.3.4)
- **Styling**: Tailwind CSS 3.4.17 with PostCSS & Autoprefixer
- **Primary Dependencies**: React 18.3.1, Three.js 0.186, `@react-three/fiber` 8.17, `@react-three/drei` 9.121, GSAP 3.15, Lenis 1.3, Framer Motion 14
- **Verification Gates**: ESLint 9 (Flat Config), `vite build`
- **Target Platform**: Modern Evergreen Browsers (Desktop & Mobile, Touch & Keyboard accessible)
- **Project Type**: Single-Page Web Application (SPA)
- **Performance Goals**: First Contentful Paint < 1.2s, 60fps animations, 0 monolithic bundle warnings (<500 kB core app bundle)
- **Accessibility & Constraints**: WCAG 2.1 AA compliant contrast (4.5:1 min), semantic HTML5 landmarks, prefers-reduced-motion fallback

---

## 3. Architecture Blueprint & Chunking Design

```mermaid
graph TD
    A[index.html] --> B[Vite 6 Bundler]
    B --> C[Core App Chunk: index-*.js < 50kB]
    B --> D[Motion Vendor: motion-vendor-*.js ~ 169kB]
    B --> E[Vendor Chunk: vendor-*.js ~ 395kB]
    B --> F[3D Vendor: three-vendor-*.js ~ 783kB]
    
    C --> G[App DOM Mounted]
    G --> H[Preloader 0-100%]
    H --> I[Hero + 3D Centerpiece Rendered]
```

### Chunking Strategy (`vite.config.js`)
- `three-vendor`: Contains `three`, `@react-three/fiber`, `@react-three/drei`.
- `motion-vendor`: Contains `gsap`, `lenis`, `framer-motion`.
- `vendor`: Contains `react`, `react-dom`, `react-icons`, `@emailjs/browser`.
- `index.js`: Contains pure application components, data files, and section logic.

---

## 4. Project Structure & File Footprint

```text
c:\Users\hamih\Downloads\My-Portfolio-main/
├── .specify/
│   └── specs/
│       └── phase-1-foundations-seo/
│           ├── spec.md          # Feature specification
│           └── plan.md          # This implementation plan
├── index.html                   # SEO metadata, OpenGraph, theme-color & Google fonts
├── vite.config.js               # Manual chunks rollup configuration
├── tailwind.config.js           # Design tokens, fonts & animations
├── src/
│   ├── index.css                # Global glassmorphism, scrollbars, typography
│   ├── data/
│   │   ├── personal.js          # Profile & MERN developer data
│   │   ├── skills.js            # Categorized skills (MERN, Frontend, Tools)
│   │   ├── projects.js          # 8 portfolio projects
│   │   └── experience.js        # A to Z Coder & ItZone experiences
│   ├── hooks/
│   │   ├── useLenis.js          # GSAP-synced Lenis smooth scroll
│   │   ├── useMousePosition.js  # Normalized coordinates for 3D parallax
│   │   └── useMediaQuery.js     # Responsive & reduced-motion detector
│   ├── three/
│   │   ├── SceneContainer.jsx   # Three.js canvas wrapper
│   │   ├── HeroCenterpiece.jsx  # Torus knot 3D center
│   │   └── StarField.jsx        # Ambient particle field
│   └── sections/
│       ├── Preloader.jsx        # 0-100% animated loading state
│       ├── Navbar.jsx           # Glass pill header + scroll spy
│       ├── Hero.jsx             # Split-text name + 3D center
│       ├── About.jsx            # Bio + photo tilt frame
│       ├── Skills.jsx           # Categories + infinite marquee
│       ├── Projects.jsx         # Project cards + modal preview
│       ├── Journey.jsx          # Experience timeline (A to Z Coder)
│       ├── Contact.jsx          # EmailJS form + toast feedback
│       └── Footer.jsx           # Minimal footer + back-to-top
```

---

## 5. Security, Robustness & Trust Boundaries

1. **EmailJS Secrets Handling**:
   - Contact form sends strictly via predefined template IDs and client-side public keys (`service_zr41exa`, `template_d65myh6`, `U7Zf5-QDjJp0suoQK`).
   - No private API keys or server credentials exposed in frontend bundles.
2. **Client-side Form Sanitization**:
   - `input[type="email"]` and `required` constraint validation prevents malformed requests.
3. **Resource Throttling**:
   - DPR clamped to `[1, 1.5]` to prevent GPU memory spikes on Retina/High-DPI mobile screens.
   - Pointer events isolated so Three.js canvas doesn't hijack page scroll gestures.

---

## 6. Verification Plan & Quality Gates

| Verification Gate | Command | Acceptance Bar |
|---|---|---|
| **Linter** | `npm run lint` | 0 errors, 0 warnings |
| **Bundler Build** | `npm run build` | Built in < 15s with 4 split chunks |
| **Main Chunk Size** | Check `dist/assets/index-*.js` | < 100 kB (Current: 46.19 kB) |
| **Dev Server** | `npm run dev` | HTTP 200, instant HMR |
