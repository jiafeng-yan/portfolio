export interface ProjectLink {
  type: 'github' | 'arxiv' | 'paper' | 'demo';
  url: string;
}

export interface PublicationMeta {
  shortName: string;
  venueShort: string;
  role: string;
  primaryLinkLabel: string;
  primaryUrl: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  venue: string;
  period?: string;
  category: 'research' | 'build';
  description: string;
  highlights: string[];
  technologies: string[];
  links?: ProjectLink[];
  status: string;
  publication?: PublicationMeta;
}

export interface ProjectGroup {
  id: 'research' | 'build';
  eyebrow: string;
  title: string;
  projects: ProjectItem[];
}

export const PUBLIC_CONTACTS = {
  email: 'yan.jiafeng@email.cufe.edu.cn',
  githubUrl: 'https://github.com/jiafeng-yan',
  githubHandle: 'jiafeng-yan',
  scholarUrl: 'https://scholar.google.com/citations?user=tbZ2F6wAAAAJ&hl=en&oi=ao'
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rs-opsd',
    title: 'RS-OPSD: Reliable Privileged On-Policy Self-Distillation for Ultra-High-Resolution Remote Sensing VQA',
    shortTitle: 'RS-OPSD：超高分辨率遥感问答',
    subtitle: '第三作者 · 探索性实验与错例归因分析',
    venue: '',
    period: '2026.07 — 2026.10',
    category: 'research',
    description:
      '训练时用高清局部图引导模型自蒸馏，推理时只看全图。相比局部放大方法 ZoomSearch，三项基准平均准确率提高 4.0 个百分点，推理速度约为其 27 倍。',
    highlights: [
      '用 verl 开展探索性实验，结合遥感问答错例分析小目标识别和教师信号噪声对回答的影响'
    ],
    technologies: ['MLLM', 'verl', 'Remote Sensing VQA', 'Self-Distillation', 'On-Policy RL'],
    links: [
      { type: 'arxiv', url: 'https://arxiv.org/abs/2609.38072' },
      { type: 'github', url: 'https://github.com/Ronniejiang/RS-OPSD' }
    ],
    status: 'ICLR 2027 · 已录用',
    publication: {
      shortName: 'RS-OPSD',
      venueShort: 'ICLR 2027',
      role: '第三作者',
      primaryLinkLabel: 'arXiv',
      primaryUrl: 'https://arxiv.org/abs/2609.38072'
    }
  },
  {
    id: 'mdaif',
    title: 'MdaIF: Robust One-Stop Multi-Degradation-Aware Image Fusion with Language-Driven Semantics',
    shortTitle: 'MdaIF：恶劣天气下的图像恢复与融合',
    subtitle: '学生二作 · 算法实现、数据集构建与对比实验',
    venue: '',
    category: 'research',
    description:
      '用视觉语言模型识别天气和场景，引导同一套模型在雨、雾、雪等多种恶劣天气下恢复并融合红外与可见光图像。',
    highlights: [
      '参与核心算法设计与代码实现，负责多退化融合数据集构建',
      '复现去雾、去雨基线方法，完成多场景定量与定性对比实验'
    ],
    technologies: ['VLM', 'Image Fusion', 'LoRA', 'PyTorch', 'Dataset Pipeline'],
    links: [
      { type: 'arxiv', url: 'https://arxiv.org/abs/2511.12525' }
    ],
    status: 'AAAI 2026 · 已录用',
    publication: {
      shortName: 'MdaIF',
      venueShort: 'AAAI 2026',
      role: '学生二作',
      primaryLinkLabel: 'arXiv',
      primaryUrl: 'https://arxiv.org/abs/2511.12525'
    }
  },
  {
    id: 'two-in-one',
    title: 'Two in One: Robust Fusion of Infrared and Visible Images in Rainy Condition',
    shortTitle: 'Two in One：雨天红外-可见光融合',
    subtitle: '学生一作 · 门控特征分配与对比引导去雨融合',
    venue: '',
    category: 'research',
    description:
      '利用红外图像中的热目标信息，帮助模型区分可见光图像中的雨纹与真实纹理，在一个网络中同时完成去雨与融合。模型参数量为 2.33M，单次推理耗时 4 ms。',
    highlights: [
      '主导 RFIV 网络与 GFA-CGM 机制设计，完成论文撰写、对比与消融实验及代码开源',
      '构建并开源真实雨天红外-可见光配准基准 RainIVB（120 对）与合成数据集 FMB-Rainy（1,500 对）'
    ],
    technologies: ['PyTorch', 'Image Fusion', 'Deraining', 'Contrastive Learning'],
    links: [
      { type: 'github', url: 'https://github.com/jiafeng-yan/TwoInOne-JAS' }
    ],
    status: 'IEEE/CAA JAS · 已录用',
    publication: {
      shortName: 'Two in One',
      venueShort: 'IEEE/CAA JAS',
      role: '学生一作',
      primaryLinkLabel: 'GitHub',
      primaryUrl: 'https://github.com/jiafeng-yan/TwoInOne-JAS'
    }
  },
  {
    id: 'grasp',
    title: 'GRASP: Geospatial pixel Reasoning viA Structured Policy learning',
    shortTitle: 'GRASP：遥感推理分割策略学习',
    subtitle: '第三作者 · 实现训练 pipeline，参与构建 GRASP-1k 评测集',
    venue: '',
    category: 'research',
    description:
      '多模态大模型根据问题在遥感图像中标出点和框，引导分割模型勾勒目标轮廓。域外测试集上，GRASP 的 gIoU 为 0.40，较 GeoPix 的 0.26 提高约 54%。',
    highlights: [
      '负责强化学习训练 pipeline 的代码实现与 DeepSpeed 适配',
      '参与构建 GRASP-1k，用 BRISQUE、Gemini API 和 SAM2 处理数据'
    ],
    technologies: ['MLLM', 'DeepSpeed', 'Remote Sensing', 'RL', 'SAM2', 'Gemini API'],
    links: [
      { type: 'paper', url: 'https://doi.org/10.1016/j.isprsjprs.2026.09.046' },
      { type: 'arxiv', url: 'https://arxiv.org/abs/2508.17102' }
    ],
    status: 'ISPRS JPRS · 已发表',
    publication: {
      shortName: 'GRASP',
      venueShort: 'ISPRS JPRS',
      role: '第三作者',
      primaryLinkLabel: 'DOI',
      primaryUrl: 'https://doi.org/10.1016/j.isprsjprs.2026.09.046'
    }
  },
  {
    id: 'dehazing-fusion',
    title: 'Dehazing in Fusion: Joint Dehazing-Fusion of Inf-Vis Images via Synergistic Learning',
    shortTitle: 'Dehazing in Fusion：协同去雾融合',
    subtitle: '学生一作 · 特征解耦与去雾融合协同网络',
    venue: '',
    category: 'research',
    description:
      '将可见光去雾与红外-可见光融合纳入统一框架，通过特征解耦拆分退化分量与跨模态有效信息，避免级联方案中去雾伪影在融合阶段继续放大。',
    highlights: [
      '主导文献调研、核心算法设计、合成数据集构建与实验方案制定',
      '独立撰写论文初稿，完成合成与真实雾霾场景下的定量对比及消融实验'
    ],
    technologies: ['PyTorch', 'Image Fusion', 'Dehazing', 'Synergistic Learning'],
    status: '在投'
  },
  {
    id: 'dcdb',
    title: 'DCDB: Dynamic Conditional Dual Diffusion Bridge',
    shortTitle: 'DCDB：动态条件双扩散桥',
    subtitle: '第二作者 · 动态条件双扩散桥',
    venue: '',
    category: 'research',
    description:
      '在图像去雾与融合等逆问题中，传统扩散模型常依赖配对真值（GT）且条件引导固定单一。本文设计双扩散桥架构，将主任务与条件生成解耦，并以随时间步演化的动态条件降低分布迁移难度。',
    highlights: [
      '参与双桥模型框架设计与实现，主导 SOTA 对比实验和消融实验',
      '通过注意力权重可视化与定量指标验证动态条件相比静态引导的收益'
    ],
    technologies: ['Diffusion Model', 'Dual Bridge', 'Image Enhancement', 'PyTorch'],
    links: [
      { type: 'arxiv', url: 'https://arxiv.org/abs/2509.03044v1' }
    ],
    status: 'arXiv 预印本'
  },
  {
    id: 'hydrogen-economy',
    title: '氢能产业终端促进企业低碳转型',
    shortTitle: '氢能产业终端促进企业低碳转型',
    subtitle: '组员 · 能源经济与低碳转型研究',
    venue: '科研竞赛',
    category: 'research',
    description:
      '围绕碳达峰政策背景下氢能产业终端应用与企业低碳转型路径，开展产业调研、政策资料梳理和试点建设实践可行性分析。',
    highlights: [
      '参与产业调研及可行性分析，整理政策与应用场景材料',
      '项目获全国大学生能源经济学术创意大赛北京市省级二等奖'
    ],
    technologies: ['Policy Research', 'Industry Research', 'Low-carbon Transition'],
    status: '省级二等奖'
  },
  {
    id: 'finrolerag',
    title: 'FinRoleRAG：金融长文档双通道可追溯 RAG 与评测系统',
    shortTitle: 'FinRoleRAG：金融长文档可追溯 RAG',
    subtitle: '数值核验、工作流优化与界面开发适配',
    venue: '合作开源',
    period: '2026.11 — 2026.12',
    category: 'build',
    description:
      '从金融公告和多方合同中检索回答依据。用 150 道给出公司和披露日期的公告题评测，双通道检索首条结果命中证据段 140 次，公司日期过滤加 BM25 命中 111 次。',
    highlights: [
      '逐字段核验股数与金额，修复大整数清洗时的数值失真，补充离线回归测试',
      '优化检索和多轮追问工作流，开发并适配工作台界面，实时展示各阶段的处理结果'
    ],
    technologies: ['FastAPI', 'RAG', 'NDJSON', 'BM25 + RRF', 'Cross-Encoder', 'pytest'],
    links: [
      { type: 'github', url: 'https://github.com/Eastr5/FinRoleRAG' }
    ],
    status: '已开源'
  },
  {
    id: 'fin-archi-skill',
    title: 'Fin-Archi-Skill：金融系统架构设计与评审 Agent Skill',
    shortTitle: 'Fin-Archi-Skill：金融架构 Agent Skill',
    subtitle: '独立完成 · 金融架构建模与评审工具',
    venue: '个人开源',
    period: '2026.09 — 2026.11',
    category: 'build',
    description:
      '按 TOGAF 的业务、数据、应用和技术四个领域组织架构设计。通过 14 张中英双语评审卡，辅助检查支付对账、保险理赔和绿碳智贷等场景的设计。',
    highlights: [
      '用 Python 标准库实现 7 个离线工具，从 JSON 中间表示生成 Archi 模型，检查 ArchiMate 3.2 关系和连线碰撞',
      '生成 OpenAPI 3.0.3 和 SQLite DDL 草案，检查架构修订前后的接口字段差异。在 Python 3.9 和 3.12 下通过 348 次离线命令验收'
    ],
    technologies: ['Agent Skill', 'TOGAF', 'ArchiMate 3.2', 'OpenAPI', 'Python', 'SQLite'],
    links: [
      { type: 'github', url: 'https://github.com/jiafeng-yan/fin-archi-skill' }
    ],
    status: 'v1.0.0 已开源'
  },
  {
    id: 'tcm-llm',
    title: 'TCM-LLM：老年认知与精神行为医患协同评估系统',
    shortTitle: 'TCM-LLM：老年认知医患协同评估',
    subtitle: '主力开发 · 双端实时协同与多模态量表评估系统',
    venue: '校外合作',
    period: '2026.05 — 2026.11',
    category: 'build',
    description:
      '支持 MMSE、ADL、NPI 等 30 余套量表。系统根据患者的回答和动作辅助医生评分与追问，医生可以随时接管测评。',
    highlights: [
      '独立主导 FastAPI 异步后端、React 医患双端、WebSocket 实时同步及 30+ 临床量表 YAML 混合计分引擎开发（协同成员完成语音模块对接）',
      '构建可插拔 LLM / ASR / TTS / Vision Provider 抽象与患者 PII 隐私脱敏机制，完成 PostgreSQL + Nginx + Docker 全量容器化部署'
    ],
    technologies: ['FastAPI', 'React', 'WebSocket', 'PostgreSQL', 'Multi-Modal', 'Docker'],
    status: '校外合作'
  },
  {
    id: 'livestream-rag',
    title: 'LiveStreamRAG：直播场景多模态实时检索问答系统',
    shortTitle: 'LiveStreamRAG：直播多模态检索问答',
    subtitle: '独立完成 · 多模态 RAG 智能问答系统',
    venue: '',
    category: 'build',
    description:
      '从直播画面中提取观众提问，合并重复问法，再检索商品资料生成回复。主播无需逐条复制评论或手动查找商品信息。',
    highlights: [
      '用 PyAutoGUI 和 OpenCV 实时截取评论区，交给视觉语言模型识别问题，减少弹幕和排版干扰',
      '设计内存精确匹配 + Sentence Transformers 语义相似度 + Redis 持久化三级去重与缓存，基于 LangChain + ChromaDB 实现多格式文档 RAG 与多模型轮换'
    ],
    technologies: ['VLM', 'RAG', 'Redis', 'LangChain', 'ChromaDB', 'OpenCV'],
    links: [
      { type: 'github', url: 'https://github.com/jiafeng-yan/LiveStreamRAG' }
    ],
    status: '已开源'
  },
  {
    id: 'pigeon-eye',
    title: 'PigeonEye-AI：信鸽虹膜检测与相似检索系统',
    shortTitle: 'PigeonEye-AI：信鸽虹膜检测与检索',
    subtitle: '独立完成 · 半监督检测、度量学习与 Android 端侧部署',
    venue: '综合实践',
    category: 'build',
    description:
      '用伪标签和人工复核形成数据飞轮，迭代训练信鸽虹膜检测模型。在 Android 端离线提取虹膜特征、检索相似样本，分析虹膜特征与血统的相关性。',
    highlights: [
      '用 Label Studio 复核样本，累计用 2 万余个样本训练 YOLOv8n，以 ResNet18 和 Triplet Loss 学习 128 维虹膜特征',
      '用 CameraX 和 ONNX Runtime 在端侧部署，虹膜定位约 80 ms，本地库比对在 0.8 秒内完成'
    ],
    technologies: ['YOLOv8', 'ResNet', 'Metric Learning', 'ONNX Runtime', 'Android'],
    links: [
      { type: 'github', url: 'https://github.com/jiafeng-yan/PigeonEye-AI' }
    ],
    status: '已开源'
  },
  {
    id: 'fe-teacher',
    title: 'FE-Teacher：金融经济教学智能体',
    shortTitle: 'FE-Teacher：金融经济教学智能体',
    subtitle: '独立完成 · Agentic Workflow 个性化教学系统',
    venue: '课程设计',
    category: 'build',
    description:
      '结合课程讲义和学生的错题记录，用连续追问引导学生理解金融经济概念。系统按知识点记录掌握程度，并在后续对话中延续学习进度。',
    highlights: [
      '设计 Planner/Router + RAG + Memory + Tools 模块化工作流，支持知识点掌握度、错题本与学习章节的持久化追踪',
      '实现 PPT/Word/TXT 课件动态分块及本地/云端嵌入模型切换时的向量维度自动检测与无缝重索引'
    ],
    technologies: ['LangChain', 'FastAPI', 'ChromaDB', 'React', 'Agentic RAG'],
    links: [
      { type: 'github', url: 'https://github.com/jiafeng-yan/FE-Teacher' }
    ],
    status: '已开源'
  },
  {
    id: 'search-engine',
    title: '本地文献检索系统',
    shortTitle: '本地文献检索系统',
    subtitle: '独立完成 · 信息检索课程最高分项目',
    venue: '课程设计',
    category: 'build',
    description:
      '本地部署的可视化文献检索系统，支持 PDF 批量上传、结构化解析、通配符检索、匹配高亮、源文档跳转、拼写纠错与自动摘要。',
    highlights: [
      '使用 Docker 部署 Grobid 解析 PDF 结构，基于 Lucene 完成倒排索引维护与查询',
      '使用 Qwen2.5-7B + LoRA 构建文献自动分类子模块，在千级样本上达到 92% 准确率（往届最佳 88%）'
    ],
    technologies: ['Lucene', 'Grobid', 'React', 'Flask', 'Docker', 'LoRA'],
    links: [
      { type: 'github', url: 'https://github.com/jiafeng-yan/InformationRetrieval_SearchEngine' }
    ],
    status: '最高分项目'
  },
  {
    id: 'gnn-anomaly',
    title: '基于图神经网络的节点异常检测',
    shortTitle: '基于图神经网络的节点异常检测',
    subtitle: '项目负责人 · 半监督图卷积自回归网络',
    venue: '课程设计',
    category: 'build',
    description:
      '在标注有限、异常样本占比低的图数据上，用两阶段训练结合噪声注入与对比学习，区分异常节点和正常节点。',
    highlights: [
      '负责课题规划、文献调研、算法设计与消融实验评测',
      '引入 GraphSAGE 采样聚合提升大图训练效率并具备归纳推理能力'
    ],
    technologies: ['GraphSAGE', 'GCN', 'Contrastive Learning', 'PyTorch'],
    status: '数据挖掘课设'
  }
];

export const PROJECTS_BY_ID: Record<string, ProjectItem> = Object.fromEntries(
  PROJECTS.map((project) => [project.id, project])
);

export const PUBLICATION_INDEX_IDS = ['rs-opsd', 'mdaif', 'two-in-one', 'grasp'] as const;

export const PUBLICATION_INDEX: ProjectItem[] = PUBLICATION_INDEX_IDS.map((id) => {
  const project = PROJECTS_BY_ID[id];
  if (!project || !project.publication) {
    throw new Error(`Missing publication metadata for project: ${id}`);
  }
  return project;
});

export const PROJECT_GROUPS: ProjectGroup[] = [
  {
    id: 'research',
    eyebrow: 'A · 研究',
    title: '科研项目',
    projects: PROJECTS.filter((project) => project.category === 'research')
  },
  {
    id: 'build',
    eyebrow: 'B · 工程',
    title: '开发与课程项目',
    projects: PROJECTS.filter((project) => project.category === 'build')
  }
];
