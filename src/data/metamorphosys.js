import { Compass, Layers, Sparkles, TrendingUp, Users, Workflow, Zap } from 'lucide-react';

export const METAMORPHOSYS_WEBSITE_URL = 'https://meta.theguardiancorp.com/cockpit';
export const METAMORPHOSYS_PAGE_PATH = '/metamorphosys';

export const METAMORPHOSYS_STAGES = [
  {
    id: 'information',
    step: '01',
    title: 'Information',
    headline: 'Bring daily business information together.',
    summary:
      'Unites everyday activity across customers, team members, projects, communication, finances, and operations so nothing stays scattered.',
  },
  {
    id: 'intelligence',
    step: '02',
    title: 'Intelligence',
    headline: 'Understand what is happening across your business.',
    summary:
      'Goes beyond storing numbers or showing static charts to build a Living Understanding of your processes and spot what needs attention.',
  },
  {
    id: 'action',
    step: '03',
    title: 'Action',
    headline: 'Turn understanding into coordinated workflows.',
    summary:
      'Identifies what needs to happen next and moves routine operations forward through intelligent automation without constant manual chasing.',
  },
  {
    id: 'growth',
    step: '04',
    title: 'Growth',
    headline: 'Free your time to grow the business.',
    summary:
      'Helps lean 1–2 person teams and growing companies operate with clarity and run daily routines on Autopilot.',
  },
];

export const cockpitViews = [
  {
    id: 'nucleus',
    icon: Layers,
    label: 'Nucleus',
    heading: 'Nucleus · Living Understanding',
    metricLabel: 'Connected Business View',
    statusLabel: 'Central Hub',
    highlights: [
      { title: 'Living Understanding', summary: 'Builds an evolving picture of how your business actually operates.' },
      { title: 'All Daily Areas', summary: 'Brings customers, team work, projects, finances, and communication together.' },
      { title: 'Plain-Language Clarity', summary: 'Communicates what matters clearly without technical jargon.' },
    ],
  },
  {
    id: 'early-prophase',
    icon: Sparkles,
    label: 'Early Prophase',
    heading: 'Stage 01 · Early Prophase',
    metricLabel: 'Foundation & Discovery',
    statusLabel: 'Stage 01 Active',
    highlights: [
      { title: 'Company & Knowledge', summary: 'Organizes your company profile, core knowledge base, and website analysis.' },
      { title: 'Signals & ICP', summary: 'Builds clarity around your Ideal Customer Profile (ICP) and market signals.' },
      { title: 'Recommendations & Activity', summary: 'Tracks ongoing activity and surfaces clear initial recommendations.' },
    ],
  },
  {
    id: 'prophase',
    icon: Workflow,
    label: 'Prophase',
    heading: 'Stage 02 · Prophase',
    metricLabel: 'Information → Intelligence',
    statusLabel: 'Stage 02',
    highlights: [
      { title: 'Connected Information', summary: 'Links information across daily workflows so nothing stays isolated.' },
      { title: 'Operational Context', summary: 'Understands how customers, projects, and team responsibilities relate.' },
      { title: 'Pattern Clarity', summary: 'Moves beyond scattered sheets into structured business understanding.' },
    ],
  },
  {
    id: 'metaphase',
    icon: Compass,
    label: 'Metaphase',
    heading: 'Stage 03 · Metaphase',
    metricLabel: 'Intelligence → Alignment',
    statusLabel: 'Stage 03',
    highlights: [
      { title: 'Prioritized Focus', summary: 'Aligns operations around what needs attention across the business.' },
      { title: 'ZEN Mode Calm', summary: 'Keeps owners and small teams focused without dashboard clutter.' },
      { title: 'Shared Visibility', summary: 'Gives founders a clear operating picture at a glance.' },
    ],
  },
  {
    id: 'anaphase',
    icon: Zap,
    label: 'Anaphase',
    heading: 'Stage 04 · Anaphase',
    metricLabel: 'Intelligence → Action',
    statusLabel: 'Stage 04',
    highlights: [
      { title: 'Coordinated Workflows', summary: 'Turns business understanding into connected action across operations.' },
      { title: 'Guided Follow-Through', summary: 'Moves routine steps forward instead of waiting on manual chasing.' },
      { title: 'Fewer Bottlenecks', summary: 'Highlights what needs movement before delays compound.' },
    ],
  },
  {
    id: 'telophase',
    icon: TrendingUp,
    label: 'Telophase',
    heading: 'Stage 05 · Telophase',
    metricLabel: 'Action → Growth',
    statusLabel: 'Stage 05 · Autopilot',
    highlights: [
      { title: 'Run on Autopilot', summary: 'Helps routine operations run cohesively with minimal manual intervention.' },
      { title: 'Owner Freedom', summary: 'Frees 1–2 person teams and founders from constant day-to-day oversight.' },
      { title: 'Built to Scale', summary: 'Supports efficient growth as processes mature inside Meta-Morphosys.' },
    ],
  },
];

export const cockpitPillars = [
  {
    step: '01',
    icon: Layers,
    title: 'Nucleus',
    subtitle: 'Living Digital Representation',
    summary: 'Unifies customers, projects, finances, and operations into one shared understanding.',
    body: 'Instead of isolating records across disconnected apps, Nucleus maintains a living picture of what the business knows and needs.',
  },
  {
    step: '02',
    icon: Sparkles,
    title: 'ZEN Mode',
    subtitle: 'Clarity Without Noise',
    summary: 'Gives business owners a calm view of what genuinely requires focus.',
    body: 'Designed so small business owners never get overwhelmed by cluttered dashboards or confusing technical terminology.',
  },
  {
    step: '03',
    icon: Workflow,
    title: 'Living Understanding',
    subtitle: 'Beyond Static Reports',
    summary: 'Understands processes as they unfold rather than merely displaying historical charts.',
    body: 'Spots connections, bottlenecks, and upcoming priorities across day-to-day business activity.',
  },
  {
    step: '04',
    icon: TrendingUp,
    title: 'Autopilot',
    subtitle: 'Less Manual Overhead',
    summary: 'Moves routine business operations toward coordinated, intelligent execution.',
    body: 'Built around one goal: your business should not depend on you managing every single activity manually.',
  },
];

export const TRADITIONAL_VS_META = [
  {
    aspect: 'Information',
    traditional: 'Stores information in disconnected folders and tables',
    metamorphosys: 'Understands information across the whole business',
  },
  {
    aspect: 'Visibility',
    traditional: 'Displays static dashboards you must interpret yourself',
    metamorphosys: 'Develops a Living Understanding and surfaces clear insights',
  },
  {
    aspect: 'Initiative',
    traditional: 'Waits passively for manual instructions',
    metamorphosys: 'Identifies what needs to happen next',
  },
  {
    aspect: 'Workflows',
    traditional: 'Automates isolated individual tasks',
    metamorphosys: 'Coordinates connected business operations',
  },
  {
    aspect: 'Owner Load',
    traditional: 'Requires constant day-to-day management',
    metamorphosys: 'Moves your business toward Autopilot',
  },
];

export const WHY_BUSINESSES_NEED_IT = [
  {
    step: '01',
    icon: Users,
    title: 'Information Gets Scattered',
    body: 'Customers, team messages, project files, and finances drift into separate tools, making it hard to see the full picture.',
  },
  {
    step: '02',
    icon: Zap,
    title: 'Processes Grow Complicated',
    body: 'What works with sticky notes early on breaks down quickly as daily handoffs and responsibilities multiply.',
  },
  {
    step: '03',
    icon: Compass,
    title: 'Owners Run Operations Instead of Growing',
    body: 'Lean 1–2 person teams and founders end up managing every routine step manually instead of focusing on customers and growth.',
  },
];

export const TRANSFORMATION_ROADMAP = [
  {
    phase: 'Early Prophase',
    focus: 'Company, Knowledge & Signals',
    note: 'Establishes Company context, Knowledge, Signals, ICP, Website Analysis, Recommendations, and Activity.',
  },
  {
    phase: 'Prophase',
    focus: 'Structured Information',
    note: 'Connects customers, team activity, projects, finances, and communication in one clear structure.',
  },
  {
    phase: 'Metaphase',
    focus: 'Aligned Intelligence',
    note: 'Organizes operational priorities so patterns, dependencies, and needs stay visible at a glance.',
  },
  {
    phase: 'Anaphase',
    focus: 'Coordinated Action',
    note: 'Moves workflows and routine tasks forward cleanly without constant manual intervention.',
  },
  {
    phase: 'Telophase',
    focus: 'Growth on Autopilot',
    note: 'Establishes a calm, self-sustaining rhythm that frees business owners to focus on scaling.',
  },
];

export const platformCapabilities = [
  {
    title: 'One Connected Platform',
    description: 'Brings customers, projects, team activity, communication, finances, and operations into a unified operating layer.',
  },
  {
    title: 'Built for Small & Lean Teams',
    description: 'Makes intelligent AI and business automation approachable for 1–2 person businesses without technical jargon.',
  },
  {
    title: 'Nucleus & Living Understanding',
    description: 'Maintains a continuously evolving understanding of how your business runs rather than showing a static snapshot.',
  },
  {
    title: 'Calm Visibility in ZEN Mode',
    description: 'Filters operational noise so you see what needs attention right now and make confident decisions faster.',
  },
  {
    title: 'From Insights to Real Action',
    description: 'Connects understanding directly to practical workflows and day-to-day coordination instead of stopping at charts.',
  },

];
