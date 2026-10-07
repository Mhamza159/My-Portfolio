# Project: Hamza's Modern Developer Portfolio

## Project Purpose & Vision
A modern, high-performance, visually compelling developer portfolio designed to showcase skills, real-world projects, work experience, and educational background. The goal is to maximize recruiter & client conversion through smooth micro-animations, fast load times, accessible semantic layout, and seamless communication channels (interactive contact form).

## Core Architecture & Stack
- **Framework**: React 18 (SPA)
- **Tooling & Bundler**: Vite 6
- **Styling**: Tailwind CSS 3, PostCSS, Autoprefixer
- **UI & Effects**: `react-parallax-tilt`, `react-typing-effect`, `react-icons`, `react-toastify`
- **Contact Service**: `@emailjs/browser`
- **Quality**: ESLint 9 (Flat Config)

## Target Audience
- Technical Recruiters & Engineering Hiring Managers
- Freelance Clients & Collaborators
- Fellow Developers & Tech Community

## Key Invariants & Principles
- **Performance First**: Zero unnecessary bundle bloat, fast initial paint, optimized assets.
- **Centralized Data**: All profile details, projects, skills, and links reside in `src/constants.js`.
- **Responsive & Accessible**: Seamless experience from mobile (360px) to ultra-wide desktop. Semantic HTML5 tags and WCAG compliant contrast.
- **Ponytail Optimization Active**: Cleanest, minimal diffs; use native CSS/browser APIs before external npm dependencies.
