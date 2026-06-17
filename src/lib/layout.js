import dagre from '@dagrejs/dagre'

// 계보 그래프 노드 기본 크기 (ModelNode 디자인과 일치시킬 것)
export const NODE_WIDTH = 188
export const NODE_HEIGHT = 86

/**
 * dagre로 계층적(LR: 좌→우) 레이아웃을 계산해 React Flow 노드 좌표로 변환.
 * @param {Array<{id:string}>} nodes - 최소 id를 가진 노드
 * @param {Array<{source:string,target:string}>} edges
 * @returns 노드 배열에 position이 추가된 형태
 */
export function layoutGraph(nodes, edges, options = {}) {
  const {
    width = NODE_WIDTH,
    height = NODE_HEIGHT,
    rankdir = 'LR',
    nodesep = 34,
    ranksep = 110,
  } = options

  const g = new dagre.graphlib.Graph()
  g.setGraph({ rankdir, nodesep, ranksep, marginx: 24, marginy: 24 })
  g.setDefaultEdgeLabel(() => ({}))

  nodes.forEach((n) => {
    if (n.id == null) return
    g.setNode(n.id, { width, height })
  })
  edges.forEach((e) => {
    if (g.hasNode(e.source) && g.hasNode(e.target)) {
      g.setEdge(e.source, e.target)
    }
  })

  dagre.layout(g)

  return nodes.map((n) => {
    const pos = g.node(n.id) || { x: 0, y: 0 }
    return {
      ...n,
      position: { x: pos.x - width / 2, y: pos.y - height / 2 },
      width,
      height,
      // 레이아웃 안정성: 드래그로 위치 바뀌어도 재계산 시 원위치 방지용 표식
      sourcePosition: 'right',
      targetPosition: 'left',
    }
  })
}
