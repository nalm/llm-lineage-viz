import { useEffect } from 'react'
import { Header } from './components/Header.jsx'
import { FilterBar } from './components/FilterBar.jsx'
import { Timeline } from './components/Timeline.jsx'
import { LineageGraph } from './components/LineageGraph.jsx'
import { DetailPanel } from './components/DetailPanel.jsx'
import { Legend } from './components/Legend.jsx'
import { useVizStore } from './store/useVizStore.js'
import { useIsMobile } from './lib/useMediaQuery.js'

function SectionLabel({ children }) {
  return (
    <div className="shrink-0 px-3 pt-2.5 text-[10px] font-extrabold uppercase tracking-wider text-ink-soft/60 md:px-8">
      {children}
    </div>
  )
}

export default function App() {
  const view = useVizStore((s) => s.view)
  const setView = useVizStore((s) => s.setView)
  const selectedId = useVizStore((s) => s.selectedId)
  const clearSelect = useVizStore((s) => s.clearSelect)
  const isMobile = useIsMobile()

  // 모바일에서는 '동시 보기' 대신 단일 뷰로 강제 (화면이 너무 쪼개짐 방지)
  useEffect(() => {
    if (isMobile && view === 'both') setView('graph')
  }, [isMobile, view, setView])

  const showTimeline = view === 'timeline' || (view === 'both' && !isMobile)
  const showGraph = view === 'graph' || (view === 'both' && !isMobile)

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-paper text-ink">
      <Header />

      <div className="shrink-0 border-b-2 border-ink/10 bg-white/50 px-3 py-2.5 md:px-8 md:py-3">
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

        {selectedId && (
          <aside className="hidden w-[340px] shrink-0 md:block">
            <DetailPanel />
          </aside>
        )}
      </div>

      {/* 모바일: 사이드 패널 오버레이 */}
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

      <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t-2 border-ink/10 bg-white/50 px-3 py-2 md:px-8 md:py-2.5">
        <Legend />
        <span className="hidden text-[10px] text-ink-soft/60 sm:inline">
          출처: deep-research-report.md 기반 · 공식 문서에 없는 값은 미지정
        </span>
      </footer>
    </div>
  )
}
