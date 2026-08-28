# Contributing

Thanks for your interest in **dsh-edex-armory-ui** — a themed eDEX-UI shell
variant for the DeepSeek Harness web GUI.

## Project layout

- `packages/bundle` — the installable Cordis bundle (`cordis.patch.yml`)
- `packages/ui-edex` — the shell frame, bar registries, and all widgets
- `packages/ui-theme-terminal` — the Appearance → Terminal theme row
- `packages/host/system-metrics` — system telemetry RPC + file/terminal host

## Widgets

Each shell bar is a registry of swappable widget slots; a widget owns its
component, its stylesheet, and the snapshot slices it renders. See
[WIDGETS.md](WIDGETS.md) for the registry contract and how to add/replace a
widget. This variant's theme values come from its `analysis.json` (ARMORY
palette + corner-bracket border language) — keep new widgets within that
palette and border treatment.

## Build & run

```sh
DSH_HARNESS=/path/to/deepseek-harness ./scripts/link-harness.sh
DSH_HARNESS=/path/to/deepseek-harness pnpm build
pnpm dsh plugin --profile web add file:./packages/bundle
pnpm dsh --profile web --port 3084
```

See [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md) for the full workflow.

## Checks before a PR

- `pnpm build` passes with zero type errors.
- The booted UI on 3084 shows zero console errors.
- The workspace (sidebar / conversation / composer) stays visible and
  unobstructed in the center region.
- New animations pass the runtime animation probe
  (`scripts/probe-animation.mjs`).

## License

MIT — see [LICENSE](LICENSE).
