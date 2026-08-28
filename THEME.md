# ARMORY Theme

This variant's visual language is derived from the **SPACECORPS ARMORY**
reference (`images (4).jpeg`) — a dark sci-fi equipment suit-up HUD. The full
structured analysis lives in `analysis.json`.

## Palette

| Token | Hex | Role |
|---|---|---|
| `--edex-bg` | `#000000` | canvas |
| `--edex-panel` | `#1d1d1d` | shell panel surface (workspace matches) |
| `--edex-panel-2` | `#0e1a1c` | card fill |
| `--edex-green` | `#4fbcc7` | primary accent (borders, titles, active) |
| `--edex-dim` | `#3a7d87` | secondary text/icons |
| `--edex-border` | `#155763` | frame/dark border |
| `--edex-amber` | `#f5b52d` | warning |
| `--edex-red` | `#f04a3e` | error |
| GO green | `#1fe796` | primary action (GO buttons) |

## Border language

- **Cards**: chamfered **corner-bracket** frames — thin 1px teal-cyan
  L-brackets at each corner (`--edex-green` with a subtle drop-shadow glow),
  near-black card fill, 0px radius. Partial segments, not closed rectangles.
- **Dividers**: thin dark-teal 1px separators between grouped rows.
- **Active indicators**: brighter teal accent lines + moderate glow.
- **Frame**: the outer HUD boundary reads as the same corner-bracket language
  (realized on the cards and the center workspace frame).

The corner-bracket treatment is implemented with a `::before` pseudo-element
on `WidgetSection.module.css` (four L-bracket gradient pairs), so it lands at
**per-card** granularity — the level the reference uses.

## Widget reconciliation

| Reference widget | Slot | Notes |
|---|---|---|
| CHECKLIST (status bars + GO) | `processes` | replaced `ProcessWidget` |
| GAUGES (ring meters) | `cpu` | replaced `CpuWidget` |
| ARMOR STEPS (2×2 STEP grid) | `globe` | **featured** — replaced the WORLD VIEW globe |
| WARNING (amber alerts) | `traffic` | replaced `TrafficWidget` |

## Workspace integration

The center region keeps the original DSH UI: its background tokens are set to
the `#1d1d1d` panel surface (one surface with the bars), the `WidgetSection`
for the `center` slot is transparent/borderless, and the center container
carries the same card chrome — a 1px border + the teal **ARMORY WORKSPACE**
title bar strip (the workspace frame is inset by the 18px strip so it is never
covered).
