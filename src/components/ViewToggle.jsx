import { useIsMobile } from '../lib/useMediaQuery.js'
import { useVizStore } from '../store/useVizStore.js'

const OPTIONS = [
  { value: 'timeline', label: '타임라인' },
  { value: 'graph', label: '계보도' },
]

const OPTIONS_DESKTOP = [
  { value: 'timeline', label: '타임라인' },
  { value: 'both', label: '동시' },
  { value: 'graph', label: '계보도' },
]

export function ViewToggle() {
  const isMobile = useIsMobile()
  const view = useVizStore((s) => s.view)
  const setView = useVizStore((s) => s.setView)
  const options = isMobile ? OPTIONS : OPTIONS_DESKTOP

  return (
    <div className="inline-flex shrink-0 rounded-full border-2 border-ink/10 bg-white p-0.5 shadow-sm">
      {options.map((o) => {
        const active = view === o.value
        return (
          <button
            key={o.value}
            onClick={() => setView(o.value)}
            aria-pressed={active}
            className={`rounded-full px-3 py-1 text-xs font-bold transition-colors md:text-[13px] ${
              active ? 'bg-ink text-paper' : 'text-ink-soft hover:text-ink'
            }`}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
