# Phase 2 Plan: Navigation & Hero Experience

**Phase**: 02  
**Milestone**: Portfolio Polish & Upgrade v1.0.0  
**Status**: Ready for Execution  
**Target Files**:
- `src/sections/Navbar.jsx`
- `src/sections/Hero.jsx`
- `src/three/HeroCenterpiece.jsx`
- `src/components/MagneticButton.jsx`

---

## 1. Goal
Elevate the above-the-fold experience into an immersive, interactive visual centerpiece with buttery smooth navigation, reactive 3D geometry, and weighted micro-interactions.

---

## 2. Execution Tasks

### Task 2.1: Navigation Refinements & Desktop "Let's Talk" CTA
- Add interactive "Contact" quick-pill button in desktop Navbar right section (`#contact` jump).
- Add `Escape` key listener to dismiss mobile navigation drawer automatically.
- Ensure backdrop-blur retains high contrast over bright 3D fragments.

### Task 2.2: Hero Dynamic Spotlight & Typographic Polish
- Add cursor spotlight layer (`radial-gradient`) in Hero background that tracks mouse position with dampened spring physics.
- Refine clamp typography (`clamp(2.5rem, 7vw, 5.5rem)`) for "Hamza Hakim" ensuring zero line-break issues on mobile.
- Enhance MERN developer role rotation with subtle cyan/violet gradient transition.

### Task 2.3: 3D Torus Knot & Starfield Optimization
- Tune `HeroCenterpiece.jsx` lerp damping factor to `0.06` for natural inertia.
- Fine-tune orbital cyan accent ring rotation speed.
- Verify canvas pauses rendering or reduces DPR on low-end hardware.

### Task 2.4: Verification & Quality Check
- Verify keyboard accessibility (`Tab`, `Escape`).
- Run `npm run lint` and verify 0 errors.
- Run `npm run build` and ensure clean split bundle generation.

---

## 3. Verification Criteria
1. **Navbar**: Disappears on scroll down, appears on scroll up; active tab indicator slides smoothly between sections.
2. **Hero 3D**: Reacts smoothly to mouse pointer movements in desktop viewports.
3. **Responsive**: Fully tested at 360px, 768px, and 1280px screen widths.
4. **Build Gate**: `npm run build` passes with zero errors.
