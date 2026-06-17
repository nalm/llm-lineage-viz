import { Header } from './components/Header.jsx'
import { FilterBar } from './components/FilterBar.jsx'
import { Timeline } from './components/Timeline.jsx'
import { LineageGraph } from './components/LineageGraph.jsx'
import { DetailPanel } from './components/DetailPanel.jsx'
import { Legend } from './components/Legend.jsx'
import { useVizStore } from './store/useVizStore.js'

function SectionLabel({ children }) {
  return (
    <div className="shrink-0 px-5 pt-2.5 text-[10px] font-extrabold uppercase tracking-wider text-ink-soft/60 md:px-8">
      {children}
    </div>
  )
}

export default function App() {
  const view = useVizStore((s) => s.view)
  const selectedId = useVizStore((s) => s.selectedId)
  const clearSelect = useVizStore((s) => s.clearSelect)

  const showTimeline = view === 'both' || view === 'timeline'
  const showGraph = view === 'both' || view === 'graph'

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-paper text-ink">
      <Header />

      <div className="shrink-0 border-b-2 border-ink/10 bg-white/50 px-5 py-3 md:px-8">
        <FilterBar />
      </div>

      <div className="flex min-h-0 flex-1">
        <main className="flex min-w-0 flex-1 flex-col">
          {showTimeline && (
            <section
              className={`flex min-h-0 flex-col ${
                view === 'both' ? 'flex-1 border-b-2 border-ink/10' : 'flex-1'
              }`}
            >
              <SectionLabel>연대기 타임라인</SectionLabel>
              <div className="min-h-0 flex-1">
                <Timeline />
              </div>
            </section>
          )}
          {showGraph && (
            <section className="flex min-h-0 flex-1 flex-col">
              <SectionLabel>계보도 — 클릭하면 계보가 하이라이트됩니다</SectionLabel>
              <div className="min-h-0 flex-1">
                <LineageGraph />
              </div>
            </section>
          )}
        </main>

        {/* 데스크톱: 우측 고정 패널 */}
        {selectedId && (
          <aside className="hidden w-[340px] shrink-0 md:block">
            <DetailPanel />
          </aside>
        )}
      </div>

      {/* 모바일: 오버레이 패널 */}
      {selectedId && (
        <div
          className="fixed inset-0 z-30 bg-black/30 md:hidden"
          onClick={clearSelect}
        >
          <div
            className="absolute right-0 top-0 h-full w-[88%] max-w-[360px] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <DetailPanel />
          </div>
        </div>
      )}

      <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t-2 border-ink/10 bg-white/50 px-5 py-2.5 md:px-8">
        <Legend />
        <span className="text-[10px] text-ink-soft/60">
          출처: deep-research-report.md 기반 · 공식 문서에 없는 값은 미지정
        </span>
      </footer>
    </div>
  )
}
