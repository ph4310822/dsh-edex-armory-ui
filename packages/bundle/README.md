# @danielng23/dsh-edex-armory-ui

**DeepSeek Harness eDEX-UI shell plugin — ARMORY theme** — a terminal-inspired
overlay for the DSH web GUI themed after the SPACECORPS ARMORY equipment
suit-up HUD: teal-cyan `#4fbcc7` accent on near-black surfaces, chamfered
corner-bracket card frames, and a bright green GO action.

![dsh-edex-armory-ui screenshot](screenshot.png)

## Features

- **Left bar** — system overview: clock/specs, **GAUGES** (circular CPU/MEM
  ring meters), and **CHECKLIST** (status bars + green GO)
- **Right bar** — network status, the featured **ARMOR STEPS** 2×2 step-card
  grid (BOOTS / HAT / GLOVES / HELMET), and a **WARNING** amber alert feed
- **Bottom-left** — filesystem browser: directory listing, file preview,
  storage bar, with folder/file SVG icons in the theme teal
- **Bottom-right** — file preview pane (text, code, images) and a real host
  terminal
- **Terminal-styled composer** — flattened input capsule, teal block caret,
  and a `~/<workspace>` path prompt at the left edge of the input area
- **Workspace-follow** — the dir panel and prompt track the active
  conversation's workspace
- **ARMORY skin** — token overrides recolour the entire original UI to the
  teal-cyan ARMORY palette, without touching the user's theme preference

## Installation

From the harness checkout:

```sh
pnpm dsh plugin --profile web add @danielng23/dsh-edex-armory-ui
```

## Packages

| Package | Host/Client | Description |
|---|---|---|
| `@danielng23/dsh-edex-armory-ui` | — | Installable bundle (`cordis.patch.yml`) |
| `@danielng23/dsh-armory-client-ui-edex` | client | The eDEX shell frame and all panels |
| `@danielng23/dsh-armory-client-ui-theme-terminal` | client | Appearance → Terminal theme row |
| `@danielng23/dsh-armory-host-system-metrics` | host | System telemetry RPC endpoints |

## License

MIT
