/**
 * Right bar: a vertical stack of swappable widgets — interface status, the
 * ARMOR STEPS featured grid (replaces the world-view globe), and the WARNING
 * panel (reference-styled traffic slot). The composition lives in the
 * RIGHT_WIDGETS registry below: add, remove, or reorder a widget by editing
 * one line (its implementation lives in its own folder under widgets/), and
 * every section shares the same chrome via WidgetSection.
 */
import type { RightWidgetHooks, RightWidgetSlot } from '../widgets/types.ts'
import { WidgetSection } from '../widgets/WidgetSection.tsx'
import { ArmorStepsWidget } from './widgets/ArmorStepsWidget.tsx'
import { NetworkStatusWidget } from './widgets/NetworkStatusWidget.tsx'
import { WarningWidget } from './widgets/WarningWidget.tsx'
import css from './RightBar.module.css'

/** The right panel's widget composition (top to bottom). */
const RIGHT_WIDGETS: RightWidgetSlot[] = [
  { id: 'network-status', title: 'NETWORK STATUS', Component: NetworkStatusWidget },
  // The reference's featured widget: the 2×2 ARMOR STEPS grid (replaces the
  // WORLD VIEW globe slot).
  { id: 'globe', title: 'ARMOR STEPS', Component: ArmorStepsWidget },
  // Flex-fills the bar's leftover height (screen − bottom panel − other sections).
  { id: 'traffic', title: 'WARNING', fill: true, Component: WarningWidget },
]

/** The right column content (rendered inside the eDEX shell's right bar). */
export function RightBar({ useNetwork, color }: RightWidgetHooks) {
  return (
    <div className={css.panel} data-testid="edex-right-bar">
      {RIGHT_WIDGETS.map(widget => (
        <WidgetSection key={widget.id} slot={widget}>
          <widget.Component useNetwork={useNetwork} color={color} />
        </WidgetSection>
      ))}
    </div>
  )
}