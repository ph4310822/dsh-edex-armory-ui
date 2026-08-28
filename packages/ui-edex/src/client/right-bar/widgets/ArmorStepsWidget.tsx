/**
 * ARMOR STEPS widget (featured): the reference's 2×2 equipment step-card grid
 * (STEP 1 BOOTS, STEP 2 HAT, STEP 3 GLOVES, STEP 4 HELMET) — the signature
 * element of the SPACECORPS ARMORY reference. Each card carries the reference's
 * chamfered corner-bracket chrome (thin teal brackets + subtle glow) and an
 * equipment silhouette; the active step's status dot blinks and the GO button
 * pulses, matching the HUD's "suit up" flow.
 */
import type { RightWidgetHooks } from '../../widgets/types.ts'
import css from './ArmorStepsWidget.module.css'

/** Equipment step cards (in reference order). */
const STEPS: readonly { step: string; name: string; body: string }[] = [
  { step: 'STEP 1', name: 'BOOTS', body: 'boot' },
  { step: 'STEP 2', name: 'HAT', body: 'hat' },
  { step: 'STEP 3', name: 'GLOVES', body: 'gloves' },
  { step: 'STEP 4', name: 'HELMET', body: 'helmet' },
]

/** Simple equipment silhouette glyphs in the theme accent. */
function Silhouette({ kind }: { kind: string }) {
  switch (kind) {
    case 'boot':
      return (
        <svg viewBox="0 0 48 32" className={css.sil} aria-hidden="true">
          <path d="M6 26h22v-4H10l-2-4h20v-8c0-4 4-6 8-6h6v-2h-6c-6 0-12 3-12 10v10H6z" fill="currentColor" opacity="0.85" />
        </svg>
      )
    case 'hat':
      return (
        <svg viewBox="0 0 48 32" className={css.sil} aria-hidden="true">
          <path d="M24 4c-8 0-14 5-16 14h32C38 9 32 4 24 4zM8 22h32v2H8zM12 26h24v2H12z" fill="currentColor" opacity="0.85" />
        </svg>
      )
    case 'gloves':
      return (
        <svg viewBox="0 0 48 32" className={css.sil} aria-hidden="true">
          <path d="M8 26h18v-2h4v2h10v-6c0-4-3-6-7-6h-2v-2c0-4-3-6-7-6-2 0-4 1-5 3-2-1-4-1-6-1v4c3 0 4 1 4 3v4H8z" fill="currentColor" opacity="0.85" />
        </svg>
      )
    default: // helmet
      return (
        <svg viewBox="0 0 48 32" className={css.sil} aria-hidden="true">
          <path d="M12 18h24c-1-8-5-12-12-12S13 10 12 18zM6 22h36v2H6zM10 26h28v2H10z" fill="currentColor" opacity="0.85" />
        </svg>
      )
  }
}

/** One step card: corner-bracket chrome, STEP label, equipment name, silhouette, status dot. */
function StepCard({ step, name, body, active }: { step: string; name: string; body: string; active: boolean }) {
  return (
    <div className={`${css.card}${active ? ` ${css.active}` : ''}`} data-armory-step={name.toLowerCase()}>
      <div className={css.cardHead}>
        <span className={css.stepLabel}>{step}</span>
        <span className={`${css.dot}${active ? ` ${css.dotOn}` : ''}`} aria-hidden="true" />
      </div>
      <div className={css.cardBody}>
        <Silhouette kind={body} />
      </div>
      <div className={css.cardName}>{name}</div>
    </div>
  )
}

/** ARMOR STEPS widget: the 2×2 equipment step grid + GO action. */
export function ArmorStepsWidget(_props: RightWidgetHooks) {
  return (
    <div className={css.grid} data-testid="edex-armor-steps">
      {STEPS.map((step, index) => (
        <StepCard key={step.name} step={step.step} name={step.name} body={step.body} active={index === 0} />
      ))}
      <div className={css.goBar}>
        <span className={css.goLabel}>SUIT-UP SEQUENCE</span>
        <button type="button" className={css.go} data-armory-go>GO</button>
      </div>
    </div>
  )
}
