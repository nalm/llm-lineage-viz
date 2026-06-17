// 계열별 컬러 팔레트 — 컬러풀 에디토리얼 톤 (선명 + 조화)
export const FAMILY_COLORS = {
  gpt: '#FF5A5F', // 산호 red
  bert: '#00B7A8', // 터콰이즈
  t5: '#2D9CDB', // 스카이
  'palm-gemini': '#F2B705', // 골드 앰버
  llama: '#2BAE66', // 그린
  mistral: '#F2711C', // 오렌지
  claude: '#9B5DE5', // 바이올렛
  gemma: '#EF476F', // 핑크 로즈
  root: '#8E9AAF', // 슬레이트 grey (Transformer 근원)
}

export const FAMILY_LABELS = {
  gpt: 'GPT',
  bert: 'BERT',
  t5: 'T5',
  'palm-gemini': 'PaLM·Gemini',
  llama: 'LLaMA',
  mistral: 'Mistral',
  claude: 'Claude',
  gemma: 'Gemma',
  root: '근원',
}

// 필터 UI에 표시할 계열 순서 (root는 필터에서 제외하는 것이 자연스러움)
export const FILTERABLE_FAMILIES = [
  'gpt',
  'bert',
  't5',
  'palm-gemini',
  'llama',
  'mistral',
  'claude',
  'gemma',
]

// 개발사별 대표 색상 (필터/범례 보조용)
export const ORG_LABELS = {
  OpenAI: 'OpenAI',
  Google: 'Google',
  'Google DeepMind': 'Google DeepMind',
  Meta: 'Meta',
  'Mistral AI': 'Mistral AI',
  Anthropic: 'Anthropic',
}

// family 컬러를 hex로 안전하게 가져오기
export function familyColor(family) {
  return FAMILY_COLORS[family] ?? FAMILY_COLORS.root
}
