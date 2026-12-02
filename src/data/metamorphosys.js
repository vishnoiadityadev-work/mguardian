import { Database, LayoutDashboard, ListChecks, Radio, Sparkles, TrendingUp, Workflow } from 'lucide-react';

export const METAMORPHOSYS_WEBSITE_URL = 'https://meta.theguardiancorp.com/cockpit';
export const METAMORPHOSYS_PAGE_PATH = '/metamorphosys';

export const cockpitViews = [
  {
    id: 'overview',
    icon: LayoutDashboard,
    label: 'Overview',
    heading: 'AI Cockpit',
    metricLabel: 'Workflow activity',
    statusLabel: 'Workflow overview',
    highlights: [
      { title: 'Knows', summary: 'Living inventory of everything your organization is composed of.' },
      { title: 'Learns', summary: 'Discovers operational signals & market intelligence continuously.' },
      { title: 'Recommends', summary: 'Tells leadership what to execute next, ordered by business impact.' },
    ],
  },
  {
    id: 'workflows',
    icon: Workflow,
    label: 'Workflows',
    heading: 'Centralized Workflow Control',
    metricLabel: 'Execution velocity',
    statusLabel: 'Active streams',
    highlights: [
      { title: 'Cross-Team Alignment', summary: 'Unified project pipelines synchronizing engineering, ops, and leadership.' },
      { title: 'Bottleneck Detection', summary: 'Automatic identification of stalled dependencies across initiatives.' },
      { title: 'Delivery SLA Tracking', summary: 'Real-time milestone confidence scoring across every business unit.' },
    ],
  },
  {
    id: 'signals',
    icon: Radio,
    label: 'Signals',
    heading: 'AI-Native Signal Intelligence',
    metricLabel: 'Signal throughput',
    statusLabel: 'Telemetry health',
    highlights: [
      { title: 'Internal Telemetry', summary: 'Continuous ingestion from ERP, CRM, ticketing, and delivery systems.' },
      { title: 'Market Intelligence', summary: 'Automated external monitoring for regulatory and competitive shifts.' },
      { title: 'Early Risk Alerts', summary: 'Proactive anomaly detection before schedule or budget impact occurs.' },
    ],
  },
  {
    id: 'next-actions',
    icon: ListChecks,
    label: 'Next actions',
    heading: 'Impact Prioritization Queue',
    metricLabel: 'Projected ROI lift',
    statusLabel: 'Readiness index',
    highlights: [
      { title: 'Ranked Initiatives', summary: 'Top decisions ranked strictly by forecasted strategic and financial return.' },
      { title: 'Resource Rebalancing', summary: 'One-click recommendations to shift capacity to highest-leverage work.' },
      { title: 'Executive Briefings', summary: 'Instant decision-ready summaries tailored for founders and C-suite teams.' },
    ],
  },
];

export const cockpitPillars = [
  {
    icon: Database,
    title: 'Knows',
    subtitle: 'Living Inventory',
    summary: 'Living inventory of everything your organization is composed of.',
    body: 'A living inventory of everything your organization is composed of, bringing fragmented tools into a single source of operational clarity.',
  },
  {
    icon: Sparkles,
    title: 'Learns',
    subtitle: 'Signal Discovery',
    summary: 'Discovers operational signals & market intelligence continuously.',
    body: 'Continuously discovers new operational signals, market intelligence, and enterprise data from the public web and internal systems.',
  },
  {
    icon: TrendingUp,
    title: 'Recommends',
    subtitle: 'Impact Prioritization',
    summary: 'Tells leadership what to execute next, ordered by business impact.',
    body: 'Tells leadership and teams precisely what to execute next, ordered strictly by highest business impact and operational return.',
  },
];

export const platformCapabilities = [
  {
    title: 'Dashboard',
    description: 'Executive clarity across every initiative, department, and operational metric inside one unified command workspace.',
  },
  {
    title: 'Centralized Workflow Control',
    description: 'Coordinate multi-team workflows, milestones, and handoffs seamlessly without jumping across disconnected spreadsheets.',
  },
  {
    title: 'AI-Native Signal Intelligence',
    description: 'Continuously ingests public web signals and internal system telemetry to surface opportunities and risks early.',
  },
  {
    title: 'Secure Enterprise Access',
    description: 'Built with role-based permissions, workspace boundaries, and audit-ready enterprise data governance.',
  },
  {
    title: 'Scalable Cloud Architecture',
    description: 'Engineered to support growing startups, multi-entity enterprises, and cross-border operations effortlessly.',
  },
  {
    title: 'Enterprise Ready',
    description: 'Deployed in real international PMO and technology environments delivering measurable operational leverage from day one.',
  },
];
