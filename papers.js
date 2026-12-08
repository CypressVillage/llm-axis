const papers = [
  {
    date: '2017.06', name: 'Transformer', cat: 'architecture', org: 'Google',
    paper: 'Attention Is All You Need', id: '1706.03762',
    desc: '用多头自注意力替代循环和卷积，使序列训练更易并行；原论文采用编码器—解码器结构。',
    use: '后来的 GPT 使用 Transformer 解码器，BERT 使用 Transformer 编码器。', evidence: 'https://arxiv.org/abs/1810.04805'
  },
  {
    date: '2018.06', name: 'GPT-1', cat: 'training', org: 'OpenAI',
    paper: 'Improving Language Understanding by Generative Pre-Training', url: 'https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf',
    desc: '先用仅解码器 Transformer 做自回归语言建模，再针对下游任务微调，展示了生成式预训练的迁移能力。',
    use: '自回归预训练路线被后续 GPT 系列延续。', evidence: 'https://arxiv.org/abs/2005.14165'
  },
  {
    date: '2018.10', name: 'BERT', cat: 'training', org: 'Google',
    paper: 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding', id: '1810.04805',
    desc: '用掩码语言建模训练双向编码器，让词的表示同时利用左右文，再通过微调处理理解类任务。',
    use: 'Google Search 将 BERT 用于理解搜索查询。', evidence: 'https://blog.google/products/search/search-language-understanding-bert/'
  },
  {
    date: '2019.02', name: 'GPT-2', cat: 'training', org: 'OpenAI',
    paper: 'Language Models are Unsupervised Multitask Learners', url: 'https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf',
    desc: '扩大自回归模型与网页训练数据，展示了不为每个任务单独训练，也能用自然语言提示做零样本任务。',
    use: 'GPT-3 延续了这一路线，并系统检验上下文少样本学习。', evidence: 'https://arxiv.org/abs/2005.14165'
  },
  {
    date: '2019.10', name: 'T5', cat: 'training', org: 'Google',
    paper: 'Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer', id: '1910.10683',
    desc: '把翻译、摘要、分类等任务统一为文本到文本，并用缺失片段重建目标预训练编码器—解码器。',
    use: 'Google 的 FLAN-T5 在 T5 系列基础上加入指令微调，并发布公开检查点。', evidence: 'https://huggingface.co/google/flan-t5-xl'
  },
  {
    date: '2020.01', name: 'Scaling Laws', cat: 'training', org: 'OpenAI',
    paper: 'Scaling Laws for Neural Language Models', id: '2001.08361',
    desc: '量化语言模型损失随参数、数据与算力变化的幂律关系，将扩规模从经验试错变成可拟合的问题。',
    use: 'GPT-4 技术报告用小规模训练拟合扩展规律，预测最终模型的损失。', evidence: 'https://arxiv.org/abs/2303.08774'
  },
  {
    date: '2020.02', name: 'Pre-Norm · 前置层归一化', cat: 'architecture', org: '微软研究院 / 中科院计算所 / 北京大学等',
    paper: 'On Layer Normalization in the Transformer Architecture', id: '2002.04745',
    desc: '对比在残差相加后归一化的 Post-Norm 与在注意力、前馈子层输入处归一化的 Pre-Norm。论文分析表明，Pre-Norm 在初始化时能缓解输出端梯度过大的问题，实验中省去学习率预热也能达到相近效果。',
    use: 'Meta 的 LLaMA 也采用前置归一化，在每个子层的输入处使用 RMSNorm。', evidence: 'https://arxiv.org/abs/2302.13971'
  },
  {
    date: '2020.05', name: 'GPT-3 · 上下文学习', cat: 'training', org: 'OpenAI',
    paper: 'Language Models are Few-Shot Learners', id: '2005.14165',
    desc: '用 1750 亿参数模型展示少样本上下文学习：把示例放进提示，不更新权重，也能完成多类任务。',
    use: 'OpenAI API 将通过提示调用通用语言模型的方式开放给开发者。', evidence: 'https://openai.com/index/openai-api/'
  },
  {
    date: '2020.05', name: 'RAG · 检索增强生成', cat: 'generation', org: 'Facebook AI 等',
    paper: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks', id: '2005.11401',
    desc: '先从外部语料中检索相关文档，再以检索结果为条件生成答案，使知识不必全部存进模型权重。',
    use: 'Microsoft Azure AI Search 为生成式应用提供 RAG 检索。', evidence: 'https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview'
  },
  {
    date: '2021.01', name: 'Switch Transformer · 稀疏 MoE', cat: 'architecture', org: 'Google',
    paper: 'Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity', id: '2101.03961',
    desc: '将既有的混合专家路线简化成每个 token 只路由给一个前馈专家，让总参数与每次实际计算量解耦。',
    use: 'Mixtral 等工业模型采用稀疏 MoE，但使用不同的路由配置。', evidence: 'https://arxiv.org/abs/2401.04088'
  },
  {
    date: '2021.04', name: 'RoPE · 旋转位置编码', cat: 'architecture', org: '追一科技等',
    paper: 'RoFormer: Enhanced Transformer with Rotary Position Embedding', id: '2104.09864',
    desc: '按位置旋转查询和键向量，使注意力内积能自然体现 token 之间的相对位置。',
    use: 'Meta 的 LLaMA 在各层注意力中采用 RoPE。', evidence: 'https://arxiv.org/abs/2302.13971'
  },
  {
    date: '2021.06', name: 'LoRA · 低秩适配', cat: 'training', org: 'Microsoft',
    paper: 'LoRA: Low-Rank Adaptation of Large Language Models', id: '2106.09685',
    desc: '冻结基础权重，将更新限制在可训练的低秩矩阵中，降低微调所需显存与任务权重的存储开销。',
    use: 'vLLM 支持在同一基础模型上加载并使用多个 LoRA 适配器。', evidence: 'https://docs.vllm.ai/en/latest/features/lora/'
  },
  {
    date: '2022.01', name: 'CoT · 思维链提示', cat: 'reasoning', org: 'Google',
    paper: 'Chain-of-Thought Prompting Elicits Reasoning in Large Language Models', id: '2201.11903',
    desc: '在少样本提示中加入中间推理步骤，引导较大的语言模型分步完成算术和符号推理等任务。',
    use: '这是可复用的应用层提示方法，不等同于训练原生推理模型。', evidence: 'https://arxiv.org/abs/2201.11903', context: true
  },
  {
    date: '2022.03', name: 'InstructGPT · RLHF', cat: 'alignment', org: 'OpenAI',
    paper: 'Training Language Models to Follow Instructions with Human Feedback', id: '2203.02155',
    desc: '把监督示范、人类偏好训练的奖励模型和 PPO 串成后训练流程，让模型更贴近用户指令。',
    use: '初代 ChatGPT 使用与 InstructGPT 相近的 RLHF 流程，并针对对话调整数据采集。', evidence: 'https://openai.com/index/chatgpt/'
  },
  {
    date: '2022.03', name: 'Chinchilla · 算力最优训练', cat: 'training', org: 'DeepMind',
    paper: 'Training Compute-Optimal Large Language Models', id: '2203.15556',
    desc: '在固定训练算力下重新评估参数与训练 token 的分配，指出当时不少模型参数很大、训练数据却偏少。',
    use: 'LLaMA 讨论了 Chinchilla 的结论，并进一步考虑推理成本，选择给较小模型训练更多 token。', evidence: 'https://arxiv.org/abs/2302.13971'
  },
  {
    date: '2022.05', name: 'FlashAttention', cat: 'serving', org: 'Stanford 等',
    paper: 'FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness', id: '2205.14135',
    desc: '用分块和在线 softmax 减少 GPU 高带宽显存读写，在不近似注意力的前提下降低内存开销。',
    use: 'PyTorch 的缩放点积注意力可在满足条件时采用 FlashAttention 系列内核。', evidence: 'https://docs.pytorch.org/docs/stable/generated/torch.nn.functional.scaled_dot_product_attention.html'
  },
  {
    date: '2022.10', name: 'ReAct · 推理与行动', cat: 'generation', org: 'Princeton / Google',
    paper: 'ReAct: Synergizing Reasoning and Acting in Language Models', id: '2210.03629',
    desc: '交替生成推理、工具动作与环境观察结果，使模型能够根据外部反馈决定下一步。',
    use: 'LangGraph 文档展示了按 ReAct 设计的工具调用代理。', evidence: 'https://langchain-ai.github.io/langgraph/how-tos/create-react-agent/'
  },
  {
    date: '2023.02', name: 'LLaMA', cat: 'architecture', org: 'Meta',
    paper: 'LLaMA: Open and Efficient Foundation Language Models', id: '2302.13971',
    desc: '把 RoPE、RMSNorm、SwiGLU 等既有组件组合到高效的仅解码器底座中，并用更多公开来源数据训练。',
    use: '后续 Llama 系列形成了开放权重生态，AWS Bedrock 等平台提供托管推理。', evidence: 'https://aws.amazon.com/bedrock/llama/'
  },
  {
    date: '2023.05', name: 'GQA · 分组查询注意力', cat: 'architecture', org: 'Google',
    paper: 'GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints', id: '2305.13245',
    desc: '让多组查询头分别共享键和值头，在标准多头注意力和单组多查询注意力之间折中，降低 KV 缓存开销。',
    use: 'Llama 2 的 70B 模型采用 GQA，以提升推理扩展性。', evidence: 'https://arxiv.org/abs/2307.09288'
  },
  {
    date: '2023.05', name: 'DPO · 直接偏好优化', cat: 'alignment', org: 'Stanford 等',
    paper: 'Direct Preference Optimization: Your Language Model is Secretly a Reward Model', id: '2305.18290',
    desc: '直接从成对偏好样本优化策略，不需要显式训练独立奖励模型，也不需要在线 PPO 采样循环。',
    use: 'Hugging Face 的 TRL 提供 DPOTrainer；Zephyr-7B 使用了 DPO。', evidence: 'https://arxiv.org/abs/2310.16944'
  },
  {
    date: '2023.05', name: 'QLoRA · 量化微调', cat: 'training', org: 'University of Washington 等',
    paper: 'QLoRA: Efficient Finetuning of Quantized LLMs', id: '2305.14314',
    desc: '用 4 位 NF4 存储冻结底座，只更新 LoRA 适配器，并用双重量化等手段进一步减少微调显存。',
    use: 'Hugging Face PEFT 文档提供了基于 bitsandbytes 的 QLoRA 风格微调。', evidence: 'https://huggingface.co/docs/peft/developer_guides/quantization'
  },
  {
    date: '2023.09', name: 'PagedAttention · vLLM', cat: 'serving', org: 'UC Berkeley 等',
    paper: 'Efficient Memory Management for Large Language Model Serving with PagedAttention', id: '2309.06180',
    desc: '借鉴虚拟内存分页，以非连续的块管理 KV 缓存，降低碎片并支持缓存共享，实现更高吞吐的服务。',
    use: 'vLLM 将论文方法实现为开源推理引擎，可部署 OpenAI 兼容 API。', evidence: 'https://docs.vllm.ai/en/latest/serving/openai_compatible_server/'
  },
  {
    date: '2024.02', name: 'GRPO · 组相对策略优化', cat: 'alignment', org: 'DeepSeek',
    paper: 'DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models', id: '2402.03300',
    desc: '对同一个问题采样多条回答，用组内奖励做相对比较来估计优势，从而不必另外训练价值模型。',
    use: 'DeepSeek-R1 在强化学习阶段采用 GRPO。', evidence: 'https://arxiv.org/abs/2501.12948'
  },
  {
    date: '2024.05', name: 'MLA · 多头潜在注意力', cat: 'architecture', org: 'DeepSeek',
    paper: 'DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model', id: '2405.04434',
    desc: '把键和值压缩到低维潜在表示，解码时缓存紧凑的表示，而不是为每个头分别存完整键值。',
    use: 'DeepSeek-V3 延续 MLA 并搭配 DeepSeekMoE。', evidence: 'https://arxiv.org/abs/2412.19437'
  },
  {
    date: '2024.12', name: 'DeepSeek-V3', cat: 'architecture', org: 'DeepSeek',
    paper: 'DeepSeek-V3 Technical Report', id: '2412.19437',
    desc: '沿用 MLA 与稀疏专家网络，引入无辅助损失的专家负载均衡策略，并使用多 token 预测目标。',
    use: 'DeepSeek 发布 V3 权重，并提供聊天产品与 API。', evidence: 'https://github.com/deepseek-ai/DeepSeek-V3'
  },
  {
    date: '2025.01', name: 'DeepSeek-R1 · 强化学习推理', cat: 'reasoning', org: 'DeepSeek',
    paper: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning', id: '2501.12948',
    desc: 'R1-Zero 从基础模型直接进行强化学习，不先做监督微调；正式 R1 则加入冷启动数据与多阶段后训练。',
    use: 'DeepSeek 提供推理模型 API，并发布 R1 和蒸馏模型权重。', evidence: 'https://github.com/deepseek-ai/DeepSeek-R1'
  },
  {
    date: '2025.05', name: 'Qwen3 · 混合推理模式', cat: 'reasoning', org: '阿里巴巴',
    paper: 'Qwen3 Technical Report', id: '2505.09388',
    desc: '在同一模型内集成思考与非思考模式，用推理预算调节延迟和解题深度，不必为两种模式切换模型。',
    use: 'Amazon Bedrock 将 Qwen3-32B 等模型作为托管服务提供。', evidence: 'https://aws.amazon.com/blogs/aws/qwen-models-are-now-available-in-amazon-bedrock/'
  },
  {
    date: '2025.07', name: 'Kimi K2 · MuonClip', cat: 'training', org: '月之暗面',
    paper: 'Kimi K2: Open Agentic Intelligence', id: '2507.20534',
    desc: '在 Muon 优化器上加入 QK-Clip，抑制过大的注意力分数以稳定万亿参数 MoE 训练；后训练用合成工具任务和强化学习增强工具调用。',
    use: 'Kimi 开放平台上线了 K2 系列 API，包括 K2 Thinking。', evidence: 'https://platform.kimi.ai/docs/platform-changelog'
  },
  {
    date: '2025.08', name: 'gpt-oss · MXFP4 开放权重推理', cat: 'serving', org: 'OpenAI',
    paper: 'gpt-oss-120b & gpt-oss-20b Model Card', id: '2508.10925',
    desc: '用 MXFP4 量化稀疏专家的权重，大幅缩减显存占用；通过蒸馏和强化学习训练开放权重推理模型。',
    use: 'vLLM 联合 OpenAI 等团队适配了 MXFP4 专家推理内核。', evidence: 'https://blog.vllm.ai/blog/2025-08-05-gpt-oss'
  },
  {
    date: '2025.10', name: 'Kimi Linear · Kimi Delta Attention', cat: 'architecture', org: '月之暗面',
    paper: 'Kimi Linear: An Expressive, Efficient Attention Architecture', id: '2510.26692',
    desc: '引入使用细粒度门控的 Kimi Delta Attention，用固定大小的状态承载历史信息，再与全局 MLA 交替使用以兼顾长程访问。',
    use: 'vLLM 支持部署 Kimi Linear；后续 Kimi K3 也采用了 KDA。', evidence: 'https://docs.vllm.ai/projects/recipes/en/stable/moonshotai/Kimi-Linear.html'
  },
  {
    date: '2025.12', name: 'DeepSeek-V3.2 · DSA 稀疏注意力', cat: 'architecture', org: 'DeepSeek',
    paper: 'DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models', id: '2512.02556',
    desc: '用轻量索引器为每个查询筛出少数历史 token，再对入选项计算注意力，降低长上下文的计算负担。',
    use: '正式版上线 DeepSeek 网页、App 和 API；后续 GLM-5 也采用了 DSA。', evidence: 'https://api-docs.deepseek.com/news/news251201/'
  },
  {
    date: '2026.01', name: 'Kimi K2.5 · 视觉与并行智能体', cat: 'generation', org: '月之暗面',
    paper: 'Kimi K2.5: Visual Agentic Intelligence', id: '2602.02276', url: 'https://github.com/MoonshotAI/Kimi-K2.5/blob/master/tech_report.pdf',
    desc: '联合训练视觉与语言，并提出 Agent Swarm：将复杂任务拆给多个子智能体并行处理，由主智能体汇总。',
    use: 'K2.5 曾通过 Kimi 开放平台提供多模态 API，并发布了可自部署的权重。', evidence: 'https://github.com/MoonshotAI/Kimi-K2.5'
  },
  {
    date: '2026.02', name: 'GLM-5 · 异步智能体强化学习', cat: 'alignment', org: '智谱 / 清华大学',
    paper: 'GLM-5: from Vibe Coding to Agentic Engineering', id: '2602.15763',
    desc: '把智能体交互轨迹的生成与参数更新解耦，减少长流程任务导致的训练设备空闲；模型沿用 DSA 降低长上下文成本。',
    use: 'Z.ai 将 GLM-5 接入开放平台，并提供工具调用与上下文缓存。', evidence: 'https://docs.z.ai/guides/llm/glm-5'
  },
  {
    date: '2026.04', name: 'DeepSeek-V4 · 百万 token 上下文', cat: 'architecture', org: 'DeepSeek',
    paper: 'DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence', id: '2606.19348', url: 'https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro/blob/main/DeepSeek_V4.pdf',
    desc: '混合压缩稀疏注意力（CSA）和高压缩注意力（HCA）：前者压缩后再选取部分历史，后者对更强压缩的历史做密集注意力。',
    use: 'V4-Pro 与 V4-Flash 预览版通过 DeepSeek 官方 API 提供百万 token 上下文。', evidence: 'https://api-docs.deepseek.com/news/news260424/'
  },
  {
    date: '2026.07', name: 'Kimi K3 · 混合注意力与注意力残差', cat: 'architecture', org: '月之暗面',
    paper: 'Kimi K3: Open Frontier Intelligence', id: '2607.24653',
    desc: '用 KDA 与门控 MLA 交替处理长序列；注意力残差（AttnRes）让层按需读取先前层的表示，而不是只靠固定累加。',
    use: 'Kimi K3 上线开放平台 API，提供百万 token 上下文。', evidence: 'https://platform.kimi.com/docs/changelog'
  },
  {
    date: '2026.08', name: 'Qwen3.8-Flash-Next · 混合稀疏注意力', cat: 'architecture', org: '阿里巴巴',
    paper: 'On the Design of Qwen3.8-Next Architecture: Evaluation, Efficiency, and Training Stability', id: '2608.30320',
    desc: '交替使用 Gated DeltaNet 线性注意力与按小块检索历史的 Qwen Sparse Attention，并把大型 n-gram 嵌入表放到主机内存。',
    use: 'Qwen 团队发布 Flash-Next 模型权重及部署说明。', evidence: 'https://huggingface.co/Qwen/Qwen3.8-Flash-Next'
  },
  {
    date: '2026.11', name: 'FlashQLA · 线性注意力并行', cat: 'serving', org: '阿里巴巴 / 浙江大学',
    paper: 'FlashQLA: Efficient Context Parallelism for Gated DeltaNet', id: '2611.32039',
    desc: '把 Gated DeltaNet 的长序列切块并行计算，减少块间状态准备开销，并把并行扩展到多块 GPU。',
    use: 'Qwen3.8 架构报告记录了对 FlashQLA 内核的使用；FlashQLA 论文另在 Qwen3.8-2.4T-A95B 上进行了实测。', evidence: 'https://arxiv.org/abs/2608.30320'
  },
  {
    date: '2026.12', name: 'MiniMax M4 · 稀疏注意力与 KV 卸载', cat: 'serving', org: 'MiniMax',
    paper: 'MiniMax-M4 Technical Report', url: 'https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf',
    desc: 'MSA2 先挑相关历史块再计算注意力；MFlashKV 将运行时 KV 缓存卸载到 SSD，降低长上下文对加速器显存的需求。',
    use: 'MiniMax 开放平台提供 M4 API，支持百万 token 上下文。', evidence: 'https://platform.minimax.cn/docs/api-reference/api-overview'
  }
];
