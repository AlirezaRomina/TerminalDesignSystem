# PHOSPHOR Design System

A terminal-native design language for local, utilitarian apps. Every glow means something. Every character earns its place.

---

## Files

| File | Purpose |
|---|---|
| `tokens.css` | All design tokens — colours, spacing, typography, glow, motion |
| `terminal.css` | Full component library — buttons, tabs, inputs, dots, badges, modals |
| `terminal.js` | Vanilla JS utilities — TabSystem, TallyRenderer, Toast, Spinner, etc. |
| `DESIGN_LANGUAGE.md` | Full design language specification — philosophy, principles, rules |
| `showcase.html` | Live interactive demo of every component (open in browser) |

---

## Quick Start

Copy the three core files into your project:
```
your-project/
└── design/
    ├── tokens.css
    ├── terminal.css
    └── terminal.js   (optional)
```

In your HTML:
```html
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="design/tokens.css" />
<link rel="stylesheet" href="design/terminal.css" />
<script src="design/terminal.js"></script>
```

Add the CRT scanline overlay to your body:
```html
<body class="scanlines">
```

---

## Core Concepts

- **One typeface:** JetBrains Mono, everywhere, always
- **One hue:** Phosphor green (#00ff41), with a 10-stop scale from near-void to neon
- **Glow = hierarchy:** Brighter elements are more important. Never add glow for decoration
- **Uppercase labels:** All buttons, tabs, and section labels are uppercase with wide letter-spacing
- **4px grid:** All spacing is a multiple of 4px
- **The scanline is mandatory:** `body.scanlines` — it's what makes it a terminal

---

## Token Reference

Import `tokens.css` and reference any value via `var(--token-name)`.

| Category | Key Tokens |
|---|---|
| Backgrounds | `--bg-void`, `--bg-base`, `--bg-raised`, `--bg-input` |
| Phosphor green | `--phosphor-100` through `--phosphor-950` |
| Semantic | `--color-primary`, `--color-border`, `--color-text-base`, `--color-text-dim` |
| Status | `--status-ok`, `--status-warn`, `--status-error`, `--status-info` |
| Glow (box) | `--glow-xs` through `--glow-burst`, `--glow-inset-sm/md/lg` |
| Glow (text) | `--text-glow-xs` through `--text-glow-xl` |
| Type scale | `--text-2xs` through `--text-4xl` |
| Spacing | `--space-1` (4px) through `--space-24` (96px) |
| Motion | `--duration-fast`, `--ease-terminal` |
| Z-index | `--z-base` through `--z-scanline` (9999) |

---

## JS Utilities

```js
// Tab switching with lazy-load callback
const tabs = new TabSystem({
  tabSelector: '.tab-btn',
  panelSelector: '.tab-panel',
  onSwitch: (tabId) => { if (tabId === 'history') loadHistory(); },
});

// Exclusive type selector
const type = new TypeSelector({
  containerSelector: '.type-selector',
  onChange: (value) => console.log(value),
});

// Tally dot renderer
const tally = new TallyRenderer({
  dotsContainer: document.getElementById('dots'),
  countDisplay: document.getElementById('count'),
});
tally.render(17);
tally.renderWithPop(18); // animates the new dot

// Toast notifications
Toast.show('Ticket logged.', 'ok');
Toast.show('Connection lost.', 'error', 6000);

// Midnight auto-reset scheduling
atMidnight(() => tally.render(0));

// Animate elements in (CRT warm-up effect)
PhosphorReveal.run('.card', { stagger: 60 });
```

---

## Viewing the Showcase

Open `showcase.html` directly in a browser (no server needed):
```bash
open /Users/aliromina/Desktop/DesignSystem/showcase.html
```

---

*Origin project: Ticket Counter (2026)*
