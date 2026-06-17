import { useVizStore } from '../store/useVizStore.js'
import { ViewToggle } from './ViewToggle.jsx'

export function Header() {
  const query = useVizStore((s) => s.query)
  const setQuery = useVizStore((s) => s.setQuery)

  return (
    <header className="flex flex-col gap-3 border-b-2 border-ink/10 bg-paper/80 px-5 py-4 backdrop-blur md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold leading-none tracking-tight md:text-3xl">
            LLM 모델 계보
            <span className="ml-2 align-middle text-xs font-bold text-ink-soft">
              2017 — 2026
            </span>
          </h1>
          <p className="mt-1 text-[12px] text-ink-soft">
            대형언어모델의 연대기와 영향 관계를 인터랙티브로 탐색하세요.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative">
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
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="모델·개발사·연도 검색"
              className="w-56 rounded-full border-2 border-ink/10 bg-white py-1.5 pl-8 pr-7 text-sm font-medium outline-none transition-colors placeholder:text-ink-soft/50 focus:border-ink/30 md:w-64"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-soft/60 hover:text-ink"
                aria-label="검색어 지우기"
              >
                ✕
              </button>
            )}
          </div>
          <ViewToggle />
        </div>
      </div>
    </header>
  )
}
