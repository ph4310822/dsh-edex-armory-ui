/**
 * CHECKLIST widget (replaces the processes slot): the reference's left
 * CHECKLIST panel — status rows with bars + the bright green GO button.
 * Keeps the panel hooks so the rows surface live telemetry (memory, CPU,
 * tasks), styled as an armory status checklist.
 */
import type { LeftWidgetHooks } from '../../widgets/types.ts'
import css from './ChecklistWidget.module.css'

/** Tiny segmented status bar (block style). */
function StatusBar({ ratio }: { ratio: number }) {
  const blocks = 12
  const filled = Math.round(Math.min(1, Math.max(0, ratio)) * blocks)
  return (
    <div className={css.bar} aria-hidden="true">
      {Array.from({ length: blocks }, (_, index) => (
        <span key={index} className={index < filled ? css.barOn : css.barOff} />
      ))}
    </div>
  )
}

/** CHECKLIST widget: status rows + GO action, fed by the panel snapshot. */
export function ChecklistWidget({ usePanel }: LeftWidgetHooks) {
  const panel = usePanel(s => s)
  const memRatio = panel.memoryTotalGiB > 0 ? panel.memoryUsedGiB / panel.memoryTotalGiB : 0
  const cpuAvg = panel.cpuBusy.length > 0
    ? panel.cpuBusy.reduce((a, b) => a + b, 0) / panel.cpuBusy.length / 100
    : 0
  const swapRatio = panel.swapTotalGiB > 0 ? panel.swapUsedGiB / panel.swapTotalGiB : 0
  const uptimeH = Math.floor(panel.uptimeSeconds / 3600)
  return (
    <div className={css.list}>
      <div className={css.row}><span className={css.key}>MEMORY</span><StatusBar ratio={memRatio} /><span className={css.val}>{Math.round(memRatio * 100)}%</span></div>
      <div className={css.row}><span className={css.key}>CPU</span><StatusBar ratio={cpuAvg} /><span className={css.val}>{Math.round(cpuAvg * 100)}%</span></div>
      <div className={css.row}><span className={css.key}>SWAP</span><StatusBar ratio={swapRatio} /><span className={css.val}>{Math.round(swapRatio * 100)}%</span></div>
      <div className={css.row}><span className={css.key}>UPTIME</span><span className={css.valWide}>{uptimeH}h</span></div>
      <div className={css.row}><span className={css.key}>TASKS</span><span className={css.valWide}>{panel.tasks}</span></div>
      <div className={css.goRow}>
        <span className={css.goLabel}>READY TO SUIT UP</span>
        <button type="button" className={css.go} data-checklist-go>GO</button>
      </div>
    </div>
  )
}
