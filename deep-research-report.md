# LLM 모델 계보 보고서

대형언어모델의 계보는 크게 **인코더 중심 계열(BERT)**, **인코더-디코더 계열(T5)**, **디코더 중심 생성 계열(GPT, PaLM, LLaMA, Mistral, Claude)**로 나뉘며, 2024년 이후에는 이 세 갈래가 다시 **멀티모달·장문맥·추론형·에이전트형**으로 재편되는 흐름을 보이고 있습니다. BERT는 양방향 이해, T5는 텍스트-투-텍스트 통일, GPT-3는 대규모 few-shot 학습, InstructGPT와 Claude는 정렬(alignment), PaLM·Gemini는 초대형 스케일과 멀티모달, LLaMA·Mistral·Gemma는 개방형(open/open-weight) 생태계 확장을 상징하는 분기점이었습니다. 2025~2026년에는 GPT-4.1, Claude 4, Llama 4, Magistral, Gemma 4처럼 **추론 능력, 도구 사용, 긴 컨텍스트, 효율적 MoE**가 핵심 경쟁 축으로 부상했습니다. 다만 폐쇄형 최전선 모델일수록 파라미터 수·토크나이저·학습 데이터가 비공개인 경우가 많아, 본 보고서는 공식 문서에 없는 항목을 모두 **‘미지정’**으로 표기했습니다. citeturn20view0turn13view0turn25view0turn17view0turn17view1turn14view4turn30view0turn14view6turn27view1turn29view0turn27view3turn14view9turn31view0

## 범위와 읽는 법

이 보고서는 사용자가 요구한 주요 계열인 **GPT, BERT, T5, PaLM, LLaMA, Mistral, Claude**를 중심축으로 삼고, 그 뒤를 잇는 **Gemini·Gemma·Magistral**까지 포함해 연대기와 영향 관계를 정리한다는 원칙으로 작성했습니다. 엄밀히 말하면 BERT는 오늘날 대중적 의미의 “챗봇형 LLM”보다는 **encoder-only 사전학습 언어모델(PLM)** 에 가깝지만, 현대 LLM 계보에서 매우 중요한 분기점이므로 포함했습니다. citeturn14view0turn20view0turn13view0

표의 **파라미터 수, 토크나이저, 학습 데이터**는 공식 논문·모델 카드·공식 블로그에서 확인 가능한 범위만 넣었습니다. OpenAI GPT-4 계열, Anthropic Claude 계열처럼 공식적으로 세부를 감춘 경우가 있어, 해당 항목은 임의 추정 없이 **미지정**으로 남겼습니다. 이는 정보 누락이 아니라 공식 공개 범위의 차이를 반영한 것입니다. citeturn14view4turn30view0turn29view0turn29view2

## 연대기 표

| 발표 연도 | 모델 | 개발사/기관 | 핵심 아키텍처 | 파라미터·토크나이저·학습 데이터 | 주요 기여/혁신 | 한두 문장 요약 |
|---|---|---|---|---|---|---|
| 2018 | GPT-1 | OpenAI | decoder-only Transformer | 117M; 토크나이저 미지정; BooksCorpus 기반 사전학습 citeturn21search0turn33search0 | 생성형 사전학습 후 작업별 미세조정이라는 GPT 패턴 정립 | 현대 GPT 계열의 출발점이다. 이후 모든 decoder-only 대형모델의 기본 문법을 만들었다. citeturn21search0turn33search0 |
| 2018 | BERT | Google | encoder-only, 양방향 Transformer | Base 110M / Large 340M; WordPiece 30k; BooksCorpus 800M words + English Wikipedia 2,500M words citeturn20view0 | MLM + NSP, 양방향 문맥 표현 | 생성보다 “이해”에 최적화된 대표 계열이다. 이후 RoBERTa 등 인코더 계보의 기준점이 되었다. citeturn20view0 |
| 2019 | GPT-2 | OpenAI | decoder-only Transformer | 최대 1.5B; byte-level BPE, vocab 50,257; WebText 약 40GB citeturn22search0 | zero-shot/unsupervised multitask 가능성 부각 | 규모를 키우면 명시적 fine-tuning 없이도 여러 과업을 수행할 수 있다는 신호를 보여줬다. GPT-3의 전단계로서 중요하다. citeturn22search0 |
| 2019 | T5 | Google | encoder-decoder Transformer, text-to-text | 60M~11B; SentencePiece; C4(Colossal Clean Crawled Corpus) citeturn13view0turn18search2turn35search7 | 모든 NLP 과업을 text-to-text로 통일 | BERT식 이해와 GPT식 생성을 하나의 프레임으로 묶은 계열이다. 이후 UL2, Flan-UL2, T5X 등으로 이어졌다. citeturn13view0turn16view2turn35search0 |
| 2020 | GPT-3 | OpenAI | 대규모 decoder-only autoregressive LM | 175B; 토크나이저 미지정; 대규모 웹 코퍼스 기반 학습(세부 혼합 비율은 공식 문헌에 있으나 본 표는 축약) citeturn25view0turn24search1 | few-shot / in-context learning의 대중화 | 현대 “범용 LLM” 시대를 연 모델이다. 프롬프트만으로 과업 전환이 가능하다는 점이 이후 모델 설계를 바꾸었다. citeturn25view0turn24search2 |
| 2022 | InstructGPT | OpenAI | GPT-3 기반 post-training, RLHF | 1.3B, 6B, 175B; 토크나이저 미지정; API 프롬프트+레이블러 시연/선호 데이터 citeturn17view0turn7search12 | RLHF를 통한 instruction following 정렬 | “더 큰 모델”보다 “더 잘 따르는 모델”이 중요하다는 전환점이었다. ChatGPT류 대화형 모델의 직접적 전조다. citeturn17view0 |
| 2022 | PaLM | Google | dense Transformer, Pathways 기반 초대형 학습 | 540B; SentencePiece; 학습 데이터 유형·혼합은 공식 논문 공개, 세부 축약 citeturn17view1turn18search6 | 초대형 스케일링, few-shot·추론·코드 성능 강화 | GPT-3 계열에 대응한 Google의 본격 초대형 decoder-only 계열이다. 이후 PaLM 2와 Gemini로 이어지는 다리 역할을 했다. citeturn17view1turn16view1 |
| 2023 | LLaMA | Meta | decoder-only foundation model | 7B~65B; 토크나이저 미지정; 공개 데이터만으로 trillions of tokens 학습 citeturn15view0 | 고성능 open foundation model의 본격화 | 폐쇄형 API 중심 구도를 흔든 가장 큰 오픈계열 전환점이다. 이후 수많은 파생·증류 모델의 기반이 되었다. citeturn15view0 |
| 2023 | GPT-4 | OpenAI | multimodal, Transformer-based next-token model | 파라미터 미지정; 토크나이저 미지정; 학습 데이터 미지정 citeturn14view4 | 텍스트+이미지 입력, 고도화된 post-training 정렬 | 폐쇄형 최전선 모델의 전형이 되었다. 다만 공식 보고서는 성능과 안전성은 상세히 공개했지만 핵심 규모 정보는 비공개로 남겼다. citeturn14view4 |
| 2023 | PaLM 2 | Google | 차세대 language model | 파라미터 미지정; 토크나이저 미지정; 100개 이상 언어, 수학식·웹페이지·공개 코드 포함 데이터 citeturn16view1 | 다국어·추론·코딩 강화, 경량부터 대형까지 다양한 크기 | PaLM의 후속 세대로, Gemini 이전 Google 언어모델의 실전 배치형 전환점이었다. citeturn16view1 |
| 2023 | Mistral 7B | Mistral AI | decoder-only + GQA + Sliding Window Attention | 7B; 토크나이저 미지정; 데이터 미지정 citeturn15view1 | 소형 고효율 모델 설계 | 적은 파라미터로도 강한 성능을 낼 수 있다는 효율 지향 open-weight 흐름을 강화했다. citeturn15view1 |
| 2024 | Mixtral 8x7B | Mistral AI | sparse MoE, router가 token마다 2 experts 선택 | 총 46.7B, token당 12.9B 활성; 토크나이저 미지정; open web 추출 데이터 citeturn15view2turn32view2 | 성능-비용 균형이 뛰어난 open MoE | 대형 dense 모델을 반드시 택하지 않아도 된다는 점을 보여준 대표적인 open MoE 계열이다. citeturn15view2turn32view2 |
| 2024 | Claude 3 | Anthropic | 멀티모달 계열, long-context, Constitutional AI 계보 | 파라미터 미지정; 토크나이저 미지정; 데이터 미지정; 기본 200K context, 일부 1M+ 가능 citeturn30view0turn30view1 | 고신뢰성·낮은 불필요 거절·long-context 강화 | Claude는 아키텍처보다 정렬 철학과 실사용 신뢰성에서 차별화되었다. Claude 3는 이 전략이 본격 성숙한 세대다. citeturn30view0turn37search0 |
| 2024 | Llama 3 | Meta | dense Transformer | 최대 405B; 128K context; 128K tokenizer vocab; 데이터 미지정 citeturn14view5turn12search1turn12search5 | multilingual·tool use·코딩·장문맥 강화 | LLaMA를 frontier급 open 계열로 끌어올린 세대다. 405B 공개는 개방형 생태계에 큰 신호를 주었다. citeturn14view5turn12search5 |
| 2024 | Gemini 1.5 | Google DeepMind | compute-efficient multimodal model | 파라미터 미지정; 토크나이저 미지정; 최대 10M token 장문맥 실험 결과 공개 citeturn14view6 | 멀티모달 + 초장문맥 기억/검색 | “멀티모달”과 “극단적 장문맥”을 동시에 전면화한 계열이다. 이후 Gemini 2.5의 thinking 모델로 연결된다. citeturn14view6turn28view2 |
| 2024 | GPT-4o | OpenAI | natively multimodal 지향, text/audio/image/video 입출력 | 파라미터 미지정; 토크나이저 미지정; 데이터 미지정 citeturn7search2turn7search6 | 실시간 오디오 응답, 통합 멀티모달 UX | GPT-4o는 모델 성능만큼 인터페이스 혁신이 컸다. ‘챗봇’이 아니라 ‘실시간 상호작용 모델’에 가까워졌다. citeturn7search2turn7search6 |
| 2025 | GPT-4.1 | OpenAI | 비추론(non-reasoning) 계열의 장문맥·코딩 강화형 | 파라미터 미지정; 토크나이저 미지정; 데이터 미지정; 1M context citeturn27view1turn27view0 | 코딩·instruction following·장문맥 대폭 강화 | GPT-4.1은 GPT-4o보다 긴 컨텍스트와 안정적 코드 편집을 강조한 API 지향 세대다. citeturn27view1 |
| 2025 | Claude 4 | Anthropic | hybrid model, instant + extended thinking | 파라미터 미지정; 토크나이저 미지정; 데이터 미지정 citeturn29view0 | extended thinking with tool use, agent workflow 강화 | Claude 계열은 2025년에 ‘도구를 쓰며 길게 생각하는’ 에이전트형 모델로 진화했다. citeturn29view0 |
| 2025 | Llama 4 | Meta | 첫 MoE Llama, interleaved attention, multimodal | Scout 17B active / 109B total, Maverick 17B active / 400B total; 10M context(Scout) citeturn27view2turn27view3 | MoE 전환, 네이티브 멀티모달, 초장문맥 | Llama 4는 Meta가 dense 공개모델에서 MoE·멀티모달·에이전트 쪽으로 축을 옮겼음을 보여준다. citeturn27view2turn27view3 |
| 2025 | Magistral | Mistral AI | reasoning model, RL pipeline | Small 24B open / Medium enterprise; 토크나이저·학습 데이터 미지정 citeturn14view9turn32view0 | reasoning 전용 post-training, 추론 언어 제어 | Mistral 계열이 “작고 빠른 범용 모델”에서 “투명한 reasoning 모델”로 확장된 사례다. citeturn14view9turn32view0 |
| 2025 | Gemma 3 | Google DeepMind | 경량 open multimodal, local/global attention 비율 조정 | 1B~27B; 토크나이저 미지정; 데이터 미지정 citeturn14view8 | 긴 컨텍스트, 비전 추가, KV-cache 절감 | Gemini 연구를 open-weight 실용 모델로 번역한 세대다. 단일 가속기/워크스테이션 활용성이 강점이다. citeturn14view8turn38search0 |
| 2026 | Gemma 4 | Google DeepMind | dense + MoE 혼합 open family | E2B/E4B/26B MoE/31B Dense; 128K~256K context; 140+ languages; Apache 2.0 citeturn31view0 | reasoning·agentic workflow·멀티모달 edge 실행 강화 | 2026년 시점의 open lightweight 계열은 “작지만 똑똑한 현장형 모델”로 진화하고 있음을 보여준다. citeturn31view0 |

## 계열별 해설

### GPT 계열

GPT 계열의 핵심은 **decoder-only autoregressive 구조를 대규모 사전학습한 뒤, 프롬프트·정렬·후처리 학습을 통해 범용성을 끌어올리는 전략**입니다. GPT-1은 생성형 사전학습 패턴을 제시했고, GPT-2는 byte-level BPE와 WebText를 바탕으로 zero-shot 전이 가능성을 보여주었으며, GPT-3는 175B 규모에서 few-shot/in-context learning을 사실상 LLM의 표준 상호작용 방식으로 만들었습니다. 이어 InstructGPT는 RLHF를 통해 “큰 모델”보다 “사용자 의도를 잘 따르는 모델”이 더 중요하다는 점을 증명했고, GPT-4·GPT-4o·GPT-4.1은 각각 **멀티모달, 실시간 상호작용, 장문맥·코딩 강화**라는 방향으로 분기했습니다. citeturn21search0turn22search0turn25view0turn17view0turn14view4turn7search2turn27view1

2024년 이후 OpenAI 내부의 또 다른 분기는 **o1/o3 같은 reasoning 계열**입니다. o1은 응답 전에 더 오래 “생각”하도록 학습된 계열로 소개되었고, OpenAI는 이를 별도 series로 명시했습니다. 이는 GPT-4.1처럼 빠르고 범용적인 “non-reasoning” 계열과, o1/o3처럼 계산을 더 써서 정답률을 높이는 “reasoning” 계열이 병존하는 구조가 되었음을 뜻합니다. 즉, GPT 계보는 이제 단일 선형 계보라기보다 **범용 계열 + 추론 계열**의 이중 계보로 보는 편이 정확합니다. citeturn28view0turn28view1turn26view2

### BERT와 T5 계열

BERT 계열의 본질은 **양방향 인코딩을 통한 언어 이해**입니다. BERT는 MLM과 NSP를 통해 문장 쌍 관계와 토큰 수준 의미를 강하게 학습했고, 이후 RoBERTa는 더 긴 학습·더 큰 데이터·dynamic masking·NSP 제거 같은 “훈련 레시피 최적화”가 모델 성능에 얼마나 큰 영향을 주는지 보여주었습니다. 이 계열은 오늘날에도 검색, 분류, reranking, 임베딩, encoder 기반 retrieval에 깊게 남아 있습니다. citeturn20view0turn6search5

T5 계열은 BERT식 이해와 GPT식 생성을 **“모든 문제를 text-to-text로 바꾸는 단일 프레임”** 으로 재정렬했습니다. T5는 C4와 SentencePiece를 기반으로 encoder-decoder 구조를 대규모 전이학습에 사용했고, UL2는 MoD(Mixture-of-Denoisers) 목적함수로 사전학습 목적 자체를 통합해 T5/GPT류를 가르는 경계를 약화시켰습니다. 이 전통은 Flan-UL2, T5X, 그리고 2025년의 T5Gemma 같은 후속 흐름으로 이어지며, “생성형 LLM 시대에도 encoder-decoder가 완전히 사라지지 않았다”는 점을 보여줍니다. citeturn13view0turn18search2turn16view2turn35search0turn8search10

### PaLM, Gemini, Gemma 계열

Google 계열의 핵심 서사는 **PaLM의 초대형 스케일링 → PaLM 2의 다국어·코딩 강화 → Gemini의 네이티브 멀티모달화 → Gemma의 개방형 경량화**로 요약할 수 있습니다. PaLM은 540B dense Transformer로 few-shot과 추론 성능을 밀어 올렸고, PaLM 2는 100개 이상 언어·수학 표현·공개 소스코드 학습을 강조했습니다. Gemini는 이 흐름을 멀티모달로 확장했고, Gemini 1.5는 최대 10M token 장문맥 실험과 장문서·영상 이해를 전면화했습니다. citeturn17view1turn16view1turn14view7turn14view6

Gemma는 이와 별개가 아니라, 공식적으로 **“Gemini research and technology”를 바탕으로 만든 open model** 입니다. Gemma 3는 경량 멀티모달과 긴 컨텍스트, Gemma 4는 reasoning·agentic workflow·MoE/dense 혼합 설계를 통해 “작아도 실전형”인 open 모델 전략을 강화했습니다. 즉 Google 진영은 폐쇄형 최전선(Gemini)과 개방형 실용형(Gemma)을 병행하는 이중 전략을 채택했다고 볼 수 있습니다. citeturn38search0turn38search8turn14view8turn31view0

### LLaMA, Mistral, Claude 계열

LLaMA는 2023년 이후 open-weight 생태계의 사실상 중심축이 되었습니다. 공개 데이터만으로 고성능 foundation model을 만들 수 있음을 보였고, Llama 3는 405B dense·128K context·tool use/코딩/다국어까지 확장했으며, Llama 4는 처음으로 MoE와 10M급 컨텍스트를 전면 도입했습니다. 이 계열은 “개방형도 frontier에 근접할 수 있다”는 기대를 끌어올렸습니다. citeturn15view0turn14view5turn27view2turn27view3

Mistral은 LLaMA와 같은 open 계보 안에 있지만 성격이 다릅니다. Mistral 7B는 GQA+SWA를 통해 효율을, Mixtral은 sparse MoE를 통해 비용 대비 성능을, Magistral은 RL 기반 reasoning을 통해 투명한 단계별 추론을 강조했습니다. 즉 Mistral은 **작고 빠른 모델 → sparse open model → reasoning model** 순으로 진화한 유럽형 open LLM 계보라고 볼 수 있습니다. citeturn15view1turn15view2turn32view2turn14view9turn32view0

Claude 계열은 파라미터와 데이터보다 **정렬 방식과 제품 신뢰성**이 더 잘 드러나는 계보입니다. Anthropic의 Constitutional AI는 인간의 해로움 라벨 없이도 원칙 집합과 AI 피드백으로 harmlessness를 학습하려는 접근이었고, Claude 3는 긴 컨텍스트·시각이해·정확성 개선을, Claude 4는 extended thinking과 tool use를 결합한 hybrid agent model을 전면화했습니다. Claude 계보는 “아키텍처 비공개” 대신 “정렬 및 배치 안전성 공개”가 특징적입니다. citeturn37search0turn30view0turn29view0turn29view2

## 계보 다이어그램

아래 도식은 세 가지 큰 가지를 보여줍니다. 첫째, **BERT와 T5는 Transformer에서 갈라진 이해·통합형 계보**입니다. 둘째, **GPT에서 출발한 decoder-only 계보는 GPT, PaLM/Gemini, LLaMA/Mistral로 갈라지며** 2024년 이후 reasoning·멀티모달·MoE 중심으로 재결합합니다. 셋째, **Claude는 Constitutional AI라는 정렬 계보를 강하게 반영한 별도 가지**로 보는 것이 적절합니다. citeturn6search16turn20view0turn13view0turn25view0turn17view0turn17view1turn16view1turn14view7turn15view0turn15view1turn15view2turn37search0turn30view0turn29view0turn31view0

```mermaid
graph LR
    T[Transformer 2017]

    T --> B[BERT 2018]
    B --> R[RoBERTa 2019]

    T --> TT[T5 2019]
    TT --> U[UL2 2022]

    T --> G1[GPT-1 2018]
    G1 --> G2[GPT-2 2019]
    G2 --> G3[GPT-3 2020]
    G3 --> IG[InstructGPT 2022]
    IG --> G4[GPT-4 2023]
    G4 --> G4O[GPT-4o 2024]
    G4O --> G41[GPT-4.1 2025]

    G3 --> P1[PaLM 2022]
    P1 --> P2[PaLM 2 2023]
    P2 --> GM1[Gemini 1.5 2024]
    GM1 --> GM25[Gemini 2.5 2025]

    G3 --> L1[LLaMA 2023]
    L1 --> L3[Llama 3 2024]
    L3 --> L4[Llama 4 2025]

    L1 --> M1[Mistral 7B 2023]
    M1 --> MX[Mixtral 2024]
    MX --> MG[Magistral 2025]

    CAI[Constitutional AI 2022] --> C3[Claude 3 2024]
    C3 --> C4[Claude 4 2025]

    GM1 --> GE[Gemma 2024]
    GE --> GE3[Gemma 3 2025]
    GE3 --> GE4[Gemma 4 2026]
```

이 다이어그램은 “누가 누구를 직접 복제했다”는 뜻이 아니라, **공개된 논문·공식 발표에 근거한 개념적 계보와 영향 관계**를 요약한 것입니다. 예를 들어 Mistral은 공식적으로 LLaMA 파생이라기보다 독자 모델이지만, open decoder-only 생태계라는 점에서 LLaMA 이후의 영향권에 놓입니다. 반대로 Gemma는 공식적으로 Gemini 연구의 기반 위에 만들어졌다고 명시되어 있어, Google 내부 계보 연결이 비교적 분명합니다. citeturn15view1turn32view2turn38search0turn38search8

## 대표 논문과 공식 문서

아래 목록은 **원문·공식 문서 우선** 원칙으로 골랐습니다. 한국어 공식 페이지가 있는 경우 함께 적었습니다.

| 계열 | 대표 원문/공식 문서 | URL |
|---|---|---|
| GPT | GPT-3 논문, GPT-4 기술보고서, GPT-4o 소개, GPT-4.1 소개 citeturn25view0turn14view4turn7search6turn27view1 | `https://arxiv.org/abs/2005.14165`  /  `https://arxiv.org/abs/2303.08774`  /  `https://openai.com/ko-KR/index/hello-gpt-4o/`  /  `https://openai.com/index/gpt-4-1/` |
| BERT | BERT 논문, 공식 GitHub citeturn14view0turn36search0 | `https://arxiv.org/abs/1810.04805`  /  `https://github.com/google-research/bert` |
| T5 | T5 JMLR 논문, 공식 GitHub citeturn13view0turn35search0 | `https://jmlr.org/papers/v21/20-074.html`  /  `https://github.com/google-research/text-to-text-transfer-transformer` |
| PaLM | PaLM 논문, PaLM 2 공식 블로그 citeturn17view1turn16view1 | `https://arxiv.org/abs/2204.02311`  /  `https://blog.google/innovation-and-ai/products/google-palm-2-ai-large-language-model/` |
| Gemini | Gemini 1.0 논문, Gemini 1.5 기술보고서, Gemini 2.5 한국어 공식 글 citeturn14view7turn14view6turn10search7 | `https://arxiv.org/abs/2312.11805`  /  `https://arxiv.org/abs/2403.05530`  /  `https://blog.google/intl/ko-kr/company-news/technology/gemini-model-thinking-updates-march-2025-kr/` |
| LLaMA | LLaMA 논문, Llama 3 논문, Llama 4 공식 블로그 citeturn15view0turn14view5turn27view3 | `https://arxiv.org/abs/2302.13971`  /  `https://arxiv.org/abs/2407.21783`  /  `https://ai.meta.com/blog/llama-4-multimodal-intelligence/` |
| Mistral | Mistral 7B 논문, Mixtral 논문, Magistral 논문/블로그 citeturn15view1turn15view2turn14view9turn32view0 | `https://arxiv.org/abs/2310.06825`  /  `https://arxiv.org/abs/2401.04088`  /  `https://arxiv.org/abs/2506.10910`  /  `https://mistral.ai/news/magistral/` |
| Claude | Constitutional AI 논문, Claude 3 공식 발표, Claude 4 공식 발표, 시스템 카드 목록 citeturn37search0turn30view0turn29view0turn29view2 | `https://arxiv.org/abs/2212.08073`  /  `https://www.anthropic.com/news/claude-3-family`  /  `https://www.anthropic.com/news/claude-4`  /  `https://www.anthropic.com/system-cards` |
| Gemma | Gemma 논문, Gemma 3 기술보고서, Gemma 4 공식 블로그 citeturn38search0turn14view8turn31view0 | `https://arxiv.org/abs/2403.08295`  /  `https://arxiv.org/abs/2503.19786`  /  `https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/` |

## 최신 동향과 전망

가장 뚜렷한 최신 동향은 **추론형 post-training의 전면화**입니다. OpenAI는 o1을 별도 reasoning series로 소개했고, Google은 Gemini 2.5를 “thinking model”로 규정했으며, Mistral은 Magistral을 첫 reasoning model로 발표했고, Anthropic은 Claude 4에서 extended thinking과 tool use를 결합했습니다. 2025년 이후의 계보는 더 이상 “누가 더 큰가”보다 **누가 더 잘 생각하고, 도구를 잘 사용하며, 긴 작업을 유지하는가**로 옮겨가고 있습니다. citeturn28view0turn28view1turn28view2turn32view0turn29view0

두 번째 축은 **장문맥과 멀티모달의 상시화**입니다. Gemini 1.5는 수백만~천만 토큰급 장문맥 실험을 공식 보고서에서 제시했고, GPT-4.1은 1M context를, Llama 4 Scout는 10M context를 전면에 내세웠습니다. Claude 3도 200K를 기본으로 하면서 특정 사용처에서 1M+를 언급했고, Gemma 4는 edge 모델 128K·대형 모델 256K로 “실용 장문맥”을 강조했습니다. 장문맥은 이제 부가 기능이 아니라, 코드베이스·장문서·비디오·에이전트 메모리 처리의 핵심 전제조건이 되었습니다. citeturn14view6turn27view1turn27view2turn30view0turn31view0

세 번째 축은 **MoE와 개방형 생태계의 성숙**입니다. Mixtral은 sparse MoE의 비용 효율을 입증했고, Llama 4는 Meta 계열 최초의 MoE 전환을 보여주었으며, Gemma 4도 MoE와 dense를 병행합니다. 이는 “하나의 거대한 dense 모델”이 유일한 답이 아니라는 신호이며, 특히 기업·연구실·개발자 입장에서는 **오픈 기반의 적정 규모 reasoning/agent 모델**이 더 실용적일 수 있음을 뜻합니다. citeturn32view2turn27view3turn31view0

향후 전망은 세 가지로 정리할 수 있습니다. 첫째, 모델 계보는 **사전학습(pretraining) 계보**보다 **사후학습(post-training) 계보**가 더 중요해질 가능성이 큽니다. 둘째, 폐쇄형 최전선 모델은 성능을 계속 갱신하겠지만 핵심 내부 정보 비공개가 늘어날 가능성이 높아, 계보 연구는 논문 자체보다 모델 카드·시스템 카드·API 문서에 더 의존하게 될 것입니다. 셋째, 오픈 계열은 단순 “저렴한 대안”이 아니라 **로컬 실행·주권형 배치·도메인 특화 fine-tuning**의 기본 플랫폼으로 자리잡을 가능성이 큽니다. citeturn14view4turn29view2turn31view0turn38search0

## 한계와 미해결 지점

이 보고서는 공식 원문과 개발사 문서를 우선했기 때문에, **폐쇄형 모델의 파라미터 수·토크나이저·학습 데이터 혼합 비율**은 상당수 **미지정**입니다. 이는 특히 GPT-4 계열과 Claude 계열에서 두드러집니다. citeturn14view4turn29view0turn29view2

또한 “계보”는 생물학적 족보처럼 일의적으로 확정되지 않습니다. 예를 들어 Mistral은 LLaMA의 직접 후속작이 아니라 독자 계열이지만, 오픈 decoder-only 생태계의 영향권에 있으므로 본 보고서는 **직접 계승**과 **강한 영향 관계**를 함께 표시했습니다. 이 점이 계보 도식의 가장 큰 해석상 한계입니다. citeturn15view0turn15view1turn15view2