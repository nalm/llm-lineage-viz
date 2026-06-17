import { MODELS } from '../data/models.js'

// 검색어 매칭 — 이름·개발사·연도·계열·아키텍처·기여·요약에서 부분 일치
export function matchesQuery(model, query) {
  if (!query) return true
  const q = query.trim().toLowerCase()
  if (!q) return true
  const haystack = [
    model.name,
    model.org,
    String(model.year),
    model.family,
    model.architecture,
    model.contribution,
    model.summary,
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(q)
}

// 필터 상태를 받아 단일 모델의 표시 여부 판별
// root 계열(Transformer)은 계열/개발사 필터와 무관하게 표시(계보의 출발점)
export function isModelVisible(model, { activeFamilies, activeOrgs, query }) {
  if (!matchesQuery(model, query)) return false
  if (model.family === 'root') return true
  if (!activeFamilies.includes(model.family)) return false
  if (!activeOrgs.includes(model.org)) return false
  return true
}

// 필터링된 모델 목록
export function getVisibleModels(state) {
  return MODELS.filter((m) => isModelVisible(m, state))
}
