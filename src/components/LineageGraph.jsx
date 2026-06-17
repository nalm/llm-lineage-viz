import { useCallback, useMemo } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import { MODELS } from '../data/models.js'
import { EDGES, ancestors, descendants } from '../data/lineage.js'
import { layoutGraph } from '../lib/layout.js'
import { isModelVisible } from '../lib/filter.js'
import { familyColor } from '../theme.js'
import { useShallow } from 'zustand/react/shallow'
import { useIsMobile } from '../lib/useMediaQuery.js'
import { useVizStore } from '../store/useVizStore.js'
import { ModelNode } from './ModelNode.jsx'

const nodeTypes = { model: ModelNode }

export function LineageGraph() {
  const selectedId = useVizStore((s) => s.selectedId)
  const select = useVizStore((s) => s.select)
  const isMobile = useIsMobile()
  const filterState = useVizStore(
    useShallow((s) => ({
      activeFamilies: s.activeFamilies,
      activeOrgs: s.activeOrgs,
      query: s.query,
    })),
  )

  // 선택 시 강조할 계보(조상+본인+후손)
  const lineageSet = useMemo(() => {
    if (!selectedId) return null
    return new Set([selectedId, ...ancestors(selectedId), ...descendants(selectedId)])
  }, [selectedId])

  // 정적 레이아웃 (구조 불변 → 한 번만 계산)
  const { baseNodes, baseEdges } = useMemo(() => {
    const raw = MODELS.map((m) => ({
      id: m.id,
      type: 'model',
      position: { x: 0, y: 0 },
      data: { model: m, aux: m.aux },
    }))
    const positioned = layoutGraph(raw, EDGES)
    const edges = EDGES.map((e, i) => ({
      id: `e${i}-${e.source}-${e.target}`,
      source: e.source,
      target: e.target,
      type: 'smoothstep',
      style: {
        stroke: e.type === 'influence' ? '#c4bfb2' : '#9a958a',
        strokeWidth: 1.8,
        strokeDasharray: e.type === 'influence' ? '5 5' : undefined,
      },
    }))
    return { baseNodes: positioned, baseEdges: edges }
  }, [])

  // 파생 상태: dimmed / highlighted / selected
  const nodes = useMemo(() => {
    return baseNodes.map((n) => {
      const m = n.data.model
      const visible = isModelVisible(m, filterState)
      const isSel = selectedId === m.id
      const inLine = lineageSet ? lineageSet.has(m.id) : false
      const dimmed = !visible || (lineageSet ? !inLine : false)
      const highlighted = isSel || (lineageSet ? inLine && visible : false)
      return {
        ...n,
        selected: isSel,
        data: { ...n.data, dimmed, highlighted, isSelected: isSel },
        draggable: false,
      }
    })
  }, [baseNodes, filterState, selectedId, lineageSet])

  const edges = useMemo(() => {
    if (!lineageSet) return baseEdges
    return baseEdges.map((e) => {
      const inLine = lineageSet.has(e.source) && lineageSet.has(e.target)
      return { ...e, style: { ...e.style, opacity: inLine ? 1 : 0.1 } }
    })
  }, [baseEdges, lineageSet])

  const onNodeClick = useCallback((_evt, node) => select(node.id), [select])

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      onNodeClick={onNodeClick}
      fitView
      fitViewOptions={{ padding: 0.18 }}
      minZoom={0.25}
      maxZoom={1.8}
      proOptions={{ hideAttribution: true }}
      nodesDraggable={false}
      nodesConnectable={false}
    >
      <Background color="#d8d3c7" gap={22} size={1.5} />
      <Controls showInteractive={false} />
      {!isMobile && (
        <MiniMap
          pannable
          zoomable
          nodeColor={(n) => familyColor(n.data?.model?.family ?? 'root')}
          nodeStrokeWidth={0}
          maskColor="rgba(250,249,246,0.7)"
          className="!rounded-lg !border-2 !border-ink/10"
        />
      )}
    </ReactFlow>
  )
}
