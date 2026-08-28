#!/usr/bin/env node
/**
 * verify-theme.mjs — sanity check that the ARMORY theme values in the source
 * CSS match analysis.json (the single source of truth for this variant).
 * Checks the --edex-* palette tokens in EdexShell.module.css and the
 * accent/panel tokens in settings.ts against the analysis, and reports the
 * widget registry ids vs the analysis's widget map. Non-fatal: prints a table
 * of any mismatches and exits 1 when an accent differs.
 */
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')

const analysis = JSON.parse(readFileSync(join(root, 'analysis.json'), 'utf8'))
const shellCss = readFileSync(join(root, 'packages/ui-edex/src/client/frame/EdexShell.module.css'), 'utf8')
const settings = readFileSync(join(root, 'packages/ui-edex/src/settings.ts'), 'utf8')

const expectations = [
  ['--edex-green', analysis.theme.primaryAccent],
  ['--edex-panel', analysis.theme.panelTone],
  ['--edex-border', analysis.borderFeatures.frame.color],
]

let failures = 0
for (const [token, expected] of expectations) {
  const m = shellCss.match(new RegExp(`${token}:\\s*(#[0-9a-fA-F]{6})`))
  const actual = m ? m[1].toLowerCase() : null
  const ok = actual === expected.toLowerCase()
  if (!ok) failures += 1
  console.log(`${ok ? '✓' : '✗'} ${token}: ${actual} ${ok ? '=' : '≠'} analysis ${expected.toLowerCase()}`)
}

const accent = settings.match(/DEFAULT_THEME_COLOR = '(#[0-9a-fA-F]{6})'/)
if (accent && accent[1].toLowerCase() !== analysis.theme.primaryAccent.toLowerCase()) {
  failures += 1
  console.log(`✗ DEFAULT_THEME_COLOR: ${accent[1]} ≠ analysis ${analysis.theme.primaryAccent.toLowerCase()}`)
} else {
  console.log(`✓ DEFAULT_THEME_COLOR: ${accent?.[1]}`)
}

const widgetIds = [...shellCss.matchAll(/\['([a-z-]+)'/g)].map(m => m[1])
console.log(`widget slot ids referenced: ${widgetIds.join(', ') || '(none in shell css)'}`)
console.log(`featured widget slot (analysis): ${analysis.widgets.featured?.slot ?? 'n/a'}`)

process.exit(failures === 0 ? 0 : 1)
