# Tasks: Phase 1 — Foundations, SEO & Asset Optimization

**Input**: Design documents from `.specify/specs/phase-1-foundations-seo/`  
**Prerequisites**: [spec.md](file:///c:/Users/hamih/Downloads/My-Portfolio-main/.specify/specs/phase-1-foundations-seo/spec.md), [plan.md](file:///c:/Users/hamih/Downloads/My-Portfolio-main/.specify/specs/phase-1-foundations-seo/plan.md)  
**Branch**: `001-foundations-seo-assets`

---

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (independent file touch)
- **[Story]**: User Story from spec.md (US1: SEO & Share, US2: Bundle Chunking, US3: Semantic Landmarks)

---

## Phase 1: Setup & Shared Infrastructure

**Purpose**: Core configuration and workspace integrity

- [x] T001 Flatten project structure from `My-Portfolio-main/` to workspace root
- [x] T002 Configure `.gitignore` to prevent tracking binary archives (`*.zip`)
- [x] T003 [P] Configure `eslint.config.js` to allow Three.js/Fiber JSX properties and modern React 18 rules
- [x] T004 [P] Establish `DESIGN.md` specification with tokens from `awesome-design-md` and `ui-ux-pro-max`

---

## Phase 2: User Story 1 - Recruiter & Social Share Previews (Priority: P1) 🎯 MVP

**Goal**: Deliver rich search engine indexing, social card unfurls (LinkedIn/Twitter), and browser theme styling.

- [x] T005 [P] [US1] Inject comprehensive SEO title and meta description in `index.html`
- [x] T006 [P] [US1] Add OpenGraph (`og:title`, `og:description`, `og:type`) and Twitter Card tags in `index.html`
- [x] T007 [P] [US1] Configure mobile viewport metadata, theme-color (`#05060f`), and Google Fonts (`Space Grotesk`, `Inter`) in `index.html`
- [x] T008 [US1] Verify social sharing tags formatting with local HTML inspection

**Checkpoint**: User Story 1 is verified and fully functional.

---

## Phase 3: User Story 2 - Instant Initial Page Paint & Optimized Bundle (Priority: P1) 🎯 MVP

**Goal**: Keep initial application bundle under 50 kB by splitting heavy 3D and animation dependencies using official Vite 6 Rollup options.

- [x] T009 [US2] Query official Vite 6 documentation via Context7 MCP (`/websites/v6_vite_dev`) for `build.rollupOptions.output.manualChunks`
- [x] T010 [US2] Implement isolated `three-vendor` chunk for `three`, `@react-three/fiber`, and `@react-three/drei` in `vite.config.js`
- [x] T011 [US2] Implement isolated `motion-vendor` chunk for `gsap`, `lenis`, and `framer-motion` in `vite.config.js`
- [x] T012 [US2] Implement shared `vendor` chunk for `react`, `react-dom`, and UI utilities in `vite.config.js`
- [x] T013 [US2] Run `npm run build` to verify clean chunk separation (`index-*.js` < 50 kB, zero monolithic warnings)

**Checkpoint**: User Story 2 verified — production build passes in ~11s with 4 split chunks.

---

## Phase 4: User Story 3 - Accessible Semantic Landmarks & UI Hierarchy (Priority: P2)

**Goal**: Structure the page layout with accessible HTML5 semantic tags and smooth navigation.

- [x] T014 [P] [US3] Wrap application sections in semantic hierarchy (`<header>`, `<main>`, `<footer>`) in `src/App.jsx`
- [x] T015 [P] [US3] Ensure all section roots have corresponding unique IDs (`#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#contact`)
- [x] T016 [P] [US3] Ensure all icon-only interactive buttons have descriptive `aria-label` tags (`Navbar.jsx`, `Contact.jsx`, `Projects.jsx`)
- [x] T017 [US3] Add `@media (prefers-reduced-motion: reduce)` fallbacks in `src/index.css` and `src/hooks/useLenis.js`

**Checkpoint**: User Story 3 verified — accessible DOM structure and zero linter warnings.

---

## Phase 5: Verification & Quality Gates

**Purpose**: Validate all code quality and performance metrics

- [x] T018 Run `npm run lint` and verify 0 errors
- [x] T019 Run `npm run build` and verify 0 errors with chunk distribution
- [x] T020 Audit MERN & A to Z Coder data in `src/data/skills.js` and `src/data/experience.js`
