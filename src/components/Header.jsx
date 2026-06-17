import { useVizStore } from '../store/useVizStore.js'
import { ViewToggle } from './ViewToggle.jsx'

function SearchIcon() {
  return (
    <svg
      className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-soft/60"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3-3" strokeLinecap="round" />
    </svg>
  )
}

export function Header() {
  const query = useVizStore((s) => s.query)
  const setQuery = useVizStore((s) => s.setQuery)

  return (
    <header className="flex flex-wrap items-center justify-between gap-2.5 border-b-2 border-ink/10 bg-paper/80 px-3 py-2.5 backdrop-blur md:gap-4 md:px-8 md:py-4">
      <h1 className="order-1 min-w-0 truncate font-display text-lg font-extrabold leading-none tracking-tight md:text-3xl">
        LLM 모델 계보
        <span className="ml-2 align-middle text-[11px] font-bold text-ink-soft md:text-xs">
          2017 — 2026
        </span>
      </h1>

      <div className="relative order-3 w-full md:order-2 md:w-64">
        <SearchIcon />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="모델·개발사·연도 검색"
          className="w-full rounded-full border-2 border-ink/10 bg-white py-2 pl-8 pr-7 text-sm font-medium outline-none transition-colors placeholder:text-ink-soft/50 focus:border-ink/30"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-soft/60 hover:text-ink"
            aria-label="검색어 지우기"
          >
            ✕
          </button>
        )}
      </div>

      <div className="order-2 md:order-3">
        <ViewToggle />
      </div>
    </header>
  )
}
