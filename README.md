# BetNote

> Structure replaces noise.

---

## Overview

BetNote is a **placeholder UI sprint** — not a product, not a betting platform. It's a structured interface demonstration exploring how high-frequency, multi-sport live data can be displayed with clarity and scan efficiency.

Traditional bookmaker interfaces are deliberately chaotic: flashing odds, competing animations, dense color palettes designed to overwhelm decision-making. BetNote inverts this. The core thesis is that **hierarchy is a feature**. Dense data doesn't require noisy UI.

---

## Stack

- HTML5
- CSS3 (custom properties, grid, animations)
- Vanilla JavaScript (no frameworks, no dependencies)
- Deployed via Vercel

---

## Features

- **Live clock** in topbar (UTC)
- **Animated stat counters** on load
- **Sport filter** — filter positions by NBA, EPL, UCL, F1, Tennis
- **Position table** — dynamically rendered from a mock data array
- **Status pills** — WIN / LOSS / PUSH / PENDING with semantic color
- **Staggered row animations** — each row enters with a delay offset
- **Fully responsive** — stacked mobile layout, preserved scan hierarchy
- **Dark-mode optimized** — low-luminance palette, green accent only on signal

---

## UI Philosophy

The aesthetic direction is **operational density without chaos** — Bloomberg Terminal legibility, applied to sports data.

Key decisions:
- Monospace body font (`DM Mono`) reinforces data fidelity
- Display font (`Syne`) provides typographic contrast for structural landmarks
- Green accent (`#c8f0a0`) is reserved for the primary KPI and WIN status only
- No gradients on data elements — gradients introduce hierarchy noise
- Subtle grid overlay creates depth without distracting from content
- Status pills use muted backgrounds with colored borders and text — not filled blocks

---

## Placeholder Nature

All data is simulated. There is no:
- Authentication
- Backend or database
- Real-time API connection
- Actual betting logic
- Payment integration

This is a structure-and-interface sprint only.

---

## Scalability Potential

If extended, BetNote could integrate:
- WebSocket feeds for real-time odds and match state
- Personalized position tracking per user
- Historical performance analytics
- Multi-market expansion (spreads, totals, props)
- Notification layer for status changes

The UI architecture is intentionally minimal and unopinionated — it is designed to accept data, not shape it.

---

## File Structure

```
betnote-dashboard/
├── index.html      — markup and layout
├── style.css       — design system and component styles
├── script.js       — data, rendering, counters, filters
├── vercel.json     — deployment config
└── README.md       — this file
```
