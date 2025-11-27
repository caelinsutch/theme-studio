# Theme Studio

A visual design token editor for creating, customizing, and exporting themes using the [W3C Design Tokens Format](https://design-tokens.github.io/community-group/format/).

**Experimental** - This project is a work in progress.

## Features

- **Visual Theme Editor** - Real-time preview of your theme changes on a sample landing page
- **Semantic Token System** - Three-layer token architecture: primitives → semantic → component tokens
- **Export Options** - Download as CSS variables or W3C Design Tokens JSON

### Token Categories

**Colors**
- Primitive color scales (gray, blue, green, red, yellow)
- Accent color selection with custom color picker
- Auto-generated color scales from a base color

**Typography**
- Primitive font stacks (sans, serif, mono)
- Semantic font mappings (heading, body, ui)
- Configurable font sizes for headings, body text, and UI elements

**Spacing**
- Base spacing unit configuration
- Semantic spacing tokens for UI elements, sections, and gaps
- Tailwind v4 compatible output

**Effects**
- Border radius scale
- Shadow presets (sm, md, lg, xl)

**Components**
- Button variant styles: solid, outline, ghost, glass, soft
- Configurable primary/secondary button mappings
- Corner radius selection

## Getting Started

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to start editing.

## Export Formats

### CSS Variables
Generates a `:root` block with all CSS custom properties that can be imported into any project.

### Design Tokens JSON
Exports tokens in W3C Design Tokens Format with `$value`, `$type`, and token references.

## Tech Stack

- Next.js 15 / React 19
- Tailwind CSS v4
- Zustand (state management)
- Radix UI (primitives)

---

**Experimental** - This project is a work in progress.
