# Analysis — ARMORY

**Reference**: `images (4).jpeg` — SPACECORPS ARMORY equipment suit-up HUD (dark sci-fi armor assembly/checklist interface)

## Theme Colors

| Token | Value | Notes |
|-------|-------|-------|
| Background | `#000000` | near-black canvas |
| Panel tone | `#1d1d1d` | dark gray card surface |
| Primary accent | `#4FBCC7` | teal-cyan — borders, titles, highlights |
| Secondary accent | `#155763` | dark teal — dim lines, dividers |
| Text primary | `#C9D1D0` | bright gray-white |
| Text secondary | `#626A6A` | dim gray |
| Success | `#1FE796` | bright green — GO button, positive status |
| Warn | `#F5B52D` | amber — warning icons |
| Error | `#F04A3E` | red — error/danger |
| Glow | `#4FBCC7` | subtle teal neon |

## Border Language

- **Frame**: thin glowing teal-cyan line segments with **chamfered/angled cut corners** (sci-fi bracket style), 1px, dark teal `#155763` base + subtle `#4FBCC7` glow. NOT a closed rectangle.
- **Cards**: each step card / panel carries a thin glowing teal-cyan outline, near-rectangle but with chamfered/angled cut corners — partial segments + corner brackets, not closed boxes. 1px, `#36B7C5`, subtle glow, 0px radius.
- **Dividers**: thin dark-teal 1px separators between grouped rows; low contrast, no glow.
- **Inputs**: none in the reference; composer inherits the teal card line language.
- **Active indicators**: brighter teal-cyan lines with moderate glow; the bright green GO button is the primary action accent with strong glow.

## Layout & Key Elements

- **Top bar**: horizontal numbered step/progress navigation (1-6).
- **Left bar**: CHECKLIST status panel with bars + bright green circular GO button.
- **Center**: 2x2 grid of equipment step cards — STEP 1 BOOTS, STEP 2 HAT, STEP 3 GLOVES, STEP 4 HELMET.
- **Right bar**: WARNING panel — alert rows with amber icons.
- **Bottom bar**: circular gauges, tick rings, status readouts.

## Widget Reconciliation

| Reference widget | eDEX slot | Match |
|------------------|-----------|-------|
| CHECKLIST | `processes` | partial |
| WARNING | `traffic` | partial |
| GAUGES | `cpu` | partial |
| **ARMOR STEPS** (2x2 STEP cards) | — | **no counterpart** |

**Featured widget**: ARMOR STEPS — the 2x2 equipment step-card grid (BOOTS/HAT/GLOVES/HELMET), the signature element of the reference. It replaces the `WORLD VIEW` globe slot in the right bar.
