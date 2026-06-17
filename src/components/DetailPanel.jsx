import { AnimatePresence, motion } from 'framer-motion'
import { MODELS_BY_ID } from '../data/models.js'
import { familyColor, FAMILY_LABELS } from '../theme.js'
import { useVizStore } from '../store/useVizStore.js'

function Field({ label, value }) {
  const unset = !value || value === '미지정' || value === '—'
  return (
    <div className="grid grid-cols-[84px_1fr] gap-2 border-b border-ink/6 py-1.5 text-[12px] last:border-0">
      <dt className="font-bold text-ink-soft/70">{label}</dt>
      <dd className={unset ? 'text-ink-soft/40' : 'text-ink'}>{unset ? '미지정' : value}</dd>
    </div>
  )
}

export function DetailPanel() {
  const selectedId = useVizStore((s) => s.selectedId)
  const clear = useVizStore((s) => s.clearSelect)
  const model = selectedId ? MODELS_BY_ID[selectedId] : null

  return (
    <AnimatePresence mode="wait">
      {model && (
        <motion.aside
          key={model.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          className="flex h-full flex-col overflow-y-auto border-l-2 border-ink/10 bg-white"
        >
          <div
            className="px-5 py-4"
            style={{ background: familyColor(model.family), color: '#ffffff' }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-80">
                  {FAMILY_LABELS[model.family]}
                  {model.aux ? ' · 보조 노드' : ''}
                </div>
                <h2 className="font-display text-2xl font-extrabold leading-tight">
                  {model.name}
                </h2>
                <div className="mt-0.5 text-[12px] font-semibold opacity-90">
                  {model.year} · {model.org}
                </div>
              </div>
              <button
                onClick={clear}
                className="shrink-0 rounded-full bg-white/25 px-2 py-0.5 text-sm leading-none hover:bg-white/40"
                aria-label="닫기"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="flex-1 px-5 py-4">
            <p className="mb-4 text-[13px] leading-relaxed text-ink">{model.summary}</p>

            <div className="mb-5 rounded-xl border-2 border-ink/8 bg-paper/70 px-3 py-1">
              <Field label="아키텍처" value={model.architecture} />
              <Field label="파라미터" value={model.params} />
              <Field label="토크나이저" value={model.tokenizer} />
              <Field label="학습 데이터" value={model.data} />
              <Field label="컨텍스트" value={model.context} />
            </div>

            <div className="mb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-ink-soft/60">
              핵심 기여
            </div>
            <p className="mb-5 text-[12px] leading-relaxed text-ink">{model.contribution}</p>

            {model.links?.length > 0 && (
              <>
                <div className="mb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-ink-soft/60">
                  원문 · 공식 문서
                </div>
                <ul className="flex flex-col gap-1">
                  {model.links.map((l) => (
                    <li key={l}>
                      <a
                        href={l}
                        target="_blank"
                        rel="noreferrer"
                        className="break-all text-[11px] font-semibold text-[#2563eb] hover:underline"
                      >
                        {l.replace(/^https?:\/\//, '')} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
