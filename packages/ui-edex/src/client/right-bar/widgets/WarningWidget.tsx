/**
 * WARNING widget (replaces the traffic slot): the reference's warning panel —
 * a list of alert rows with amber icons. Keeps the network hooks so the rows
 * surface live link state (state, ping, IP), styled as an armory warning feed.
 */
import type { RightWidgetHooks } from '../../widgets/types.ts'
import css from './WarningWidget.module.css'

/** A warning row: amber icon + label + value. */
function WarningRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className={css.row}>
      <span className={css.icon} aria-hidden="true">{icon}</span>
      <span className={css.label}>{label}</span>
      <span className={css.value}>{value}</span>
    </div>
  )
}

/** WARNING widget: alert feed over the live network snapshot. */
export function WarningWidget({ useNetwork }: RightWidgetHooks) {
  const network = useNetwork(s => s)
  const ping = network.network.pingMs
  const pingText = ping === null ? '—' : `${ping.toFixed(0)} ms`
  const pingHigh = ping !== null && ping > 60
  const down = network.network.state === 'down' || network.network.state === 'disconnected'
  return (
    <div className={css.feed}>
      <WarningRow icon="⚠" label="LINK STATE" value={down ? 'CRITICAL' : network.network.state.toUpperCase()} />
      <WarningRow icon="⚠" label="PING" value={pingText} />
      <WarningRow icon="⚠" label="INTERFACE" value={network.network.interfaceName.toUpperCase()} />
      <WarningRow icon="⚠" label="SIGNAL" value={pingHigh ? 'UNSTABLE' : 'NOMINAL'} />
      <div className={css.foot}>ARMOR SYSTEMS CHECK</div>
    </div>
  )
}
