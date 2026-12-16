import { Banknote, Briefcase, Scale, SquareCode, UserRound } from 'lucide-react';

export const coreServices = [
  {
    id: 'consultation',
    slug: 'business-consultation-assessment',
    step: '01',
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
    path: '/services/business-consultation-assessment',
    detailPage: {
      intro:
        'At The Guardian Corp, we provide expert business consultation and assessment services to help organizations achieve their strategic objectives. Our experienced consultants work closely with leadership teams to understand unique operational challenges and design tailored, executable solutions.',
      sectionHeading: 'Our Business Consultation & Assessment Services include',
      modules: [
        {
          title: 'Strategy Development',
          description:
            'We work with you to develop a comprehensive strategy that aligns with your long-term organizational goals and commercial objectives.',
        },
        {
          title: 'Business Process Improvement',
          description:
            'We identify opportunities for process optimization across departments and recommend practical improvements to operate more efficiently.',
        },
        {
          title: 'Change Management',
          description:
            'We guide teams through organizational change—from structured change plans to stakeholder communication and training programs.',
        },
        {
          title: 'Performance Management',
          description:
            'We design and implement clear performance management systems so leadership can track progress and measure operational ROI.',
        },
        {
          title: 'Financial Analysis',
          description:
            'We provide rigorous financial analysis to support executive decision-making, margin protection, and sustainable growth.',
        },
        {
          title: 'Risk Management',
          description:
            'We identify and mitigate operational and regulatory risks through structured assessments and actionable contingency planning.',
        },
      ],
      methodologyNote:
        'Using proven methodologies including Lean Six Sigma, our consultants serve both lean entrepreneurial ventures and multi-region enterprises with tailored support from initial assessment to measurable execution.',
    },
  },
  {
    id: 'project-management',
    slug: 'project-management',
    step: '02',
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
    path: '/services/project-management',
    detailPage: {
      intro:
        'Our Project Management Office (PMO) brings single-point accountability across complex multi-vendor programs. We govern every phase from charter initiation through final operational handover across Dubai, Pune, and remote global teams.',
      sectionHeading: 'Our Project Management Services include',
      modules: [
        {
          title: 'Project Planning',
          description:
            'Structured work breakdown schedules, milestone gating, dependency mapping, and baseline budget planning before mobilization.',
        },
        {
          title: 'Resource Management',
          description:
            'Balanced allocation of engineering, domain, and vendor capacity to eliminate bottlenecks and prevent cost overruns.',
        },
        {
          title: 'Risk Management',
          description:
            'Continuous risk registers, early blocker escalation, and mitigation protocols protecting scope, schedule, and quality.',
        },
        {
          title: 'Quality Management',
          description:
            'Clear acceptance criteria, stage-gate reviews, and verification checkpoints embedded at every deliverable boundary.',
        },
        {
          title: 'Communication Management',
          description:
            'Unified executive reporting cadences and transparent stakeholder alignment across time zones and business units.',
        },
        {
          title: 'Change Management',
          description:
            'Formal scope control, impact assessment, and smooth transition into steady-state business operations.',
        },
      ],
      methodologyNote:
        'We tailor Agile, Waterfall, Hybrid, and Scrum governance models across construction, enterprise technology, healthcare, and multi-market commercial launches.',
    },
  },
  {
    id: 'it-services',
    slug: 'it-services',
    step: '03',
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
    path: '/services/it-services',
    detailPage: {
      intro:
        'From high-converting digital platforms and custom full-stack software to enterprise ERP ecosystems, our IT Services practice engineers reliable, maintainable systems built around real operational workflows.',
      sectionHeading: 'Our IT Services Practice covers',
      modules: [
        {
          title: 'Custom Software & Web Engineering',
          description:
            'Full-stack web and mobile platforms engineered with modern frameworks (React, Django, Laravel, Ruby on Rails, Flutter, Swift, Kotlin) for speed and reliability.',
        },
        {
          title: 'ERP Consulting & Integration',
          description:
            'Advisory, customization, and rollout support across SAP, Oracle, Lawson S3/M3, and Infor CloudSuite uniting finance, inventory, and CRM.',
        },
        {
          title: 'Digital Transformation Strategy',
          description:
            'Architecture modernization, cloud migration, and legacy system consolidation that reduce manual handoffs across teams.',
        },
        {
          title: 'Integrated SEO & Growth Web Presence',
          description:
            'Fast, accessible, search-optimized web experiences backed by technical SEO, structured metadata, and conversion analytics.',
        },
        {
          title: 'Data Analytics & Operational Reporting',
          description:
            'Unified reporting pipelines turning fragmented spreadsheets and software logs into clean executive visibility.',
        },
        {
          title: 'Security, QA & Lifecycle Support',
          description:
            'Hardened application delivery, automated regression verification, and dedicated post-launch maintenance.',
        },
      ],
      methodologyNote:
        'Framework & ERP capabilities spanning React, Django, Laravel, Flutter, Swift, Kotlin, SAP, Oracle, and Infor CloudSuite.',
    },
  },
  {
    id: 'project-finance',
    slug: 'project-finance',
    step: '04',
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
    path: '/services/project-finance',
    detailPage: {
      intro:
        'Strong execution requires viable unit economics and bankable capital structure. Our Project Finance practice prepares ventures and capital programs for institutional scrutiny, investor negotiations, and sustainable cash-flow management.',
      sectionHeading: 'Our Project Finance Services include',
      modules: [
        {
          title: 'Detailed Project Reports (DPR)',
          description:
            'Comprehensive technical, commercial, and financial feasibility documentation tailored for banks, funds, and sovereign partners.',
        },
        {
          title: 'Finance-Ready Investor Structuring',
          description:
            'Capital stack design, milestone tranche modeling, and clean term-sheet readiness aligned with investor mandates.',
        },
        {
          title: 'Strategic Venture Evaluation',
          description:
            'Unit-economics stress testing, sensitivity modeling, and market sizing before major capital commitments.',
        },
        {
          title: 'Risk-Adjusted Return Profiling',
          description:
            'Scenario analysis mapping downside protections, FX/jurisdiction exposure, and capital payback horizons.',
        },
        {
          title: 'Working Capital & Cash Governance',
          description:
            'Milestone drawdown controls and budget monitoring tied directly to physical or software delivery progress.',
        },
        {
          title: 'Cross-Border Banking & Launch Readiness',
          description:
            'Coordinated financial documentation supporting multi-entity launches across UAE Free Zones and India.',
        },
      ],
      methodologyNote:
        'Aligned directly with our PMO and Legal Shelter teams so commercial feasibility, regulatory structure, and execution budgets reinforce one another.',
    },
  },
  {
    id: 'legal-compliance',
    slug: 'legal-compliance',
    step: '05',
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
    path: '/services/legal-compliance',
    detailPage: {
      intro:
        'Operating through The Guardian Legal Shelter, we remove regulatory friction for founders and enterprises expanding between India, the UAE, and international corridors.',
      sectionHeading: 'Our Legal & Compliance Services include',
      modules: [
        {
          title: 'Cross-Border Entity Setup & Licensing',
          description:
            'End-to-end formation, trade licensing, and jurisdiction selection across UAE Mainland, Free Zones, and India.',
        },
        {
          title: 'Corporate Structuring & Governance',
          description:
            'Holding structures, shareholder agreements, and inter-company operating frameworks built for clean scale.',
        },
        {
          title: 'Regulatory Framework Compliance',
          description:
            'Ongoing statutory filings, sector-specific approvals, and labor/commercial regulation adherence.',
        },
        {
          title: 'Commercial Contracts & SLA Review',
          description:
            'Vendor agreements, MSA/SOW drafting, and IP protection clauses aligned with cross-border enforcement.',
        },
        {
          title: 'Proactive Risk Mitigation',
          description:
            'Early identification of licensing, tax, and compliance obligations prior to market entry or fundraise.',
        },
        {
          title: 'Integrated Launch Coordination',
          description:
            'Working alongside our Finance and PMO leads to take new entities from incorporation to revenue readiness.',
        },
      ],
      methodologyNote:
        'Backed by The Guardian Legal Shelter division with direct operational experience across UAE Free Zones (Shams) and Indian corporate frameworks.',
    },
  },
];

export const homepageCoreServices = coreServices.slice(0, 4);

export function findServiceBySlug(slug) {
  return coreServices.find((s) => s.slug === slug || s.id === slug) || coreServices[0];
}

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
