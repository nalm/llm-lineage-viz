import { FILTERABLE_FAMILIES, FAMILY_COLORS, FAMILY_LABELS } from '../theme.js'
import { ALL_ORGS, useVizStore } from '../store/useVizStore.js'

function Chip({ active, color, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-full border-2 px-2.5 py-1 text-[11px] font-bold transition-all"
      style={{
        borderColor: active ? color : 'rgba(22,22,26,0.12)',
        background: active ? color : '#ffffff',
        color: active ? '#ffffff' : '#5b5b66',
        opacity: active ? 1 : 0.55,
      }}
    >
      <span
        className="inline-block h-2 w-2 rounded-full"
        style={{ background: active ? '#ffffff' : color }}
      />
      {label}
    </button>
  )
}

export function FilterBar() {
  const activeFamilies = useVizStore((s) => s.activeFamilies)
  const activeOrgs = useVizStore((s) => s.activeOrgs)
  const toggleFamily = useVizStore((s) => s.toggleFamily)
  const toggleOrg = useVizStore((s) => s.toggleOrg)
  const resetFilters = useVizStore((s) => s.resetFilters)

  const allFamiliesOn = activeFamilies.length === FILTERABLE_FAMILIES.length
  const allOrgsOn = activeOrgs.length === ALL_ORGS.length
  const dirty = !allFamiliesOn || !allOrgsOn

  return (
    <div className="flex flex-col gap-2">
      {/* 계열 필터 */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[10px] font-extrabold uppercase tracking-wider text-ink-soft/70">
          계열
        </span>
        {FILTERABLE_FAMILIES.map((f) => (
          <Chip
            key={f}
            active={activeFamilies.includes(f)}
            color={FAMILY_COLORS[f]}
            label={FAMILY_LABELS[f]}
            onClick={() => toggleFamily(f)}
          />
        ))}
      </div>

      {/* 개발사 필터 */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[10px] font-extrabold uppercase tracking-wider text-ink-soft/70">
          개발사
        </span>
        {ALL_ORGS.map((o) => (
          <Chip
            key={o}
            active={activeOrgs.includes(o)}
            color="#16161a"
            label={o}
            onClick={() => toggleOrg(o)}
          />
        ))}
        {dirty && (
          <button
            onClick={resetFilters}
            className="ml-1 rounded-full px-2 py-1 text-[11px] font-bold text-[#d6409f] underline-offset-2 hover:underline"
          >
            초기화
          </button>
        )}
      </div>
    </div>
  )
}
