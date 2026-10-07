# DESIGN.md — Awwwards-Tier Creative Portfolio Design System

> Spec compliant with `awesome-design-md` (Linear/Raycast dark-tech inspiration) and `ui-ux-pro-max` intelligence.

---

## 1. Color Palette & Surface Tokens

| Token | Hex / HSL | Usage |
|---|---|---|
| `--bg-void` | `#05060f` | Global base background |
| `--bg-surface` | `#0b0d1a` | Secondary background, section layers |
| `--bg-card` | `rgba(13, 16, 35, 0.65)` | Glassmorphism card fill with `backdrop-blur-xl` |
| `--border-glass` | `rgba(255, 255, 255, 0.08)` | Default glass border (1px) |
| `--border-glass-hover` | `rgba(124, 58, 237, 0.40)` | Interactive card border highlight |
| `--primary-violet` | `#7c3aed` | Electric violet primary glow & button gradient stop |
| `--primary-cyan` | `#06b6d4` | Vibrant cyan gradient stop |
| `--accent-coral` | `#f97316` | Warm amber highlight for badges, active dots & accents |
| `--text-primary` | `#e6e8f0` | Headings, high-contrast readable content (WCAG AAA) |
| `--text-secondary` | `#8b92a8` | Descriptions, metadata, secondary labels (WCAG AA) |
| `--text-muted` | `#525870` | Inactive pills, subtle captions |

---

## 2. Typography Scale (`ui-ux-pro-max` pairing)
- **Headings**: `Space Grotesk`, sans-serif (font-weight: 600, 700; letter-spacing: -0.03em)
- **Body & Code**: `Inter`, sans-serif (font-weight: 400, 500; line-height: 1.65)
- **Display Scale**:
  - `Hero Title`: `clamp(2.75rem, 7vw, 5.5rem)`
  - `Section Heading`: `clamp(2rem, 4.5vw, 3.25rem)`
  - `Card Title`: `clamp(1.25rem, 2vw, 1.65rem)`
  - `Body Text`: `clamp(0.95rem, 1.1vw, 1.05rem)`

---

## 3. Elevation, Glass & Glow Invariants
- **Card Glass**:
  ```css
  background: rgba(13, 16, 35, 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5), inset 0 1px 0 0 rgba(255, 255, 255, 0.1);
  ```
- **Radial Glow**:
  `radial-gradient(circle at 50% 0%, rgba(124, 58, 237, 0.18), transparent 70%)`
- **Subtle Film Grain**:
  High-performance SVG noise overlay (`pointer-events-none opacity-20 fixed inset-0 z-50`).

---

## 4. Interaction & Motion Rules
- **Scroll Engine**: Lenis smooth scrolling synchronized with `gsap.ticker` and `ScrollTrigger.update()`.
- **Micro-Interactions**: 200–300ms `cubic-bezier(0.16, 1, 0.3, 1)` easing.
- **Hardware Acceleration**: Only animate `transform`, `opacity`, and `filter`.
- **Accessibility & Reduced Motion**:
  `@media (prefers-reduced-motion: reduce)` disables continuous 3D rotation, Lenis smooth lag, and complex parallax.
- **Touch Devices**:
  Custom cursor hidden on `@media (pointer: coarse)` and touch viewports. Touch targets strictly ≥ 44×44px.
