// 계보 관계 — deep-research-report.md 의 Mermaid 다이어그램에서 추출
// type: 'direct' (직계 후속, 실선) | 'influence' (분기/대응/강한 영향, 점선)
// 보고서가 "직접 계승"과 "강한 영향 관계"를 구분한다는 점을 반영.

export const EDGES = [
  // 근원 분기 (Transformer → 3갈래)
  { source: 'transformer', target: 'bert', type: 'influence' },
  { source: 'transformer', target: 't5', type: 'influence' },
  { source: 'transformer', target: 'gpt-1', type: 'influence' },

  // BERT 계열
  { source: 'bert', target: 'roberta', type: 'direct' },

  // T5 계열
  { source: 't5', target: 'ul2', type: 'direct' },

  // GPT 계열 (직계)
  { source: 'gpt-1', target: 'gpt-2', type: 'direct' },
  { source: 'gpt-2', target: 'gpt-3', type: 'direct' },
  { source: 'gpt-3', target: 'instructgpt', type: 'direct' },
  { source: 'instructgpt', target: 'gpt-4', type: 'direct' },
  { source: 'gpt-4', target: 'gpt-4o', type: 'direct' },
  { source: 'gpt-4o', target: 'gpt-4-1', type: 'direct' },

  // GPT-3 → Google/Meta 분기 (영향·대응)
  { source: 'gpt-3', target: 'palm', type: 'influence' },
  { source: 'gpt-3', target: 'llama', type: 'influence' },

  // PaLM·Gemini 계열
  { source: 'palm', target: 'palm-2', type: 'direct' },
  { source: 'palm-2', target: 'gemini-1-0', type: 'direct' },
  { source: 'gemini-1-0', target: 'gemini-1-5', type: 'direct' },
  { source: 'gemini-1-5', target: 'gemini-2-5', type: 'direct' },
  { source: 'gemini-1-5', target: 'gemma-1', type: 'direct' },

  // LLaMA 계열
  { source: 'llama', target: 'llama-3', type: 'direct' },
  { source: 'llama-3', target: 'llama-4', type: 'direct' },

  // Mistral 계열 (LLaMA 영향권)
  { source: 'llama', target: 'mistral-7b', type: 'influence' },
  { source: 'mistral-7b', target: 'mixtral', type: 'direct' },
  { source: 'mixtral', target: 'magistral', type: 'direct' },

  // Claude 계열 (정렬 철학 전수)
  { source: 'constitutional-ai', target: 'claude-3', type: 'direct' },
  { source: 'claude-3', target: 'claude-4', type: 'direct' },

  // Gemma 계열
  { source: 'gemma-1', target: 'gemma-3', type: 'direct' },
  { source: 'gemma-3', target: 'gemma-4', type: 'direct' },
]

// 특정 노드의 조상(상위 계보) ID 집합 반환 — 그래프 하이라이트용
export function ancestors(id, edges = EDGES) {
  const result = new Set()
  const stack = [id]
  while (stack.length) {
    const cur = stack.pop()
    for (const e of edges) {
      if (e.target === cur && !result.has(e.source)) {
        result.add(e.source)
        stack.push(e.source)
      }
    }
  }
  return result
}

// 특정 노드의 후손(하위 계보) ID 집합 반환
export function descendants(id, edges = EDGES) {
  const result = new Set()
  const stack = [id]
  while (stack.length) {
    const cur = stack.pop()
    for (const e of edges) {
      if (e.source === cur && !result.has(e.target)) {
        result.add(e.target)
        stack.push(e.target)
      }
    }
  }
  return result
}
