# PHOSPHOR — Design Language

> *"Every pixel earns its place. Every glow means something."*

---

## 1 · Philosophy

**PHOSPHOR** is a design language built for terminal-native applications — tools that exist to *do work*, not to impress. It draws its visual vocabulary from cathode ray tube (CRT) phosphor screens, IBM PC monochrome monitors, and the aesthetic DNA of systems that ran the world long before anyone worried about drop shadows.

The guiding belief: **constraint produces clarity**. One typeface. One hue. One axis of emphasis — luminosity. Everything else is negative space and geometry.

When an element glows, it matters. When it doesn't, it's either passive context or intentionally invisible.

---

## 2 · Principles

### 2.1 — Monochrome First
Every screen should be legible and complete in a single hue. Colour is used only for semantic urgency (warning, error, info) and never for decoration. The primary green is not a "theme" — it is the fundamental medium of the display.

### 2.2 — Glow as Hierarchy
In a phosphor display, brighter means more important. This system encodes hierarchy through luminosity, not size alone:
- **Bright + glow** → primary action, live data, active states
- **Muted, no glow** → secondary content, passive labels
- **Faint, dimmed** → metadata, disabled, background structure

Never use colour to create hierarchy. Use light.

### 2.3 — Typography as Interface
JetBrains Mono is the singular typeface. It is not a stylistic choice — it is a structural one. Monospace characters create visual grids. Labels align. Numbers don't jump. Data is scannable. Every character is deliberate.

Uppercase letter-spacing is a signal, not decoration. Wide tracking (`0.2–0.35em`) marks labels and categories. Tight tracking marks data and numbers.

### 2.4 — Spacing by Line Rhythm
All spacing is a multiple of 4px. This maps naturally to terminal line heights and creates harmonic vertical rhythm whether the layout is dense (data rows at 12px gap) or open (section headers at 32px gap).

### 2.5 — Interaction Feels Physical
Buttons should feel like keys being pressed, not like vectors being dragged:
- Every button has a `scale(0.97)` press response on `:active`
- Transitions are fast (100–200ms) and asymmetric (snap in, ease out)
- No bouncing. No spring physics. Terminals don't spring.

### 2.6 — The CRT Scanline is Non-Negotiable
The scanline overlay (`body::before`, `z-index: 9999`) is always on. It is the single most important ambient detail — it says *this is a terminal*, not a website with green colours. At ~7% opacity it is subliminal. At ~14% it is cinematic. Never remove it.

---

## 3 · Colour System

### 3.1 — The Phosphor Green Spectrum

The system defines one hue: green. Specifically, the warm yellow-green of a P1 or P31 phosphor tube — not the cool cyan-green of a Zenith, not the white of a modern LCD in night mode.

| Token | Hex | Role |
|---|---|---|
| `--phosphor-100` | `#e0ffe8` | Extreme highlights, near-white |
| `--phosphor-200` | `#b0ffb0` | Body text, primary copy |
| `--phosphor-300` | `#39ff14` | Neon bright, key numbers |
| `--phosphor-400` | `#00ff41` | **Core phosphor — primary accent** |
| `--phosphor-500` | `#00cc34` | Hover states |
| `--phosphor-600` | `#00b82e` | Dimmed accent |
| `--phosphor-700` | `#008520` | Disabled active, muted interactive |
| `--phosphor-800` | `#2a5a2a` | Border green |
| `--phosphor-850` | `#1a3a1a` | Raised surface tint |
| `--phosphor-900` | `#0d200d` | Near-void surface |
| `--phosphor-950` | `#061006` | Deepest surface (scanline bg) |

**Never use raw hex in component code.** Always use the token (`var(--phosphor-400)`), or a semantic alias.

### 3.2 — Background Stack

```
--bg-void    #050905   ← page background
--bg-base    #0a0f0a   ← panels, cards
--bg-raised  #0f160f   ← modals, dropdowns
--bg-overlay #141e14   ← tooltips, floating menus
--bg-input   #0c130c   ← form inputs
```

Each step is separated by ~6-8 lightness points. The difference is visible when two surfaces are adjacent and invisible when isolated — which is the intended behaviour.

### 3.3 — Status Colours

Status colours are the only non-green colours permitted. They are used *exclusively* for semantic meaning, never for decoration.

| Status | Hex | Use |
|---|---|---|
| OK / Active | `#00ff41` | Success, live, connected |
| Warning | `#ffd700` | Degraded, attention needed |
| Error | `#ff3b3b` | Failure, disconnected, blocked |
| Info | `#00d4ff` | Neutral information, sync |

All status colours have corresponding `*-dim` tokens for background fills (`rgba` at ~10–15% opacity).

### 3.4 — Colour Anti-Patterns

- ❌ Do not use a green variant for a non-green purpose (e.g., blue-green for info)
- ❌ Do not use status colours for visual interest
- ❌ Do not mix green temperatures (no `#00ff00` — it reads as "computer game", not "terminal")
- ❌ Do not use white. The maximum luminosity text is `--phosphor-100` (`#e0ffe8`)
- ❌ Do not use grey. There is no grey in this system. Use a phosphor-900 surface or a muted green

---

## 4 · Typography

### 4.1 — The Typeface

**JetBrains Mono** — loaded from Google Fonts — is the only permitted typeface in this system. It is used for everything: headings, body, labels, numbers, button text, input text, axis labels, and any rendered code.

Fallback stack: `'JetBrains Mono', 'Fira Code', 'Cascadia Code', 'Courier New', monospace`

Why JetBrains Mono specifically:
- Slightly wider x-height makes small text more legible
- Ligatures (`->`, `!=`, `=>`) aid code-adjacent UIs
- Weight range (400–700) covers all use cases in two stops
- Neutral enough to disappear; distinctive enough to brand

### 4.2 — Type Scale

| Token | Size | Use |
|---|---|---|
| `--text-2xs` | 0.55rem (8.8px) | Micro badges, timestamps |
| `--text-xs` | 0.65rem (10.4px) | Captions, metadata labels |
| `--text-sm` | 0.75rem (12px) | Secondary body, buttons, tab labels |
| `--text-base` | 0.875rem (14px) | Primary body copy |
| `--text-md` | 1rem (16px) | Emphasis body |
| `--text-lg` | 1.25rem (20px) | Section headings |
| `--text-xl` | 1.5rem (24px) | Panel headings |
| `--text-2xl` | 2rem (32px) | Hero numbers |
| `--text-3xl` | 2.75rem (44px) | Large tally counts |
| `--text-4xl` | 4rem (64px) | Full-bleed hero, the `+` button |

Jump between sizes should be purposeful. Do not use every step in a single view — choose 3–4 sizes maximum.

### 4.3 — Letter Spacing

Tracking carries semantic weight in this system:

| Token | Value | Used for |
|---|---|---|
| `--tracking-tight` | 0.02em | Numbers, data values, body text |
| `--tracking-normal` | 0.08em | Default text, error messages |
| `--tracking-wide` | 0.15em | Section headings, card titles |
| `--tracking-wider` | 0.22em | Button labels, tab text |
| `--tracking-widest` | 0.35em | Eyebrow labels, screen headers |

**Rule:** The smaller the text, the wider the tracking. Text smaller than 0.75rem (`--text-sm`) should always use at least `--tracking-wider` for legibility.

### 4.4 — Text Effects

Glow on text is used to elevate importance, not for ambient decoration. Reserve for:
- Primary metric displays (tally count, stat hero)
- Active navigation items
- Headings that anchor a section

| Class | Effect |
|---|---|
| `.glow-xs` | Soft halo, barely perceptible |
| `.glow-sm` | Subtle luminescence, standard for labels |
| `.glow-md` | Visible glow, section headings |
| `.glow-lg` | Strong glow, hero numbers |
| `.glow-xl` | Full phosphor brightness, key stats only |

### 4.5 — Typography Rules

- **All labels, buttons, and headings are UPPERCASE.** This is non-negotiable. CRT terminals used uppercase universally.
- **Body text may use mixed case** when readability demands it (e.g., long-form descriptions, error messages).
- **Numbers always use tabular-nums** (`font-variant-numeric: tabular-nums`) so columns align.
- **Never use italic.** Monospace italic exists but belongs to inline code differentiation only.

---

## 5 · Glow System

The glow system is the visual language of the phosphor display. It works at two levels: **box glow** (element auras) and **text glow** (typographic luminescence).

### 5.1 — Box Glow Scale

```
--glow-xs:    0 0  4px rgba(0,255,65,0.25)
--glow-sm:    0 0  8px rgba(0,255,65,0.40)
--glow-md:    0 0 14px rgba(0,255,65,0.50),  0 0 28px rgba(0,255,65,0.20)
--glow-lg:    0 0 20px rgba(0,255,65,0.60),  0 0 40px rgba(0,255,65,0.25)
--glow-xl:    0 0 28px rgba(0,255,65,0.70),  0 0 60px rgba(0,255,65,0.30)
--glow-burst: 0 0 40px rgba(0,255,65,0.80),  0 0 80px rgba(0,255,65,0.40),  0 0 120px rgba(0,255,65,0.15)
```

**Allocation guide:**
- `glow-xs` → tally dots, small indicators
- `glow-sm` → ghost/glow buttons (inactive hover)
- `glow-md` → active type selector buttons, focused inputs
- `glow-lg` → the primary log button, active neon elements
- `glow-xl` → the log button on hover
- `glow-burst` → special moments: logging animation, success flash

### 5.2 — Inset Glow

For surfaces that should appear to emit light from within (inputs on focus, active panels):
```
--glow-inset-sm: inset 0 0  6px rgba(0,255,65,0.08)
--glow-inset-md: inset 0 0 12px rgba(0,255,65,0.12)
--glow-inset-lg: inset 0 0 20px rgba(0,255,65,0.18)
```

### 5.3 — Glow Rules

- Glow intensity must track semantic importance. A secondary button should never glow more than a primary one.
- Never apply glow to passive/background elements — scanlines, dividers, static text.
- Glow transitions should use `var(--duration-fast)` (100ms). Glow should snap, not bloom.
- On mobile/low-power devices, consider offering a `.reduce-glow` class that cuts all `box-shadow` intensities by 50%.

---

## 6 · Spacing

### 6.1 — The 4px Grid

All spacing values are multiples of 4px. This aligns with the natural grid of monospace type and creates consistent rhythm across all density levels.

```
--space-1:   4px    --space-8:  32px
--space-2:   8px    --space-10: 40px
--space-3:  12px    --space-12: 48px
--space-4:  16px    --space-16: 64px
--space-5:  20px    --space-20: 80px
--space-6:  24px    --space-24: 96px
--space-7:  28px
```

### 6.2 — Density Levels

| Level | Description | Typical gaps |
|---|---|---|
| **Dense** | Data tables, compact lists | 4–8px |
| **Standard** | Buttons, inputs, card content | 12–16px |
| **Comfortable** | Section gaps, panel padding | 24–32px |
| **Spacious** | Page-level sections, hero areas | 48–96px |

Terminal applications should default to **Standard** or **Dense**. Whitespace in a terminal suggests an incomplete screen, not luxury. Use `Comfortable` for section separation only.

---

## 7 · Layout

### 7.1 — Container Widths

Applications should pick a single max-width and stay in it. Multi-column layouts are permitted only at `--layout-xl` and above, and even then should feel like two terminal panels side-by-side, not a magazine.

```
--layout-xs:   360px   (compact mobile widget)
--layout-sm:   480px   (focused micro-app)
--layout-md:   620px   (standard app — default)
--layout-lg:   800px   (data-rich dashboard)
--layout-xl:   960px   (wide layout with sidebar)
--layout-2xl: 1200px   (full command center)
```

### 7.2 — App Shell Pattern

All full-screen apps use this shell:
```html
<body class="scanlines">
  <div class="app-shell">
    <header>...</header>
    <div class="tabs">...</div>
    <main>...</main>
  </div>
</body>
```

The shell is `display: flex; flex-direction: column` so `<main>` can `flex: 1` to fill remaining height.

---

## 8 · Motion

### 8.1 — Principles

Terminal motion is **decisive and immediate**. Every animation communicates state change, not delight. There is no "fun" in phosphor motion — only precision.

| Property | Value |
|---|---|
| Default duration | 100–200ms |
| Easing | `cubic-bezier(0.0, 0.0, 0.2, 1)` (sharp in, ease out) |
| Complex transitions | 350ms max |
| Never | Bounce, spring, or loop animations (except status indicators) |

### 8.2 — Keyframe Inventory

| Name | Duration | Use |
|---|---|---|
| `blink` | 1.1s | Cursor blink |
| `phosphor-on` | 350ms | Element appears (CRT warm-up) |
| `fade-in` | 200ms | Modal backdrop |
| `slide-up` | 200ms | Modal dialog entrance |
| `slide-in-right` | 200ms | Toast notifications |
| `glitch` | 400ms | Intentional distortion (on hover) |
| `flicker` | 8s | Ambient screen flicker |
| `pulse-dot` | 2s | Live status indicator |
| `shimmer` | 1.5s | Skeleton/loading placeholder |
| `loading-blink` | 1.2s | Loading bar blocks |

### 8.3 — The Press Animation

Every button in the system responds to `:active` with:
```css
transform: scale(0.97);
```
No easing curve — it's instant. It simulates a physical key depression. The release also snaps back immediately. This is the single most important tactile cue in the system.

---

## 9 · Components

### 9.1 — Component Hierarchy

```
Primitive      → dot, cursor, divider
Atom           → button, badge, input
Molecule       → type-selector, tab-bar, input-group
Organism       → card, data-list, tally section, modal
Template       → app shell, history view, counter view
```

### 9.2 — The Log Button (`.btn-log`)

The central, defining component of this design system's origin — the ticket logging button. Its properties are fixed:
- Full width of its container
- Minimum height: `padding: var(--space-10) 0` (~80px total)
- Font size: `var(--text-4xl)` (64px)
- Background: `var(--color-primary)` — the only solid filled surface in the UI
- Text: dark (`var(--color-text-on-primary)`) — inverted from everything else
- Glow: `var(--glow-lg)` at rest, `var(--glow-xl)` on hover
- Press: `scale(0.97)` — immediate, no easing

This button should be the brightest element on the page. If anything glows more than the log button, something is wrong.

### 9.3 — Tally Dots

The primary data display. Rules:
- Dots are always exactly **14×14px** at the standard size
- Groups are always exactly **5 dots**, separated by `margin-right: var(--space-2)` on the group
- Within a group: `gap: 7px`
- Between groups: `margin-right: 8px` additional gap creates visual separation
- Each dot carries its own glow; no group-level glow
- A dot is either on (full glow) or off (`.dot-unlit`) — there is no partial dot

### 9.4 — Type Selector

Three-way exclusive choice (Phone / Chat / Email). Rules:
- All options always visible — no dropdown
- Inactive: outlined, muted green, no bg fill
- Active: muted bg fill (`--phosphor-850`) + full border + glow
- Gap between buttons: `var(--space-3)` (12px)
- Height: consistent with standard button padding

### 9.5 — Tabs

Minimal, border-only tabs. Rules:
- Underline-only active indicator (no background fill on tabs themselves)
- Active underline: 2px solid `var(--color-primary)` with text glow
- Tab buttons span full width equally (`flex: 1`)
- Tab bar sits on top of a 1px `var(--border-default)` line

---

## 10 · Accessibility

The high-contrast green-on-black palette naturally exceeds WCAG AA contrast requirements for large text. However:

- `--phosphor-200` (`#b0ffb0`) on `--bg-base` (`#0a0f0a`): **contrast ratio ~14.5:1** ✓
- `--phosphor-400` (`#00ff41`) on `--bg-base`: **contrast ratio ~13.8:1** ✓
- `--phosphor-700` (`#008520`) on `--bg-base`: **contrast ratio ~4.0:1** — use only for large/bold text

**Focus states:** All interactive elements must show a visible focus ring. Use `outline: 2px solid var(--color-primary)` with `outline-offset: 2px` at a minimum. Inputs use the border + glow combination instead.

**Reduce Motion:** Wrap all decorative animations in `@media (prefers-reduced-motion: reduce)`. The press animation (`scale(0.97)`) and blink cursors are functional and may remain.

---

## 11 · Voice & Naming

All visible text in a PHOSPHOR application follows terminal conventions:

- **Labels and categories:** UPPERCASE with wide tracking
- **Values and data:** Mixed case, tight tracking, monospaced alignment
- **Error messages:** UPPERCASE prefix (`ERROR:` or `✕`), mixed case description
- **Success messages:** `✓ Done.` — minimal, factual
- **Empty states:** Single line, UPPERCASE, no punctuation (`NO HISTORY YET`)
- **Button labels:** 1–2 words, UPPERCASE (`LOG`, `RESET`, `EXPORT`)

Avoid marketing language. Avoid personality. The terminal doesn't say "Oops!" It says `ERROR 404: NOT FOUND`.

---

## 12 · File Structure for New Projects

```
your-project/
├── static/
│   ├── design/
│   │   ├── tokens.css       ← Import first, always
│   │   ├── terminal.css     ← Import second
│   │   └── terminal.js      ← Optional, drop in as needed
│   └── app.css              ← Your app-specific overrides
├── templates/
│   └── index.html           ← Reference both design/ files
└── app.py (or server.js, etc.)
```

HTML import order:
```html
<link href="design/tokens.css"   rel="stylesheet" />
<link href="design/terminal.css" rel="stylesheet" />
<link href="static/app.css"      rel="stylesheet" />
<script src="design/terminal.js"></script>
```

---

*PHOSPHOR Design System — origin project: Ticket Counter (2026)*
*Designed for local, utilitarian, terminal-native applications.*
