import { useMemo } from 'react'
import { MODELS, YEAR_MIN, YEAR_MAX } from '../data/models.js'
import { isModelVisible } from '../lib/filter.js'
import { familyColor } from '../theme.js'
import { useShallow } from 'zustand/react/shallow'
import { useVizStore } from '../store/useVizStore.js'

export function Timeline() {
  const selectedId = useVizStore((s) => s.selectedId)
  const select = useVizStore((s) => s.select)
  const filterState = useVizStore(
    useShallow((s) => ({
      activeFamilies: s.activeFamilies,
      activeOrgs: s.activeOrgs,
      query: s.query,
    })),
  )

  const years = useMemo(
    () => Array.from({ length: YEAR_MAX - YEAR_MIN + 1 }, (_, i) => YEAR_MIN + i),
    [],
  )

  return (
    <div className="h-full overflow-auto px-4 py-3 md:px-6">
      <div className="flex min-w-max gap-3 pb-2">
        {years.map((year) => {
          const models = MODELS.filter((m) => m.year === year)
          const hasActive = models.some((m) => isModelVisible(m, filterState))
          return (
            <div key={year} className="flex w-[140px] shrink-0 flex-col">
              <div
                className={`mb-2.5 flex items-baseline gap-2 border-b-2 pb-1 ${
                  hasActive ? 'border-ink/15' : 'border-ink/5'
                }`}
              >
                <span className="font-display text-xl font-extrabold leading-none">{year}</span>
              </div>
              <div className="flex flex-col gap-2">
                {models.length === 0 && (
                  <div className="rounded-lg border border-dashed border-ink/8 py-5 text-center text-[10px] text-ink-soft/30">
                    —
                  </div>
                )}
                {models.map((m) => {
                  const visible = isModelVisible(m, filterState)
                  const color = familyColor(m.family)
                  const isSel = selectedId === m.id
                  const dimmed = !visible || (selectedId != null && !isSel)
                  return (
                    <button
                      key={m.id}
                      onClick={() => select(m.id)}
                      className="group relative overflow-hidden rounded-lg border-2 bg-white px-2.5 py-2 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                      style={{
                        borderColor: isSel ? color : `${color}40`,
                        background: isSel ? color : '#ffffff',
                        boxShadow: isSel ? `0 8px 18px -8px ${color}` : 'none',
                        opacity: dimmed ? 0.22 : 1,
                      }}
                    >
                      <span
                        className="absolute inset-y-0 left-0 w-1"
                        style={{ background: isSel ? 'rgba(255,255,255,0.6)' : color }}
                      />
                      <div
                        className={`pl-1.5 text-[13px] font-extrabold leading-tight ${
                          m.aux ? 'italic' : ''
                        }`}
                        style={{ color: isSel ? '#ffffff' : undefined }}
                      >
                        {m.name}
                      </div>
                      <div
                        className="pl-1.5 text-[10px] font-medium"
                        style={{
                          color: isSel ? 'rgba(255,255,255,0.85)' : '#6b6b75',
                        }}
                      >
                        {m.org}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
