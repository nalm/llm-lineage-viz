import { memo } from 'react'
import { Handle, Position } from '@xyflow/react'
import { familyColor } from '../theme.js'

function ModelNodeImpl({ data, selected }) {
  const { model, dimmed = false, highlighted = false, aux = false } = data
  const color = familyColor(model.family)
  const isSel = selected || data.isSelected

  return (
    <div
      className="select-none rounded-xl border-2 px-3 py-2 transition-all duration-200"
      style={{
        background: isSel ? color : '#ffffff',
        borderColor: color,
        color: isSel ? '#ffffff' : '#16161a',
        opacity: dimmed ? 0.22 : 1,
        boxShadow: highlighted
          ? `0 6px 18px -6px ${color}aa, 0 0 0 3px ${color}33`
          : '0 2px 8px -4px rgba(0,0,0,0.18)',
        transform: highlighted ? 'scale(1.04)' : 'scale(1)',
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        style={{ background: color, opacity: 0, width: 1, height: 1 }}
      />
      <div className="flex items-center gap-1.5">
        <span
          className="inline-block h-2 w-2 rounded-full"
          style={{ background: isSel ? '#ffffff' : color }}
        />
        <span className={`text-[13px] font-extrabold leading-tight ${aux ? 'italic' : ''}`}>
          {model.name}
        </span>
      </div>
      <div
        className="mt-0.5 text-[10px] font-medium"
        style={{ color: isSel ? 'rgba(255,255,255,0.85)' : '#6b6b75' }}
      >
        {model.year} · {model.org}
      </div>
      <Handle
        type="source"
        position={Position.Right}
        style={{ background: color, opacity: 0, width: 1, height: 1 }}
      />
    </div>
  )
}

export const ModelNode = memo(ModelNodeImpl)
