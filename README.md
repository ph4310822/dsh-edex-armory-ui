# dsh-edex-armory-ui

**DeepSeek Harness eDEX-UI shell plugin — ARMORY theme** — a terminal-inspired
eDEX-UI overlay for the DSH web GUI, themed after the *SPACECORPS ARMORY*
equipment suit-up HUD: dark near-black surfaces with a teal-cyan `#4fbcc7`
accent, chamfered corner-bracket card frames with a subtle neon glow, and a
bright green GO action.

![theme preview](preview.gif)

![dsh-edex-armory-ui screenshot](screenshot.png)

## Features

- **Left bar** — system overview: clock/specs, **GAUGES** (circular CPU/MEM
  ring meters with tick-row readouts), and **CHECKLIST** (memory/CPU/swap
  status bars + bright green GO button)
- **Right bar** — network status, the featured **ARMOR STEPS** widget (a 2×2
  grid of equipment step cards — STEP 1 BOOTS / STEP 2 HAT / STEP 3 GLOVES /
  STEP 4 HELMET — each with a corner-bracket frame, equipment silhouette, and
  a blinking status dot), and a **WARNING** panel (amber-icon alert rows over
  live link state)
- **Bottom panel** — filesystem browser, file preview/editor, and a real host
  terminal (`systemMetrics.runCommand`), sharing the same corner-bracket card
  chrome
- **Terminal-styled composer** — flattened input capsule, teal block caret,
  and a `~/<workspace>` path prompt at the left edge of the input area
- **Workspace-follow** — the dir panel and prompt track the active
  conversation's workspace
- **ARMORY skin** — token overrides recolour the entire original UI:
  teal-cyan accent, `#1d1d1d` panel surface, chamfered corner-bracket borders
  with subtle `#4fbcc7` glow

## Theme

| Token | Value |
|---|---|
| Accent | `#4fbcc7` |
| Background | `#000000` |
| Panel surface | `#1d1d1d` |
| Border | `#155763` |
| Success / GO | `#1fe796` |
| Warn | `#f5b52d` |
| Error | `#f04a3e` |

Border language: thin teal-cyan corner brackets at each card's corners
(partial segments, not closed rectangles), 0px radius, subtle neon glow —
faithful to the reference's chamfered HUD frames.

## Installation

The plugin is published to npm as `@danielng23/dsh-edex-armory-ui`. From the
harness checkout:

```sh
pnpm dsh plugin --profile web add @danielng23/dsh-edex-armory-ui
pnpm dsh web   # serves the ARMORY-themed shell over the default GUI
```

To run the local checkout instead of the npm release (for development), add
the bundle with a `file:` path — its dependency specs link the local
sub-packages:

```sh
pnpm dsh plugin --profile web add file:/path/to/dsh-edex-armory-ui/packages/bundle
```

See [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md) for the full build, install,
and iteration workflow, and [WIDGETS.md](WIDGETS.md) for the shell-bar widget
architecture. The palette and border-language mapping is documented in
[THEME.md](THEME.md), the reference analysis in `analysis.json` / `analysis.md`,
and the project history in [CHANGELOG.md](CHANGELOG.md).

## Packages

| Package | Host/Client | Description |
|---|---|---|
| `packages/bundle` | — | Installable bundle (`cordis.patch.yml`) |
| `packages/ui-edex` | client | The eDEX shell frame and all panels (ARMORY theme) |
| `packages/ui-theme-terminal` | client | Appearance → Terminal theme row |
| `packages/host/system-metrics` | host | System telemetry RPC + file read/write + `runCommand` shell execution |

## License

MIT