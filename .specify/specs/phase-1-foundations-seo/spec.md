# Feature Specification: Phase 1 — Foundations, SEO & Asset Optimization

**Feature Branch**: `001-foundations-seo-assets`  
**Created**: 2026-10-07  
**Status**: Ready for Planning  
**Input**: ROADMAP.md Phase 1 (Foundations, SEO Metadata, and Asset & Bundle Architecture)

---

## 1. Executive Summary & Architecture Context
Phase 1 establishes the rock-solid foundations for Hamza Hakim's developer portfolio:
1. **Search Engine & Social Discovery**: Comprehensive SEO, OpenGraph, Twitter Cards, and canonical tags in `index.html`.
2. **Vite 6 Code Splitting & Chunking**: Implementing official Vite 6 `build.rollupOptions.output.manualChunks` (verified via Context7) to isolate heavy 3D vendors (`three`, `@react-three`) and animation vendors (`gsap`, `lenis`, `framer-motion`) into separate cached chunks, preventing single bundle bloat.
3. **Semantic Hierarchy**: Enforcing accessible semantic container hierarchy (`<header>`, `<main>`, `<section id="...">`, `<footer>`) adhering to WCAG 2.1 AA standards.

---

## 2. Technical Reference & Standard Patterns (Context7 Verified)

### Official Vite 6 Manual Chunks Strategy
Source: `https://v6.vite.dev/guide/build` (Queried via Context7 MCP `/websites/v6_vite_dev`)

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('three') || id.includes('@react-three')) {
              return 'three-vendor';
            }
            if (id.includes('gsap') || id.includes('lenis') || id.includes('framer-motion')) {
              return 'motion-vendor';
            }
            return 'vendor';
          }
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
});
```

---

## 3. User Scenarios & Testing *(mandatory)*

### User Story 1 - Recruiter / Social Share Previews (Priority: P1)
As a technical recruiter or client sharing the portfolio link on LinkedIn, Twitter, or Slack, I want to see an eye-catching card preview with accurate titles, descriptions, and branding so that click-through rate is maximized.

- **Why this priority**: First impressions happen before the visitor even opens the page.
- **Independent Test**: Testable via OpenGraph inspection tools (e.g., opengraph.xyz) against `index.html` meta headers.

**Acceptance Scenarios**:
1. **Given** a user shares `https://hamzahakim.dev` on social media, **When** the crawler requests the link, **Then** OpenGraph `og:title`, `og:description`, `og:image`, and `twitter:card` metadata are returned with 200 OK.
2. **Given** a mobile browser loads the website, **When** viewport and theme-color are parsed, **Then** the browser UI matches the deep navy `#05060f` aesthetic seamlessly.

---

### User Story 2 - Instant Initial Page Paint & Optimized Bundle (Priority: P1)
As a visitor on a mobile or low-bandwidth connection, I want the initial HTML and CSS to render immediately without being blocked by large 3D/animation libraries so that First Contentful Paint is under 1.2s.

- **Why this priority**: Core Web Vitals score directly affects bounce rates and user perception.
- **Independent Test**: Verified via `npm run build` and checking chunk sizes for `three-vendor.js` and `motion-vendor.js`.

**Acceptance Scenarios**:
1. **Given** a production build execution, **When** `npm run build` runs, **Then** dependencies are split into `three-vendor`, `motion-vendor`, and `vendor` chunks without single monolithic bundle warnings.
2. **Given** initial page load, **When** static assets are requested, **Then** cached chunks are served independently.

---

### User Story 3 - Accessible Semantic Landmarks (Priority: P2)
As a user navigating with screen readers or keyboard navigation, I want distinct semantic landmarks (`<main>`, `<section>`, `<nav>`, `<footer>`) so that I can jump directly to specific sections.

- **Why this priority**: Accessibility compliance (WCAG 2.1 AA) and search engine crawler indexing.
- **Independent Test**: Verified using automated DOM accessibility tree audit.

**Acceptance Scenarios**:
1. **Given** a user presses Tab or uses screen reader rotor, **When** landmark navigation is opened, **Then** distinct sections (`#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#contact`) are identifiable.

---

## 4. Functional Requirements

- **FR-001**: `index.html` MUST contain complete SEO metadata: Title, Meta Description, Keywords, Canonical URL, Open Graph (`og:*`), and Twitter Card tags.
- **FR-002**: `vite.config.js` MUST implement `build.rollupOptions.output.manualChunks` isolating `@react-three` and `three` from core application code.
- **FR-003**: `vite.config.js` MUST isolate animation engines (`gsap`, `lenis`, `framer-motion`) into a dedicated `motion-vendor` chunk.
- **FR-004**: All section root wrappers MUST use semantic HTML5 elements with unique IDs matching navbar anchor targets.
- **FR-005**: All icon-only interactive buttons MUST have explicit `aria-label` attributes.
- **FR-006**: Image assets MUST include descriptive `alt` tags and `loading="lazy"` where appropriate.

---

## 5. Success Criteria & Measurable Outcomes

- **SC-001**: `npm run build` completes in under 15 seconds with zero build warnings or unresolved imports.
- **SC-002**: No single JavaScript bundle exceeds 500 kB (excluding the isolated `three-vendor` chunk).
- **SC-003**: Lighthouse Accessibility score ≥ 95.
- **SC-004**: Lighthouse SEO score ≥ 95.

---

## 6. Assumptions & Constraints
- React 18.3.1 and Vite 6.0.11 are the fixed runtime targets.
- Preloader ensures initial 3D assets load before user interaction begins.
- Three.js components run with `dpr={[1, 1.5]}` for low-power mobile efficiency.
