/**
 * Academic Personal Homepage Config (US PhD Applicant Style)
 * 只需修改本文件即可更新全部学术主页内容；默认采用美国高校教授习惯阅读的学术英文排版。
 */
window.SITE_CONFIG = {
  site: {
    uiLang: "en",
    title: "Kunjian Wang | Prospective Ph.D. Applicant",
    description: "Academic homepage of Kunjian Wang featuring education background, research interests, graduate transcript, GRE General, GRE Mathematics Subject, and TOEFL iBT scores.",
    brand: "AI-Conditioner.github.io",
    footerOwner: "Kunjian Wang",
    lastUpdated: "Dec 2026",
    // 可选动态扩展：填入 OpenAlex Author ID 即可从支持 CORS 的 OpenAlex API 实时拉取论文与引用统计；留空则纯静态展示
    openAlexAuthorId: ""
  },

  profile: {
    name: "Kunjian Wang",
    nativeName: "汪坤健",
    monogram: "KW",
    avatarUrl: "assets/avatar.jpg", // 可放本地相对路径如 "./avatar.jpg"
    headline: "Prospective US Ph.D. Applicant · Applied Mathematics & Computational Science",
    affiliation: "Beijing Computational Science Research Center (CSRC), GSCAEP",
    location: "Beijing, China",
    email: "ai.conditioner0@gmail.com",
    ownedDomains: [
      "aiconditioner.org",
      "aiconditioner.com",
      "aiconditioner.ai"
    ],
    statusBadge: "Prospective US Ph.D. Applicant",
    bioParagraphs: [
      "I am an M.S. student in Applied Mathematics at the Beijing Computational Science Research Center (CSRC), Graduate School of the China Academy of Engineering Physics (2024–2027), following my B.S. in Mathematics and Applied Mathematics from Xi'an Jiaotong University (2020–2024).",
      "My background bridges numerical analysis, scientific computing, and machine learning. I am preparing applications for Ph.D. programs in the United States."
    ],
    heroLinks: [
      { label: "Google Scholar", url: "https://scholar.google.com/citations?hl=en&user=OtnX8dkAAAAJ" },
      { label: "arXiv", url: "https://arxiv.org/a/0009-0001-1015-5239.html" },
      { label: "GitHub", url: "https://github.com/AI-Conditioner" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/kunjian-wang-30a639449/" },
      { label: "TikTok", url: "https://www.tiktok.com/@ai_conditioner" },
      { label: "Instagram", url: "https://www.instagram.com/ai_conditioner/" },
      { label: "CV", url: "#cv" },
      { label: "Scores", url: "#scores" }
    ]
  },

  news: [],

  education: [
    {
      degree: "M.S. in Applied Mathematics",
      institution: "Beijing Computational Science Research Center (CSRC), Graduate School of CAEP",
      period: "2024 – 2027 (Expected)",
      detail: "GPA: 3.18 / 4.00 (32.0 Credits) · Advisor: Prof. Chen Jia · Numerical Analysis (95.0), Applied Modern Algebra (A-, Tsinghua), Large-Scale Scientific Computing (Tsinghua), Finite Element Methods and Applications (CAEP)"
    },
    {
      degree: "B.S. in Mathematics and Applied Mathematics",
      institution: "Xi'an Jiaotong University (XJTU)",
      period: "2020 – 2024",
      detail: "Xi'an, China · Thesis: Trace Reconstruction and Error-Correcting Codes for DNA Data Storage"
    }
  ],

  honors: [
    {
      title: "First-Class Graduate Academic Scholarship (2 Consecutive Years)",
      organizer: "Graduate School of CAEP / Beijing Computational Science Research Center (CSRC)",
      year: "2025, 2026",
      detail: "Awarded consecutively in 2025 and 2026 for graduate academic performance during M.S. study."
    },
    {
      title: "Third Prize, 15th Chinese Mathematics Competitions for College Students (Mathematics Category A)",
      organizer: "Chinese Mathematical Society · Shaanxi Division (provincial level)",
      year: "2023",
      detail: "Awarded to Xi'an Jiaotong University undergraduate Kunjian Wang.",
      certificateUrl: "./assets/cmc-2023-third-prize.pdf"
    }
  ],

  interests: {
    research: [
      {
        title: "Reliable & Resource-Bounded ML Systems",
        description: "Memory-bounded training and inference in pure JAX across GPU/TPU hardware, chunked reverse-mode autodiff, and reproducible systems diagnostics.",
        tags: ["MLSys", "Pure JAX", "Memory-Bounded Training"]
      },
      {
        title: "Formal Verification & Substructural Logic for LLMs",
        description: "Substructural resource invariants (structural, affine, linear), formal verifier feedback, low-VRAM RLVR/GRPO, and anti-shortcut evaluation for language models.",
        tags: ["Formal Verification", "Substructural Logic", "RLVR"]
      },
      {
        title: "Second-Order Neural Optimization & Scientific ML",
        description: "Curvature preconditioning (Woodbury-Nystrom, Gauss-Newton), variational principles, Functional Variational ALM, and neural solvers for high-order PDEs.",
        tags: ["Second-Order Optimization", "SciML", "Neural PDEs"]
      }
    ],
    personal: [
      { name: "AI Coding Workflows", detail: "Exploring agentic developer tools and reproducible research pipelines." },
      { name: "Axiomatization of Mathematics", detail: "Exploring the axiomatic foundations and formal structures of mathematics." },
      { name: "UAVs & Aeromodeling", detail: "Building, tuning, and flying drones and radio-controlled model aircraft." },
      { name: "Extreme Sports", detail: "Bungee jumping, skydiving, and scuba diving." },
      { name: "Geek Interests", detail: "Linux distributions (Arch Linux, Gentoo Linux, NixOS), Android OS customization (migrating domestic OPPO ColorOS to LineageOS and GrapheneOS-derived RestlessOS to resolve domestic-ROM risk-control restrictions for Anthropic's Claude), the Linux graphics stack, and network engineering & debugging." }
    ]
  },

  papers: [
    {
      title: "Learning Substructural Logic and Formal Contracts from Zero-Code Priors: A Controlled Study Across Python, Rust, Stim, and Rattle",
      authors: "Kunjian Wang",
      highlightAuthor: "Kunjian Wang",
      badge: "arXiv:2612.22881",
      topic: "LLM / Formal Verification",
      venue: "arXiv:2612.22881v2 (cs.LG)",
      year: "2026",
      arxivId: "2612.22881",
      arxivUrl: "https://arxiv.org/abs/2612.22881",
      codeUrl: "https://github.com/AI-Conditioner/substructural-logic-rattle-jax",
      tldr: "Compiles canonical stabilizer DAGs (ResourceFlowDAG) 1-to-1 into Structural Python, Affine Move-Only Rust, Linear Stim QEC, and a same-syntax Rattle/AnTT ladder (Rattle-Affine, Rattle-Linear, Rattle-Contract) across 1B DataDecide models on TPU v5e. Exposes a 3.9x verbosity tax (lifting the 512-token cap drives Rust ID Pass@1 from 9.0% to 100%), shows AnTT-proved Rattle-Contract leads at 1M tokens (68.0% vs. 45.0%/56.0%) and reduces OOD semantic errors to 8.3%, while GRPO cuts Stim OOD RVR by 18.3 pp yet all models collapse to 0.0% under physical-ID permutation.",
      abstract: "Whether transformer language models genuinely acquire substructural invariants--unrestricted structural use, affine use-at-most-once ownership, linear use-exactly-once quantum resource conservation, and formally proved contracts--is typically confounded by uneven pretraining exposure, mismatched decode budgets, and non-isomorphic syntax. We compile canonical stabilizer directed acyclic graphs (ResourceFlowDAG) one-to-one into Structural Python, Affine Move-Only Rust (edition 2024), and Linear Stim QEC (evaluated strictly under the classical Stim stabilizer simulator rather than physical quantum hardware), paired with four-way formal verifiers and counterfactual anti-shortcut suites across zero-code, math-only, and code-pretrained 1B DataDecide models on TPU v5e. First, under fixed 512/1,024-token caps, a 3.9x substructural verbosity tax truncates 1,500/1,500 failed Rust rollouts while scoring 100% (7/7) on budget-fitting items; on unconfounded OOD-Scale Stim circuits (100% <= 1,024 tokens), substructural Resource Violation Rate (RVR = 61.7%, or 90.2% of failures) dominates, mirroring Python's 58.3% semantic error rate. Classical code pretraining (dolma1_7) yields positive early OOD-Scale transfer (35.0% vs. 15.0% at 3M tokens, p = 0.00183), while 10-iteration Group Relative Policy Optimization (GRPO) suppresses Stim OOD-Scale RVR by up to 18.3 pp (61.7% -> 43.3%) and Regime-Shift RVR by 10.0 pp (26.7% -> 16.7%). Second, to remove cross-language syntax confounds and test unconfounded Rust, we compile the same DAGs into Anthropic's open-source Rattle compiler and AnTT proof assistant across a same-syntax ladder--Rattle-Affine, Rattle-Linear (no-Drop), and Rattle-Contract (AnTT-proved requires/ensures)--alongside unconfounded Rust (1,536/2,048-token caps). Lifting the 512-token ceiling drives Rust ID Pass@1 from 9.0% to 100% by 6M tokens. Under identical Rattle syntax at 1.0M tokens, Rattle-Contract reaches 68.0% ID Pass@1 (0.0% syntax errors, lowest 0.00209 val loss), significantly outperforming Rattle-Affine (45.0%, p = 0.00019) and Rattle-Linear (56.0%, p = 0.029). All four branches saturate ID at 100% (including 100/100 AnTT-proved programs) by 6M-8M tokens, and OOD-Scale semantic errors fall monotonically from 20.0% (Rust) to 15.0% (Affine), 13.3% (Linear), and 8.3% (Contract). Yet Rattle-Affine achieves higher OOD Pass@1 (8.3% vs. 3.3%) with lower OOD val loss (0.204 vs. 0.296), and every SFT and GRPO model collapses to 0.0% under physical-ID permutation (OOD-Permute-60).",
      bibtex: "@misc{wang2026substructural,\n  title={Learning Substructural Logic and Formal Contracts from Zero-Code Priors: A Controlled Study Across Python, Rust, Stim, and Rattle},\n  author={Kunjian Wang},\n  year={2026},\n  eprint={2612.22881},\n  archivePrefix={arXiv},\n  primaryClass={cs.LG},\n  url={https://arxiv.org/abs/2612.22881}\n}"
    },
    {
      title: "Resolving Variational Antiparallel Equilibrium and Curvature Bottlenecks in Deep Biharmonic PDEs",
      authors: "Kunjian Wang",
      highlightAuthor: "Kunjian Wang",
      badge: "arXiv:2612.16006",
      topic: "AI4PDE / Optimization",
      venue: "arXiv:2612.16006 (cs.LG)",
      year: "2026",
      arxivId: "2612.16006",
      arxivUrl: "https://arxiv.org/abs/2612.16006",
      tldr: "Explains antiparallel equilibrium distortion in penalized fourth-order Deep Ritz objectives, stabilizes subspace natural gradients via chunked Woodbury-Nystrom preconditioning and deterministic tail-guards, and breaks O(1/beta) penalty floors via multiplier-free Functional Variational ALM (F-ALM) across 729 pure-JAX float64 runs.",
      abstract: "Training Deep Ritz neural solvers on fourth-order biharmonic partial differential equations stalls or diverges under squared operator ill-conditioning (kappa^2 growth) and stiff boundary penalties (beta in [10^4, 10^6]). Across 729 double-precision (float64) pure-JAX runs spanning nine 2D and 3D linear and nonlinear biharmonic formulations under an 11.2 GiB memory budget, we establish four mechanistic and algorithmic results: (1) Euler-Lagrange force balance forces interior and boundary gradients into an antiparallel equilibrium (cos -> -1), destroying gradient surgeries (ConFIG, PCGrad) while natural-gradient preconditioning lifts secondary curvature lambda_10 by 3,136x over Adam; (2) we prove exact O(beta^-1) penalty floors with transient below-floor crossover, premature VarPro collapse, and O(d^2) Hard-BC corner drift; (3) overlapping subspace cycling, 256-point chunked jacrev (11.7x VRAM reduction), Woodbury/Nystrom preconditioning, Safe-VarPro, and a deterministic probe tail-guard allow skip-free Plain-MLP to match RitzNet at 3.1x lower 3D memory; and (4) multiplier-free Functional Variational ALM (F-ALM) replays frozen stage checkpoints via shifted boundary targets without altering the Gauss-Newton matrix, outperforming baselines by 12.4x-28.9x (p < 0.008) on cubic nonlinear biharmonic PDEs and zero-teacher cold starts.",
      codeUrl: "https://github.com/AI-Conditioner/deep-biharmonic-spring-falm",
      bibtex: "@misc{wang2026biharmonic,\n  title={Resolving Variational Antiparallel Equilibrium and Curvature Bottlenecks in Deep Biharmonic PDEs},\n  author={Kunjian Wang},\n  year={2026},\n  eprint={2612.16006},\n  archivePrefix={arXiv},\n  primaryClass={cs.LG},\n  url={https://arxiv.org/abs/2612.16006}\n}"
    }
  ],

  cv: {
    pdfUrl: "./assets/Kunjian_Wang_CV_EN.pdf"
  },

  // 官方成绩与成绩单（覆盖 assets/ 下的全部 3 份 PDF 文件）
  scores: [
    {
      visible: true,
      name: "GRE General Test",
      overall: "323 + 3.5",
      overallLabel: "Total Score",
      date: "Nov 16, 2025",
      note: "Official ETS Test Taker Score Report",
      reportPdfUrl: "./assets/gre-score.pdf",
      breakdown: [
        { label: "Verbal Reasoning", value: "155 (64th %ile)" },
        { label: "Quantitative Reasoning", value: "168 (80th %ile)" },
        { label: "Analytical Writing", value: "3.5 (40th %ile)" }
      ]
    },
    {
      visible: true,
      name: "GRE Mathematics Subject Test",
      overall: "900",
      overallLabel: "90th Percentile",
      date: "Oct 26, 2025",
      note: "Official ETS Subject Test Score Report",
      reportPdfUrl: "./assets/gre-score.pdf",
      breakdown: [
        { label: "Test Subject", value: "Mathematics" },
        { label: "Scaled Score", value: "900" },
        { label: "Percentile", value: "90th" }
      ]
    },
    {
      visible: true,
      name: "TOEFL iBT",
      overall: "5.0 / 6",
      overallLabel: "100 / 120 · CEFR C1",
      date: "Apr 11, 2026",
      note: "MyBest Scores match Apr 11, 2026 sitting",
      reportPdfUrl: "./assets/toefl-score.pdf",
      breakdown: [
        { label: "Reading", value: "6.0 / 6" },
        { label: "Listening", value: "5.5 / 6" },
        { label: "Writing", value: "4.5 / 6" },
        { label: "Speaking", value: "3.0 / 6" }
      ]
    },
    {
      visible: true,
      name: "M.S. Graduate Transcript (GSCAEP · CSRC)",
      overall: "3.18 / 4.00",
      overallLabel: "GPA · 32.0 Credits",
      date: "Dec 8, 2026",
      note: "Applied Mathematics · Official English Graduate Transcript",
      reportPdfUrl: "./assets/GSCAEP%20EN%20transcript.pdf",
      breakdown: [
        { label: "Numerical Analysis", value: "95.0" },
        { label: "Applied Modern Algebra", value: "A-" },
        { label: "Large-Scale Scientific Computing", value: "B" },
        { label: "Proposal & Mid-term", value: "Pass (Dec 2025 / Jul 2026)" }
      ]
    }
  ]
};
