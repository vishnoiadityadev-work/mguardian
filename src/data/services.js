import { Banknote, Briefcase, Scale, SquareCode, UserRound } from 'lucide-react';

export const coreServices = [
  {
    id: 'consultation',
    icon: UserRound,
    title: 'Business Consultation & Assessment',
    detail: 'Full-service consulting, from market entry readiness to process optimization and governance.',
    detailTitle: 'Business Consulting & Assessment',
    capabilities: [
      'Process Optimization & Analysis',
      'Development of Actionable Roadmaps',
      'Market Entry & Operational Readiness',
      'Organizational Restructuring & Governance',
    ],
    href: 'https://theguardiancorp.com/business-consultation-assessment',
  },
  {
    id: 'project-management',
    icon: Briefcase,
    title: 'Project Management',
    detail: 'Disciplined project initiation, planning, execution, and handover within fixed budgets and timelines.',
    detailTitle: 'End-to-End PMO Delivery',
    capabilities: [
      'Initiation & Detailed Planning',
      'Execution, Monitoring & Handover',
      'Rigorous Risk Management',
      'Optimized Resource Allocation',
      'Stakeholder Coordination',
    ],
    href: 'https://theguardiancorp.com/project-managment',
  },
  {
    id: 'it-services',
    icon: SquareCode,
    title: 'IT Services',
    detail: 'Custom software engineering, modern web applications, and ERP consulting built for scale.',
    detailTitle: 'Integrated Technology Solutions',
    capabilities: [
      'Mission-Critical Applications',
      'Custom Software Engineering',
      'Digital Transformation Strategy',
      'Web Design & Data Analytics',
      'SEO & Content Marketing',
    ],
  },
  {
    id: 'project-finance',
    icon: Banknote,
    title: 'Project Finance',
    detail: 'Capital advisory, venture evaluation, and investor-ready structuring for project solvency and growth.',
    detailTitle: 'Capital Advisory & Structuring',
    capabilities: [
      'Strategic Venture Evaluation',
      'Finance-Ready Investor Structuring',
      'Detailed Project Reports (DPR)',
      'Risk-Adjusted Return Profiling',
    ],
  },
  {
    id: 'legal-compliance',
    icon: Scale,
    title: 'Legal & Compliance Services',
    detail: 'Delivered by The Guardian Legal Shelter: entity licensing, structuring, and compliance across jurisdictions.',
    detailTitle: 'The Guardian Legal Shelter',
    capabilities: [
      'Cross-Border Entity Setup & Licensing',
      'Corporate Structuring Across Markets',
      'Regulatory Framework Compliance',
      'Proactive Commercial Risk Mitigation',
    ],
  },
];

export const homepageCoreServices = coreServices.slice(0, 4);

export const deliveryImpact = [
  {
    step: '01',
    title: 'Strategic Setup & Operationalization in the UAE',
    timeframe: '2023–2024',
    summary: 'Complete business setup and commercial launch for high-end service establishments—managing regulatory compliance, banking, construction oversight, and business model execution.',
  },
  {
    step: '02',
    title: 'Comprehensive Project Development & Funding',
    timeframe: '2022–2024',
    summary: 'Concept-to-funding-readiness for large-scale international ventures through Detailed Project Reports (DPRs), feasibility evaluation, and international investor structuring.',
  },
  {
    step: '03',
    title: 'Technical & Team Integration in Europe',
    timeframe: 'Ongoing',
    summary: 'Directed project leadership and full-stack software engineering for European technology firms building mission-critical operational software.',
  },
  {
    step: '04',
    title: 'Cross-Border & Industry Consulting',
    timeframe: 'Global',
    summary: 'Delivered software architecture across Latvia, Germany, and the UAE alongside manufacturing consultancy in the UK and enterprise IT advisory in India.',
  },
];
