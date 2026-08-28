/**
 * GAUGES widget (replaces the cpu slot): the reference's circular meters and
 * tick rings — CPU and memory ring gauges with live telemetry, styled as
 * armory HUD instrument gauges.
 */
import type { LeftWidgetHooks } from '../../widgets/types.ts'
import css from './GaugesWidget.module.css'

/** Simple SVG ring gauge: a circular arc showing 0.0–1.0 ratio. */
function RingGauge({ ratio, label, value, size = 48 }: { ratio: number; label: string; value: string; size?: number }) {
  const r = size / 2 - 4
  const circ = 2 * Math.PI * r
  const filled = Math.min(1, Math.max(0, ratio)) * circ
  const cx = size / 2
  const cy = size / 2
  return (
    <div className={css.gauge}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className={css.ring} aria-hidden="true">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="color-mix(in srgb, var(--edex-dim) 30%, transparent)" strokeWidth="2" />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--edex-green)" strokeWidth="2" strokeDasharray={filled} strokeDashoffset={0} transform={`rotate(-90 ${cx} ${cy})`} opacity="0.9" />
      </svg>
      <div className={css.gaugeLabel}>{label}</div>
      <div className={css.gaugeValue}>{value}</div>
    </div>
  )
}

/** GAUGES widget: ring gauges + tick rings + mini status readouts. */
export function GaugesWidget({ usePanel }: LeftWidgetHooks) {
  const panel = usePanel(s => s)
  const cpuAvg = panel.cpuBusy.length > 0
    ? panel.cpuBusy.reduce((a, b) => a + b, 0) / panel.cpuBusy.length / 100
    : 0
  const memRatio = panel.memoryTotalGiB > 0 ? panel.memoryUsedGiB / panel.memoryTotalGiB : 0
  return (
    <div className={css.panel}>
      <div className={css.gauges}>
        <RingGauge ratio={cpuAvg} label="CPU" value={`${Math.round(cpuAvg * 100)}%`} />
        <RingGauge ratio={memRatio} label="MEM" value={`${Math.round(memRatio * 100)}%`} />
      </div>
      <div className={css.tickRow}>
        <span className={css.tick}>TEMP: {panel.thermalLevel === null ? '--' : `${Math.round(panel.thermalLevel)}°C`}</span>
        <span className={css.tick}>MIN: {Math.round(panel.cpuMin)}%</span>
        <span className={css.tick}>MAX: {Math.round(panel.cpuMax)}%</span>
      </div>
    </div>
  )
}