import { create } from 'zustand'
import { FILTERABLE_FAMILIES } from '../theme.js'
import { MODELS } from '../data/models.js'

// 데이터에 등장하는 모든 개발사 (등장 순 유지)
export const ALL_ORGS = [...new Set(MODELS.map((m) => m.org))]

/**
 * 전역 시각화 상태.
 * - 선택(selectedId)은 타임라인·그래프·사이드 패널이 공유 → 한 곳 클릭으로 세 곳이 연동된다.
 * - 필터는 배열(활성 집합)로 관리. 기본은 전체 활성.
 */
export const useVizStore = create((set) => ({
  // ── 선택 ──
  selectedId: null,
  select: (id) => set({ selectedId: id }),
  clearSelect: () => set({ selectedId: null }),

  // ── 필터 ──
  activeFamilies: [...FILTERABLE_FAMILIES],
  activeOrgs: [...ALL_ORGS],
  query: '',

  toggleFamily: (family) =>
    set((s) => ({
      activeFamilies: s.activeFamilies.includes(family)
        ? s.activeFamilies.filter((f) => f !== family)
        : [...s.activeFamilies, family],
    })),

  toggleOrg: (org) =>
    set((s) => ({
      activeOrgs: s.activeOrgs.includes(org)
        ? s.activeOrgs.filter((o) => o !== org)
        : [...s.activeOrgs, org],
    })),

  setQuery: (query) => set({ query }),

  resetFilters: () =>
    set({
      activeFamilies: [...FILTERABLE_FAMILIES],
      activeOrgs: [...ALL_ORGS],
      query: '',
    }),

  // ── 뷰 모드 (반응형: 좁은 화면에서 전환) ──
  view: 'both', // 'both' | 'timeline' | 'graph'
  setView: (view) => set({ view }),
}))
