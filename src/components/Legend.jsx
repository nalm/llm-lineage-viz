import { FILTERABLE_FAMILIES, FAMILY_COLORS, FAMILY_LABELS } from '../theme.js'

export function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
      {FILTERABLE_FAMILIES.map((f) => (
        <span key={f} className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-soft">
          <span
            className="inline-block h-2.5 w-2.5 rounded-[3px]"
            style={{ background: FAMILY_COLORS[f] }}
          />
          {FAMILY_LABELS[f]}
        </span>
      ))}
      <span className="ml-1 inline-flex items-center gap-2 text-[11px] font-semibold text-ink-soft">
        <span className="inline-block h-0 w-5 border-t-2 border-[#b8b4a8]" />
        직계
        <span className="inline-block h-0 w-5 border-t-2 border-dashed border-[#b8b4a8]" />
        영향
      </span>
    </div>
  )
}
