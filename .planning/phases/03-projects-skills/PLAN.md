# Phase 3 Plan: Projects Gallery & Skills Showcase

**Phase**: 03  
**Milestone**: Portfolio Polish & Upgrade v1.0.0  
**Status**: Ready for Execution  
**Target Files**:
- `src/sections/Projects.jsx`
- `src/sections/Skills.jsx`
- `src/data/projects.js`
- `src/data/skills.js`

---

## 1. Goal
Maximize technical engagement by giving recruiters and engineering managers an interactive, searchable project catalog and a comprehensive breakdown of MERN & Frontend capabilities.

---

## 2. Tasks

### Task 3.1: Interactive Project Filtering & Instant Search
- Add live text search input to `Projects.jsx` allowing filtering by project title or technology tag (e.g. "API", "Redux", "React").
- Apply Framer Motion `layout` animation to project grid cards so filtering animates smoothly without jumping.
- Display an empty-state message if search query matches 0 projects ("No projects match your query").

### Task 3.2: Card Micro-Interactions & Hover Polish
- Enhance card hover with inner glow and gradient border highlight (`hover:border-[#7c3aed]/50`).
- Add active project counter tag (e.g., "Showing 8 Projects").
- Ensure Live Demo and GitHub buttons have comfortable ≥44px touch targets.

### Task 3.3: Skills Section Mastery & Marquee Controls
- Add pause-on-hover capability to the infinite logo marquee (`hover:[animation-play-state:paused]`).
- Fine-tune skills cards with category descriptions and subtle level pills.

### Task 3.4: Verification & Quality Gate
- Run `npm run lint` and verify 0 errors.
- Run `npm run build` and ensure bundle output remains optimized.
- Test filtering and modal interaction in desktop and mobile viewports.
