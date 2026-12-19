// Demo telemetry for Frontier 2027 Personal AI Observatory.
// Replace this file with your own mined telemetry (see skills/frontier-observatory/SKILL.md).

export const TELEMETRY = {
  snapshotDate: '2026-12-19',
  profile: {
    ownerName: 'Alex Rivera',
    shortName: 'ALEX',
    handle: '@alexrivera',
    brandLabel: 'Frontier',
    badgeLabel: 'OBSERVATORY // 2027',
    cityCode: 'UTC',
    timeZone: 'Europe/London',
    eyebrow: 'PERSONAL AI OBSERVATORY · ALEX RIVERA (DEMO)',
    ledeHtml: 'Your GitHub output jumped <strong>6.1×</strong> after November 2025. Yet <strong>94.2%</strong> of it is private, <strong>1</strong> agent loop runs on schedule, and <strong>24 projects</strong> pull you back toward linear speed.',
    essayUrl: 'https://x.com/eladgil/status/2133665154470683001',
    essayLabel: 'Elad Gil · Dec 17 ↗',
    secondaryLinkUrl: 'https://wolkie.app',
    secondaryLinkLabel: 'Deploy on Wolkie ↗',
    footerLeft: 'FRONTIER 2027 · PERSONAL AI OBSERVATORY TEMPLATE',
    footerRight: 'DEMO DATASET · RUN MINE_TELEMETRY.PY TO REPLACE WITH YOUR OWN DATA',
    storageKey: 'frontier.observatory.v1'
  },
  kpis: [
    { href: '#inflection', label: '01 · Post-Nov ’25 Velocity', val: '6.1×', cls: 'hot', sub: '1.9 → 11.6/day · 3,420 in ’26' },
    { href: '#gravity', label: '02 · Stealth Dark Matter', val: '94.2%', cls: 'cyan', sub: '3,222 private vs 198 public' },
    { href: '#gravity', label: '03 · Multi-Repo Entropy', val: '88d', cls: '', sub: '2–6 repos/day · 24 active repos' },
    { href: '#granola', label: '04 · Autonomous Swarms', val: '1', cls: 'warn', sub: '210 manual sessions · 3 stalled' },
    { href: '#granola', label: '05 · Meeting Memory', val: '38', cls: '', sub: 'Sync lagged 21d in Q4 peak' }
  ],
  heroOrbits: [
    { a: -0.44, u: 0.68, v: 0.25, t0: -0.78, color: '#ff6b2b', cls: '', forceLeft: true, name: 'NovaCloud', sub: 'Primary bet · EU PaaS', target: 'novacloud' },
    { a: 0.48, u: 0.65, v: 0.31, t0: 3.58, color: '#ff9a62', cls: '', name: 'OpsPilot', sub: '920 commits · 4 pilots', target: 'opspilot' },
    { a: -0.78, u: 0.56, v: 0.44, t0: 2.88, color: '#5cc8ff', cls: 'cyan-node', name: 'Advisory', sub: '38 calls · linear hours', target: 'advisory' },
    { a: 0.14, u: 0.72, v: 0.22, t0: 0.72, color: '#5cc8ff', cls: 'cyan-node', forceLeft: true, name: 'FastAgent', sub: 'Local benchmark · stealth', target: 'fastagent' },
    { a: 0.92, u: 0.52, v: 0.44, t0: 1.72, color: '#a78bfa', cls: 'violet-node', name: '24 Repos', sub: '88 split days', target: 'weekend-toys' }
  ],
  inflectionCopy: {
    headline: 'Your personal 14.8× inflection curve',
    descHtml: 'Elad Gil pins November 2025 (Claude Opus 4.5) as the moment agentic coding crystallized. This demo builder’s output jumped <strong>5.4× that month</strong> (46 → 248), climbing from 231 contributions in 2024 to 3,420 in 2026.',
    peakBadge: 'PEAK OCT ’26 · 640',
    peakLegend: 'Oct 14 ’26 · 112 commits / 6 repos',
    peakHourLabel: '15:00',
    peakHourCount: '342',
    circadianSubtitle: 'PEAK 14:00–16:00 + 21:00'
  },
  github: {
    totals: { y2024: 231, y2025: 1180, y2026: 3420 },
    private2026: 3222,
    public2026: 198,
    publicCommits2026: 198,
    stealthRatio: 94.2,
    preNov2025Daily: 1.9,
    postNov2025Daily: 11.6,
    inflectionMultiplier: 6.1,
    twoYearMultiplier: 14.8,
    activeDays2026: 214,
    maxStreak2026: 16,
    peakDay: { date: '2026-10-14', count: 112, repos: 6 },
    orgs: ['novacloud-dev', 'rivera-labs', 'client-alpha'],
    monthly: [
      { m: '2024-01', v: 8 }, { m: '2024-02', v: 12 }, { m: '2024-03', v: 19 }, { m: '2024-04', v: 14 },
      { m: '2024-05', v: 22 }, { m: '2024-06', v: 31 }, { m: '2024-07', v: 29 }, { m: '2024-08', v: 18 },
      { m: '2024-09', v: 25 }, { m: '2024-10', v: 17 }, { m: '2024-11', v: 16 }, { m: '2024-12', v: 20 },
      { m: '2025-01', v: 34 }, { m: '2025-02', v: 41 }, { m: '2025-03', v: 78 }, { m: '2025-04', v: 64 },
      { m: '2025-05', v: 58 }, { m: '2025-06', v: 95 }, { m: '2025-07', v: 112 }, { m: '2025-08', v: 88 },
      { m: '2025-09', v: 126 }, { m: '2025-10', v: 46 }, { m: '2025-11', v: 248, event: 'Opus 4.5 · Singularity Ramp' }, { m: '2025-12', v: 190 },
      { m: '2026-01', v: 280 }, { m: '2026-02', v: 240 }, { m: '2026-03', v: 310 }, { m: '2026-04', v: 195 },
      { m: '2026-05', v: 210 }, { m: '2026-06', v: 175 }, { m: '2026-07', v: 340 }, { m: '2026-08', v: 365 },
      { m: '2026-09', v: 225 }, { m: '2026-10', v: 640, event: 'Peak Storm · 112/day · 6 repos' }, { m: '2026-11', v: 230 }, { m: '2026-12', v: 210 }
    ],
    byDow: [
      { d: 'Mon', v: 610 }, { d: 'Tue', v: 720 }, { d: 'Wed', v: 685 },
      { d: 'Thu', v: 740 }, { d: 'Fri', v: 415 }, { d: 'Sat', v: 165 }, { d: 'Sun', v: 85 }
    ]
  },
  localGit: {
    reposScanned: 42,
    commits2026: 2680,
    aiCoauthored: 194,
    byHour: [6, 2, 0, 0, 0, 0, 4, 28, 86, 152, 210, 290, 240, 285, 330, 342, 310, 145, 72, 58, 96, 112, 36, 18],
    splitDaysPct: '44.9%',
    contextSwitch: [
      { repos: '1 repo', days: 108, pct: 55.1 },
      { repos: '2 repos', days: 54, pct: 27.6 },
      { repos: '3 repos', days: 22, pct: 11.2 },
      { repos: '4 repos', days: 8, pct: 4.1 },
      { repos: '5+ repos', days: 4, pct: 2.0 }
    ],
    brainFreezeTitle: 'REFLECTION LAG PARADOX',
    brainFreezeHtml: 'Your markdown notes stopped updating right after your <strong>6-repo / 112-commit peak</strong>. When agentic velocity goes vertical, manual note-taking snaps unless automated.'
  },
  agentFleet: {
    subtitle: '210 SESSIONS · 1 SCHEDULED',
    listHeader: 'HEAVIEST MANUAL SESSIONS (SYNCHRONOUS BOTTLENECK)',
    models: [
      { name: 'Frontier Reasoning', threads: 132, color: '#ff6b2b' },
      { name: 'Fast Multimodal', threads: 48, color: '#5cc8ff' },
      { name: 'Code Specialist', threads: 22, color: '#a78bfa' },
      { name: 'Local / Open Weights', threads: 8, color: '#64748b' }
    ],
    heaviest: [
      { title: 'Full Design System Rewrite', project: 'novacloud', items: 1420 },
      { title: 'Legacy API Migration', project: 'client-alpha', items: 1180 },
      { title: 'MCP Discovery & Evals', project: 'novacloud', items: 890 },
      { title: 'Recruiting Pipeline Audit', project: 'opspilot', items: 740 }
    ]
  },
  granola: {
    sectionEyebrow: '03 / MEETINGS + TRACKER INTELLIGENCE · 38 NOTES ANALYZED',
    headline: 'Your own calls already flagged the 2027 shifts',
    descHtml: 'Mining your plain-text meeting notes and issue tracker reveals where you anticipated Elad’s thesis months early—and where autonomous execution still stalls in Todo.',
    spectrumTopRight: '42% AGENT-CENTRIC',
    smokingGunTitle: 'TRACKER SMOKING GUN · OPS-114',
    smokingGunHtml: '<strong>41 days in Todo:</strong> “Deploy nightly autonomous triage worker and enable eval alerts.” Core product shipped 920 commits, yet the background swarm remains switched off.',
    themes: [
      { label: 'Agents / Swarms', count: 16, pct: 42 },
      { label: 'Product Delivery', count: 14, pct: 37 },
      { label: 'MCP / Tooling', count: 11, pct: 29 },
      { label: 'Client Pilots', count: 10, pct: 26 },
      { label: 'Security / Gov', count: 8, pct: 21 },
      { label: 'Pricing / Equity', count: 6, pct: 16 }
    ],
    dossiers: [
      {
        id: 'gov',
        date: '2026-09-24',
        leadDays: '84 days before Elad',
        source: 'Meeting Notes · Enterprise Architecture Review',
        eladChapter: 'Governance of Agents & Cyber Debt',
        headline: 'You proposed scoped Agent Principal IDs before the market caught up',
        quote: '“The real risk isn’t an error—it’s an agent with write credentials failing silently.”',
        facts: [
          'Scoped strict deny-rules and isolated sandboxes for automated database and deployment tools.',
          'Separated read-only discovery tokens from destructive write approvals.',
          'Aligns directly with Elad’s 2027 Governance of Agents & Cyber Debt thesis.'
        ],
        action: 'Turn your sandbox and approval architecture into a public trust page and automated audit check.'
      },
      {
        id: 'split',
        date: '2026-07-12',
        leadDays: 'Live 99% vs 1% Split',
        source: 'Meeting Notes · Client AI Enablement',
        eladChapter: 'The 99% vs 1% & Deployment Gap',
        headline: 'Generous token budgets still leave teams split 50/50',
        quote: '“Half the team writes custom agent skills; the other half still reviews every line manually.”',
        facts: [
          'Token access is no longer the bottleneck—workflow redesign and eval confidence are.',
          'Legacy two-human review gates neutralize 10× coding speed unless paired with automated test harnesses.'
        ],
        action: 'Sell measurable workflow redesign + eval suites instead of generic advisory hours.'
      },
      {
        id: 'focus',
        date: '2026-10-04',
        leadDays: 'Mirror Principle',
        source: 'Meeting Notes · Q4 Strategy Sync',
        eladChapter: 'Exponential vs Linear & Give Up Faster',
        headline: 'You pushed for fewer, deeper bets—while maintaining 24 repos',
        quote: '“Drop small one-off engagements and concentrate on one compounding platform.”',
        facts: [
          '88 active coding days in 2026 were split across 2 to 6 repositories.',
          'Side experiments sharpen intuition but steal morning focus from the primary exponential vehicle.'
        ],
        action: 'Protect Mon–Thu mornings for your #1 bet and quarantine experiments to Friday afternoons.'
      },
      {
        id: 'swarm',
        date: '2026-10-18',
        leadDays: '41 Days Stalled',
        source: 'Issue Tracker · OPS-114',
        eladChapter: 'Virtual Agentic Departments',
        headline: '920 commits shipped—yet the nightly worker sits in Todo',
        quote: '“Manual piloting feels productive until your calendar becomes the hard cap.”',
        facts: [
          '210 manual agent sessions vs only 1 scheduled background task.',
          'Shipping one eval-backed nightly worker immediately breaks the single-operator ceiling.'
        ],
        action: 'Ship OPS-114 this week and review weekly eval scores instead of individual runs.'
      }
    ]
  },
  galaxy: [
    { id: 'novacloud', name: 'NovaCloud', kind: 'exp', mass: 460, public: true, note: 'Primary exponential vehicle · Agent-native EU PaaS with MCP discovery and isolated sandboxes.', metric: '460 commits · Primary bet' },
    { id: 'opspilot', name: 'OpsPilot', kind: 'exp', mass: 920, public: false, note: 'Vertical workflow SaaS with 4 active pilot teams; background runner OPS-114 still queued.', metric: '920 commits · 4 pilots' },
    { id: 'fastagent', name: 'FastAgent', kind: 'probe', mass: 185, public: false, note: 'High-speed local computer-use prototype; strong public signal if benchmarked and open-sourced.', metric: '185 commits · Stealth probe' },
    { id: 'evalkit', name: 'EvalKit', kind: 'probe', mass: 120, public: true, note: 'Reusable eval harness for coding-agent regression testing.', metric: '120 commits · Public' },
    { id: 'advisory', name: 'Client Alpha', kind: 'linear', mass: 540, public: false, note: 'High-trust consulting delivery; profitable cashflow but linear time-for-money ceiling.', metric: '540 commits · Consulting' },
    { id: 'infra-ops', name: 'HomeLab / Ops', kind: 'linear', mass: 110, public: false, note: 'Personal server and compliance automation.', metric: '110 commits · Ops' },
    { id: 'weekend-toys', name: 'Side Quests (12)', kind: 'debris', mass: 195, public: true, note: 'Fun weekend experiments and micro-apps; cap strictly to Friday afternoons.', metric: '12 repos · Debris belt' },
    { id: 'notes-brain', name: 'Notes Vault', kind: 'probe', mass: 75, public: false, note: 'Personal markdown brain and meeting archive.', metric: '75 commits · Sync lag' }
  ],
  simulator: {
    baseline: { focus: 35, swarms: 1, pub: 6, econ: 1.6 },
    target: { focus: 75, swarms: 5, pub: 20, econ: 2.8 },
    baselineFocusNote: 'Real baseline: 35% (88 split days across 24 active repos)',
    baselineSwarmsNote: 'Real baseline: 1 scheduled loop · OPS-114 still Todo',
    baselinePublicNote: 'Real baseline: 5.8% (198 public vs 3,222 private)',
    baselineEconNote: 'Real baseline: mixed consulting + early product pilots'
  },
  pillars: [
    {
      id: 0, short: 'Focus', tag: '01 / EXPONENTIAL CONCENTRATION',
      title: 'Kill repo sprawl & crown one 2027 horse',
      evidence: '88 split days across 24 repos diluted morning deep work.',
      baseScore: 38,
      actions: [
        'Name one primary exponential vehicle for Q1 2027 and assign an explicit owner or pause gate for every other track.',
        'Protect Mon–Thu mornings exclusively for the primary bet; quarantine experiments to Friday afternoon.',
        'Set a 90-day unaided repeat-usage gate to decide whether to double down or pivot.'
      ]
    },
    {
      id: 1, short: 'Swarms', tag: '02 / AUTONOMOUS DEPARTMENTS',
      title: 'Graduate from manual piloting to eval-gated swarms',
      evidence: '210 manual coding sessions vs only 1 scheduled background task.',
      baseScore: 28,
      actions: [
        'Close stalled background-runner tickets (OPS-114) and switch on recurring autonomous runs.',
        'Deploy 3 scheduled loops: error-signal triage, nightly meeting-notes distillation, and weekly eval regression.',
        'Move from reviewing every output to reviewing weekly eval pass rates and escalation alerts.'
      ]
    },
    {
      id: 2, short: 'AI Taste', tag: '03 / AGENT-CHOSEN TOOLS',
      title: 'Optimize your flagship product for agent discovery',
      evidence: 'In 2027, coding agents select infrastructure before humans ever read a landing page.',
      baseScore: 52,
      actions: [
        'Publish a crisp Agent Skill (SKILL.md) + MCP discovery endpoint with zero-ceremony onboarding.',
        'Benchmark 3 frontier agents cold-starting your product and fix every point where they stall.',
        'Expose clear permissions, spend limits, and recovery steps in machine-readable docs.'
      ]
    },
    {
      id: 3, short: 'Equity', tag: '04 / DEPLOYMENT GAP MONETIZATION',
      title: 'Shift from linear hours to outcome & equity leverage',
      evidence: 'Enterprise teams have token budgets but lack workflow rewiring.',
      baseScore: 44,
      actions: [
        'Equip delivery teams with reusable agent harnesses priced on measurable cost-per-case improvement.',
        'Convert at least two upcoming advisory deals into rev-share, product licenses, or equity.',
        'Stop taking pure hourly engagements unless they directly fund or dogfood your flagship product.'
      ]
    },
    {
      id: 4, short: 'Cyber', tag: '05 / OFFENSIVE RED-TEAMING',
      title: 'Red-team your own attack surface before 2027 swarms hit',
      evidence: 'Multi-tenant apps, inbound untrusted content, and personal servers carry high blast radius.',
      baseScore: 46,
      actions: [
        'Schedule an automated adversarial swarm covering tenant isolation, auth boundaries, and prompt injection.',
        'Audit secrets, dependency chains, and least-privilege tokens across all production hosts.',
        'Run one end-to-end backup restore and incident-recovery drill.'
      ]
    },
    {
      id: 5, short: 'Signal', tag: '06 / EXIT STEALTH DARK MATTER',
      title: 'Break out of 94% private output into the frontier orbit',
      evidence: '94.2% of 2026 contributions are private; high-craft work stays invisible externally.',
      baseScore: 22,
      actions: [
        'Ship one public benchmarked artifact per month (short demo video + reproducible repo + write-up).',
        'Use public frontier proof to engage model-lab DevRel, early-access programs, and compute credits.',
        'Build relationships with exponential-minded seed partners before your next inflection point.'
      ]
    }
  ]
};
