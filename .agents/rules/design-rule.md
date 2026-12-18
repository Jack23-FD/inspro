---
description: Project UI Design Rule — Black Ops One typography, warm tactile color system from reference image, and skeuomorphic UI guidelines.
trigger: always_on
---

# Design Rule

All UI components, pages, and styles in this project must follow these design rules.

---

## 1. Typography

Load and use the **Black Ops One** Google Font:

```css
@import url('https://fonts.googleapis.com/css2?family=Black+Ops+One&display=swap');
```

- **Font Family**: `'Black Ops One', system-ui, sans-serif`
- Expose it via CSS custom property `--font-display: 'Black Ops One', system-ui, sans-serif;` (and `--font-sans` where applicable) in `src/app/globals.css`.
- Use `'Black Ops One'` for headings, titles, brand marks, KPI figures, and primary UI labels. Keep body/table text legible with clean line-height and letter-spacing.

---

## 2. Color System (Derived from Reference Image)

Maintain a warm, tactile, light-first palette with high-contrast dark espresso hardware accents:

| Token | Role | Value |
| :--- | :--- | :--- |
| `--bg-canvas` | Outer ambient background | `#D8D1C7` |
| `--bg-primary` | Main dashboard / primary surface | `#F4F2EE` |
| `--bg-card` | Elevated card surface | `#FAF9F6` |
| `--bg-secondary` | Recessed / inset wells & panels | `#ECE9E3` |
| `--bg-dark` | Top bar, floating dock, primary CTA, active pill | `#2C2623` |
| `--bg-dark-elevated` | Hover / highlight on dark surfaces | `#3A332F` |
| `--text-primary` | Primary headings & values | `#1F1D1B` |
| `--text-secondary` | Subtitles, labels, metadata | `#736D65` |
| `--text-on-dark` | Text & icons on dark surfaces | `#F7F5F2` |
| `--border-subtle` | Hairline warm borders | `rgba(31, 29, 27, 0.08)` |
| `--highlight-light` | Top specular highlight (light) | `rgba(255, 255, 255, 0.85)` |
| `--highlight-dark` | Top specular highlight (dark) | `rgba(255, 255, 255, 0.14)` |
| `--status-success` | Positive / completed | `#2D8A56` (tint `#E6F3EC`) |
| `--status-warning` | Pending / in progress | `#D9822B` (tint `#FDF3E7`) |
| `--status-danger` | Outgoing / alert | `#C94A4A` (tint `#FCEBEB`) |

---

## 3. Skeuomorphism UI Principles

Every interactive and structural element must feel physical, tactile, and grounded:

1. **Raised Surfaces (Cards, Buttons, Floating Docks)**
   - Combine a subtle top specular inner highlight with layered soft contact + ambient shadows:
     - Light raised: `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), 0 8px 20px -4px rgba(31, 29, 27, 0.08), 0 2px 6px rgba(31, 29, 27, 0.04);`
     - Dark raised: `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 10px 24px -4px rgba(20, 17, 15, 0.35), 0 2px 6px rgba(20, 17, 15, 0.2);`
   - Use subtle vertical surface gradients (`linear-gradient(180deg, ...)` with 2–4% lightness shift) to suggest natural overhead lighting.

2. **Recessed / Inset Surfaces (Inputs, Search Bars, Table Wells, Track Bars)**
   - Use darker warm stone (`--bg-secondary`) with inner shadows so elements appear pressed into the surface:
     - `box-shadow: inset 0 2px 4px rgba(31, 29, 27, 0.07), inset 0 1px 1px rgba(31, 29, 27, 0.05), 0 1px 0 rgba(255, 255, 255, 0.7);`

3. **Tactile Press States**
   - Buttons, nav pills, and icon controls must respond physically on hover and active states (`translateY(1px)` and reduced/inset shadow on `:active`).

4. **Geometry & Layout**
   - Official primary border radius: `--radius-card: 18px` — cards, shells, modals, top bars, navigation items, buttons, badges, inputs, table rows, and recessed panels must use `18px` (`--radius-card`) consistently.
   - Keep whitespace balanced and avoid decorative leading dots before labels or headings.
