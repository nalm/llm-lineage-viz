import { useState } from 'react'
import { FILTERABLE_FAMILIES, FAMILY_COLORS, FAMILY_LABELS } from '../theme.js'
import { ALL_ORGS, useVizStore } from '../store/useVizStore.js'
import { useIsMobile } from '../lib/useMediaQuery.js'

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

function ChipsContent({ activeFamilies, activeOrgs, toggleFamily, toggleOrg }) {
  return (
    <>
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
      <div className="mt-2 flex flex-wrap items-center gap-1.5 md:mt-1">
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
      </div>
    </>
  )
}

export function FilterBar() {
  const isMobile = useIsMobile()
  const activeFamilies = useVizStore((s) => s.activeFamilies)
  const activeOrgs = useVizStore((s) => s.activeOrgs)
  const toggleFamily = useVizStore((s) => s.toggleFamily)
  const toggleOrg = useVizStore((s) => s.toggleOrg)
  const resetFilters = useVizStore((s) => s.resetFilters)
  const [open, setOpen] = useState(false)

  const allFamiliesOn = activeFamilies.length === FILTERABLE_FAMILIES.length
  const allOrgsOn = activeOrgs.length === ALL_ORGS.length
  const dirty = !allFamiliesOn || !allOrgsOn

  // 모바일: 필터를 접어두고 버튼으로 펼침 (세로 공간 절약)
  if (isMobile) {
    return (
      <div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink/15 bg-white px-3 py-1.5 text-xs font-bold active:scale-95"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
            </svg>
            필터
            {dirty && (
              <span className="ml-0.5 rounded-full bg-[#d6409f] px-1.5 text-[9px] leading-4 text-white">
                켜짐
              </span>
            )}
            <span className="ml-0.5 text-[9px]">{open ? '▲' : '▼'}</span>
          </button>
          {dirty && (
            <button
              onClick={resetFilters}
              className="text-[11px] font-bold text-[#d6409f] active:scale-95"
            >
              초기화
            </button>
          )}
        </div>
        {open && (
          <div className="mt-2.5 border-t border-ink/10 pt-2.5">
            <ChipsContent
              activeFamilies={activeFamilies}
              activeOrgs={activeOrgs}
              toggleFamily={toggleFamily}
              toggleOrg={toggleOrg}
            />
          </div>
        )}
      </div>
    )
  }

  // 데스크톱: 항상 펼쳐진 칩
  return (
    <ChipsContent
      activeFamilies={activeFamilies}
      activeOrgs={activeOrgs}
      toggleFamily={toggleFamily}
      toggleOrg={toggleOrg}
    />
  )
}
