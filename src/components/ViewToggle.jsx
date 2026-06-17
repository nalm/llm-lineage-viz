import { useVizStore } from '../store/useVizStore.js'

const OPTIONS = [
  { value: 'timeline', label: '타임라인' },
  { value: 'both', label: '동시 보기' },
  { value: 'graph', label: '계보도' },
]

export function ViewToggle() {
  const view = useVizStore((s) => s.view)
  const setView = useVizStore((s) => s.setView)

  return (
    <div className="inline-flex rounded-full border-2 border-ink/10 bg-white p-0.5 shadow-sm">
      {OPTIONS.map((o) => {
        const active = view === o.value
        return (
          <button
            key={o.value}
            onClick={() => setView(o.value)}
            className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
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
