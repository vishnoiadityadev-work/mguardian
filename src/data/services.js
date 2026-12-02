import { Banknote, Briefcase, Scale, SquareCode, UserRound } from 'lucide-react';

export const coreServices = [
  {
    id: 'consultation',
    icon: UserRound,
    title: 'Business Consultation & Assessment',
    detail: 'We offer full-service business consulting. We specialize in assisting clients in launching their business operations.',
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
    detail: 'We initiate, plan, execute, and manage how new projects or changes are implemented using specified procedures and principles. We do this while working within constraints like budgets and schedules.',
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
    detail: 'Our IT services can help your business thrive in today’s digital landscape. Our team of experts can provide a variety of services, including Website Development, Custom Software Development and ERP Consulting.',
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
    detail: 'We provide specialized Project Financial Assistance, strategic venture evaluation, and capital advisory. We assist enterprises in structuring investor-ready funding, risk mitigation, and capital allocation to ensure project solvency and sustained growth.',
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
    detail: 'Delivered through The Guardian Legal Shelter, we provide strategic legal support and regulatory guidance so your business operates with complete structural integrity across international jurisdictions.',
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
