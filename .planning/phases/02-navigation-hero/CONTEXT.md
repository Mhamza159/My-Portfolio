# Context: Phase 2 — Navigation & Hero Experience

## Phase Objective
Create an award-winning (Awwwards/FWA caliber) first impression above the fold:
1. **Floating Glass Pill Navbar**: Effortless navigation, smart scroll-direction visibility, responsive mobile overlay drawer, active section highlighting.
2. **Hero Centerpiece & Interaction**: 3D metallic/glass Torus Knot centerpiece with smooth mouse parallax, dynamic MERN developer role rotation, and weighted magnetic CTA buttons.
3. **Performance & Micro-Interactions**: Ambient aurora lighting, film grain texture, and zero layout shift on mobile viewports.

## Core Decisions & Invariants
- **Design Aesthetic**: Dark-tech cinematic theme compliant with [DESIGN.md](file:///c:/Users/hamih/Downloads/My-Portfolio-main/DESIGN.md) (`#05060f` void, `#7c3aed` electric violet, `#06b6d4` cyan).
- **Navigation Invariant**: Menu links smoothly scroll to semantic IDs (`#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#contact`).
- **Mobile Touch**: Custom cursor hidden on touch; touch targets minimum 44×44px.
