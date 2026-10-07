# Code & Design Conventions

## Architecture & Data
- Centralized data in `constants.js`: Never hardcode portfolio content, social links, or project descriptions directly in JSX components; define them in `constants.js` and import.
- Section-based modularity: Each major section lives in its own folder under `src/components/` (e.g. `Navbar/`, `About/`, `Contact/`).

## Styling & Theme
- Dark aesthetic with dynamic blur accents via `BlurBlob.jsx`.
- Use Tailwind CSS utility classes; avoid inline styles where Tailwind classes exist.
- Standard responsive breakpoints (`sm:`, `md:`, `lg:`, `xl:`).

## User Preferences & Commenting
- Maintain explanatory bilingual/English comments for complex logic and flows as requested by user.
