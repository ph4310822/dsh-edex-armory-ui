# Changelog

All notable changes to **dsh-edex-armory-ui**.

## [0.1.0] - 2026-08-28

### Added
- **ARMORY theme** from the SPACECORPS ARMORY reference (`images (4).jpeg`):
  teal-cyan `#4fbcc7` accent on near-black `#000000` canvas with `#1d1d1d`
  panel surfaces; chamfered corner-bracket card frames (1px, subtle neon glow).
- **Featured ARMOR STEPS widget** replacing the WORLD VIEW globe: a 2×2 grid of
  equipment step cards (STEP 1 BOOTS / STEP 2 HAT / STEP 3 GLOVES / STEP 4
  HELMET) with SVG silhouettes, blinking status dot, and a pulsing green GO.
- **GAUGES widget** (left bar, replaces CPU): circular CPU/MEM ring meters with
  tick-row readouts.
- **CHECKLIST widget** (left bar, replaces processes): memory/CPU/swap status
  bars + bright green GO action, fed by live panel telemetry.
- **WARNING widget** (right bar, replaces traffic): amber-icon alert feed over
  live link state (state/ping/interface/signal).
- Corner-bracket card chrome on every `WidgetSection` plus a center
  "ARMORY WORKSPACE" title-bar frame over the original UI.
- Animated preview (`preview.gif`) and static screenshot in the README.

### Changed
- Workspace background tokens match the `#1d1d1d` shell panel surface so the
  original UI reads as one surface with the themed bars.

### Notes
- npm packages staged at `0.1.0`: `@danielng23/dsh-edex-armory-ui` +
  `dsh-armory-client-ui-edex` + `dsh-armory-client-ui-theme-terminal` +
  `dsh-armory-host-system-metrics` (registry 429 rate limit may block the
  publish step; retried on the next round).
