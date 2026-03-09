# Design System

A single source of truth for typography, color, spacing, and layout used in this app. Sourced from the [Figma Design System](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/).

- **Typography (Type Scale):** [node 10-68](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=10-68)  
- **Type pairing:** [node 13-20](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=13-20)  
- **Grids & spacers:** [node 12-0](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=12-0)  
- **Color schema:** [node 11-181](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=11-181)  
- **Type scale specimen (alternate):** [node 140-1366](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=140-1366)  
- **Forms:** [node 15-1002](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=15-1002)  
- **Dialog:** [node 49-929](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=49-929)  
- **Media:** [node 69-2614](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=69-2614)

---

## Typography

### Font family

| Token | Value | Usage |
|-------|--------|--------|
| `--font-work-sans` | `"Work Sans", system-ui, sans-serif` | All UI text |

**Work Sans** is loaded via Google Fonts. Weights used: **400** (Regular), **500** (Medium), **700** (Bold).

---

### Type scale

| Style | Use case | Family | Weight | Size | Line height | Letter spacing | Notes |
|-------|-----------|--------|--------|------|-------------|----------------|-------|
| **Title / Header 1** | Hero, page title | Work Sans | Bold (700) | 64px | 100% | -2% (-1.28px) | Largest display |
| **Header 2** | Section title, page header | Work Sans | Bold (700) | 40px | 100% | -2% (-0.8px) | e.g. "Typography" |
| **Header 3** | Subsection title | Work Sans | Bold (700) | 24px | 100% | -2% (-0.48px) | |
| **Subtitle / Body large** | Intro, lead paragraph | Work Sans | Medium (500) | 24px | 100% | 0 | |
| **Body** | Default body copy | Work Sans | Medium (500) | 16px | 140% | 0 | Primary reading size |
| **Bold** | Emphasized body | Work Sans | Bold (700) | 16px | 100% | 0 | Inline emphasis |
| **Small** | Captions, secondary text | Work Sans | Medium (500) | 14px | 140% | 0 | |
| **Pre title** | Labels, overlines | Work Sans | Bold (700) | 10px | 100% | 3% (0.3px) | Uppercase |
| **Button text** | Button labels | Work Sans | Bold (700) | 16px | 100% | 4% (0.64px) | Uppercase |
| **Link** | Inline links | Work Sans | Bold (700) | 16px | 100% | 0 | Underline, Iris color |

**Alternate type scale specimen (reference)**  
The [Type scale specimen](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=140-1366) frame (node 140-1366) shows a modular scale in **Whyte** at 6px, 10px, 16px, 26px, 42px — useful as a secondary reference for scale progression. The primary type scale for this app remains the Work Sans scale above.

---

### Type pairing

Recommended combinations for article and content layouts, from the [Figma Type Pairing](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=13-20) frame.

**Pairing 1 — Article with subheading**

| Element | Style | Spacing below |
|--------|--------|----------------|
| Article heading | Title / Header 1 (64px, bold, Onyx) | 16px |
| Article subheading | Subtitle (24px, medium, Slate) | 24px |
| Body | Body (16px, medium, 140% line height, Slate) | — |

Use for hero articles or feature content where a subheading supports the main title.

**Pairing 2 — Article without subheading**

| Element | Style | Spacing below |
|--------|--------|----------------|
| Article heading | Header 2 (40px, bold, Onyx) | 24px |
| Body | Body (16px, medium, 140% line height, Slate) | — |

Use for shorter articles or sections where a subheading isn’t needed.

**Spacing between pairing blocks:** 32px vertical gap between separate article blocks.

---

## Color schema

Full palette from the [Figma Color Scheme](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=11-181). Colors are grouped by role.

### Brand colors

| Name | Hex | Token | Role | Usage |
|------|-----|--------|------|--------|
| **Fuschia** | `#ED4B9E` | `--color-fuschia` | Primary brand | CTAs, focused/active states |
| **Iris** | `#4B4DED` | `--color-iris` | Secondary brand | Links |
| **Iris (light)** | `#EFEFFD` | `--color-iris-light` | — | Iris at 10% opacity / tinted surfaces |
| **Peach** | `#F3D9DA` | `--color-peach` | Tertiary brand | Accenting, illustrations |

### Semantic colors

| Name | Hex | Token | Role | Usage |
|------|-----|--------|------|--------|
| **Onyx** | `#0E0E2C` | `--color-onyx` | Dark | Overlays, shadows, headings |
| **Evergreen** | `#31D0AA` | `--color-success` | Success | Valid fields, success messages |

### Text colors

| Name | Hex | Token | Role | Usage |
|------|-----|--------|------|--------|
| **Slate** | `#4A4A68` | `--color-text` | Text | Body text |
| **Light slate** | `#8C8CA1` | `--color-text-subtle` | Subtle text | Helper text, deemphasized text |

### Surface & UI colors

| Name | Hex | Token | Role | Usage |
|------|-----|--------|------|--------|
| **Dorian** | `#ECF1F4` | `--color-accent` | Accent | Accent color, hairlines, subtle backgrounds |
| **Cloud** | `#FAFCFE` | `--color-light` | Light | Light mode backgrounds, dialogs/alerts |
| **White** | `#FFFFFF` | — | — | Cards, primary content panels |

### Color shades

Brand colors (Fuschia, Iris, Peach) and Evergreen have shade scales in Figma:

- **100%** — Base swatch  
- **75%** — Slightly muted  
- **50%** — Mid tone  
- **25%** — Light tint (Iris uses `#EFEFFD` for the lightest tint)

### Link hover

Use a darker Iris for link hover: `#3d3fc9`.

---

## Spacing

| Token / concept | Value | Usage |
|-----------------|--------|--------|
| Section padding (vertical) | 16px | Header, type-scale sections |
| Page padding | 48px 64px | Main content (vertical, horizontal) |
| Section gap | 32px | Between divider and row, between sections |
| Row gap | 32px | Between label, specs, and sample |
| App shell padding | 24px | Around the main content area |

---

### Grids & spacers

Spacing and sizing scales from the [Figma Grids & Spacers](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=12-0) frame. Use these values for margins, padding, and component spacing.

**Linear scale** — `y = x + 8` (8px base unit)

| Spacer | Size | Token suggestion | Usage |
|--------|------|------------------|--------|
| Spacer/01 | 8px | `--space-8` | $padding-small; tight gaps |
| Spacer/02 | 16px | `--space-16` | Inline spacing, compact sections |
| Spacer/03 | 24px | `--space-24` | Between subheading and body |
| Spacer/04 | 32px | `--space-32` | Section gaps, row gaps |
| Spacer/05 | 40px | `--space-40` | Medium spacing |
| Spacer/06 | 48px | `--space-48` | Large padding (e.g. page vertical) |
| Spacer/07 | 56px | `--space-56` | — |
| Spacer/08 | 64px | `--space-64` | Page horizontal padding, large gaps |

**Golden ratio scale** — `y = x × 1.618` (≈1.618)

Derived by dividing 64 by powers of the golden ratio; use for more harmonic progressions:

| Size | Formula | Approx. |
|------|---------|--------|
| 64 | base | 64px |
| 40 | 64 ÷ 1.618 | 40px |
| 20 | 64 ÷ (1.618 × 2) | 20px |
| 14 | 64 ÷ (1.618 × 3) | 14px |
| 10 | 64 ÷ (1.618 × 4) | 10px |

Use the linear scale for consistent 8px rhythm; use the golden-ratio scale when a more proportional step between sizes is desired.

---

## Layout

| Concept | Value | Usage |
|---------|--------|--------|
| Label column width | 192px | Fixed width for style name |
| Specs column width | 192px | Fixed width for type specs |
| Sample | Flexible | Remaining space for sample text |

---

## Border radius

| Element | Radius |
|---------|--------|
| Main content card | 24px |
| Section corners (if needed) | 16px |

---

## CSS variables reference

Use these in your styles to stay aligned with the design system:

```css
/* Typography */
var(--font-work-sans)

/* Brand */
var(--color-fuschia)
var(--color-iris)
var(--color-iris-light)
var(--color-peach)

/* Semantic */
var(--color-onyx)
var(--color-success)

/* Text */
var(--color-text)        /* Slate – body */
var(--color-text-subtle) /* Light slate – helper / deemphasized */

/* Surfaces & UI */
var(--color-accent)  /* Dorian */
var(--color-light)   /* Cloud */
var(--color-border)  /* Dividers, borders – e.g. #e5e7eb */

/* Spacing (optional – from Grids & Spacers) */
var(--space-8)   /* 8px */
var(--space-16)  /* 16px */
var(--space-24)  /* 24px */
var(--space-32)  /* 32px */
var(--space-40)  /* 40px */
var(--space-48)  /* 48px */
var(--space-56)  /* 56px */
var(--space-64)  /* 64px */
```

For backward compatibility, `--color-text-primary` can map to `--color-onyx`. Defined in `src/index.css` under `:root`. Add `--space-*` in `:root` when using the spacer scale.

---

## Components

Reference frames for forms, dialogs, and media. Full specs and variants live in Figma.

### Forms

[Figma — Forms (node 15-1002)](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=15-1002)

**Textfield structures**

| Variant | Appearance | Usage |
|--------|------------|--------|
| **Default** | Dorian (`#ecf1f4`) bg, 48px height, 8px radius, 12px/16px padding | Rest state |
| **Active** | White bg, Iris border, focus ring `0 0 0 4px rgba(75,77,237,0.2)` | Focused |
| **Valid** | White bg, Evergreen border, focus ring (success), check icon | Valid input |
| **Error** | White bg, Fuschia border, focus ring (error), error icon | Invalid input |
| **Disabled** | Cloud (`#fafcfe`) bg | Read-only / disabled |
| **Multiline** | Dorian bg, multi-line, resize handle (textarea) | Long text |

Placeholder/input: Work Sans Medium 16px, Light slate when empty; Onyx when filled. Inner shadow: `inset 0 2px 2px -1px rgba(74,74,104,0.1)`.

**Field structure**

- **Label** — Work Sans Medium 16px, Onyx; 8px gap below.
- **Textfield** — as above (default or state).
- **Helper** — Work Sans Medium 14px, Light slate; 8px gap below label.

**Button structures**

| Variant | Background | Text | Usage |
|--------|------------|------|--------|
| **Primary** | Iris | White, Bold 16px, uppercase | Main action |
| **Secondary** | Iris-10 (`#efeffd`) | Iris, Bold 16px | Secondary action |
| **Tertiary** | White, Iris-10 border | Iris, Bold 16px | Tertiary / outline |
| **Link** | Transparent | Iris, Bold 16px, uppercase | Link-style action |
| **Disabled** | White | Light slate | Inactive |
| **Button-bar** | Iris-10 container; selected = Iris + white text | — | Segmented control |

Buttons: 8px radius, 12px vertical / 24px horizontal padding, Button text style.

**Controls**

| Component | Off state | On state |
|-----------|-----------|----------|
| **Toggle** | Dorian track, white thumb left | Evergreen track, white thumb right; 72×40px, 32px radius track |
| **Checkbox** | Dorian 32×32px, 8px radius | Evergreen bg, success check icon |

**Progress / slider**

- Track: Dorian, 8px radius; fill: Iris; thumb: white circle with shadow.

---

### Dialog

[Figma — Dialog (node 49-929)](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=49-929)

Modal and dialog patterns (overlay, container, actions). See Figma for layout, sizing, and variants.

---

### Media

[Figma — Media (node 69-2614)](https://www.figma.com/design/VcspUplz571h4zmABSyKH8/?node-id=69-2614)

Media components (e.g. images, video, cards). See Figma for aspect ratios, captions, and states.

---

## Usage guidelines

1. **Headings**  
   Use Title/Header 1 for one main page title; Header 2 for section titles; Header 3 for subsections.

2. **Body**  
   Use Body for paragraphs; Bold for emphasis; Small for captions and metadata.

3. **UI**  
   Use Button text for buttons and nav labels; Pre title for overlines and categories; Link only for navigational links.

4. **Color**  
   - **Text:** `--color-text` (Slate) for body; `--color-text-subtle` (Light slate) for helper/deemphasized; `--color-onyx` for headings.  
   - **Brand:** `--color-fuschia` for primary CTAs and active states; `--color-iris` for links; `--color-peach` for accents and illustrations.  
   - **Surfaces:** `--color-accent` (Dorian) for subtle backgrounds; `--color-light` (Cloud) for dialogs/light backgrounds.  
   - **Feedback:** `--color-success` (Evergreen) for success states.

5. **Spacing**  
   Use the **linear spacer scale** (8, 16, 24, 32, 40, 48, 56, 64px) for margins and padding; prefer 16px and 32px for vertical rhythm and 64px for horizontal page padding. For proportional steps, use the **golden ratio scale** (64, 40, 20, 14, 10px).

6. **Type pairing**  
   For article/content blocks, use **Pairing 1** (Title + Subtitle + Body) for hero or feature content; use **Pairing 2** (Header 2 + Body) when a subheading isn’t needed. Keep 32px between separate article blocks.

7. **Forms & components**  
   Use **Forms** (node 15-1002) for textfields, buttons, toggles, checkboxes, and field layout. Use **Dialog** (node 49-929) for modals; **Media** (node 69-2614) for media components. Match states (default, active, valid, error, disabled) and design tokens from this doc.

---

## File reference

| File | Purpose |
|------|---------|
| `src/index.css` | Design tokens (`:root`), global body styles |
| `src/App.css` | App shell (background, padding) |
| `src/components/TypeScale/TypeScale.css` | Type scale layout and type-style classes |
| `index.html` | Work Sans font (Google Fonts) |

---

*Last updated to match the Figma Design System: Typography (Type Scale), Type Pairing, Grids & Spacers, Color Scheme, Type scale specimen (alternate), Forms, Dialog, and Media.*
