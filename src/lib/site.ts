export const site = {
  name: 'Hargrett & Co. Advisory',
  shortName: 'Hargrett & Co.',
  description:
    'Independent business advisory for entrepreneurs, business owners, executives, and growing organizations.',
  contactEmail: 'ermanagement11@consultant.com',
  tagline: 'Start. Structure. Strategize. Scale.',
  focus: 'Strategy | Governance | Technology | Growth',
};

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/how-we-work', label: 'How We Work' },
  { href: '/insights', label: 'Insights' },
];

export const servicePractices = [
  {
    number: '01',
    title: 'Business Startup & Formation Advisory',
    summary:
      'Practical guidance for translating a business idea into a more structured operating foundation.',
    items: [
      'Business startup strategy',
      'Business formation assistance',
      'Entity structure considerations',
      'LLC formation and EIN assistance',
      'Business registration guidance',
      'Initial business planning',
      'Operating infrastructure and recordkeeping structure',
      'Business banking readiness',
      'Financial-system setup planning',
      'Technology recommendations and initial process development',
      'Startup compliance planning',
    ],
  },
  {
    number: '02',
    title: 'Business Strategy & Growth',
    summary:
      'Clear, practical thinking for growth decisions, strategic priorities, and enterprise change.',
    items: [
      'Strategic planning',
      'Business model assessment',
      'Growth strategy and expansion planning',
      'Revenue strategy',
      'Organizational planning',
      'Strategic decision support',
      'Business performance assessment',
      'Strategic roadmaps and implementation planning',
      'Management advisory and business transformation',
    ],
  },
  {
    number: '03',
    title: 'Operations & Process Improvement',
    summary:
      'More intentional processes and operating structures that support execution at the next stage.',
    items: [
      'Operational assessments',
      'Process improvement and workflow optimization',
      'SOP development',
      'Business process design',
      'Organizational infrastructure',
      'Scalability planning',
      'Management processes and operating-model development',
      'Efficiency improvement and implementation support',
    ],
  },
  {
    number: '04',
    title: 'Governance, Risk & Internal Controls',
    summary:
      'Practical frameworks for accountability, policy, oversight, and more thoughtful risk management.',
    items: [
      'Governance frameworks',
      'Internal-control design',
      'Policy and procedure development',
      'Risk assessments',
      'Business-control reviews',
      'Management oversight structures',
      'Accountability frameworks',
      'Operational risk considerations',
      'Control effectiveness assessments and governance improvement',
    ],
  },
  {
    number: '05',
    title: 'Technology & Systems Advisory',
    summary:
      'Technology decisions grounded in business needs, workflows, and the realities of implementation.',
    items: [
      'Business technology strategy',
      'Systems evaluation and software selection',
      'Business requirements',
      'Workflow architecture',
      'Digital transformation',
      'Technology implementation planning',
      'Systems improvement',
      'Technology-enabled process improvement',
    ],
  },
  {
    number: '06',
    title: 'AI & Business Automation',
    summary:
      'A measured approach to AI and automation opportunities that considers readiness, governance, and execution.',
    items: [
      'AI strategy and AI readiness',
      'Workflow automation',
      'Process automation opportunities',
      'AI-enabled operations',
      'Business automation strategy',
      'Responsible AI considerations',
      'AI governance considerations',
      'Implementation planning',
    ],
  },
  {
    number: '07',
    title: 'Business & Financial Advisory',
    summary:
      'Business-focused financial organization and decision support that can inform better operating choices.',
    items: [
      'Business financial organization',
      'Budgeting and cash-flow planning',
      'Business planning',
      'Financial processes',
      'Business financial decision support',
      'Business tax strategy considerations',
      'Entity and tax structure considerations',
      'Financial operating infrastructure',
    ],
  },
  {
    number: '08',
    title: 'Executive & Management Advisory',
    summary:
      'Ongoing strategic support for leaders navigating consequential business, operating, technology, and organizational decisions.',
    items: [
      'Strategic decision support',
      'Management advisory and business problem solving',
      'Growth and organizational decisions',
      'Operational challenges',
      'Technology decisions',
      'Risk and governance considerations',
      'Implementation oversight',
      'Accountability and ongoing strategic guidance',
    ],
  },
];

export const stages = [
  {
    label: 'Start',
    description: 'Help entrepreneurs transform ideas into structured businesses.',
  },
  {
    label: 'Structure',
    description:
      'Develop the operational, financial, governance, technology, and organizational foundations necessary to operate effectively.',
  },
  {
    label: 'Strategize',
    description:
      'Help leadership evaluate challenges, opportunities, priorities, risks, and strategic choices.',
  },
  {
    label: 'Scale',
    description:
      'Help growing organizations prepare processes, systems, management structures, controls, and strategies for increased complexity.',
  },
];

export const audiences = [
  'Entrepreneurs',
  'Business Owners',
  'Startups',
  'Growing Businesses',
  'Established Organizations',
  'Executives & Leadership Teams',
];

export const engagementModels = [
  {
    title: 'Hourly Advisory',
    description:
      'Focused professional guidance on a specific business issue, decision, question, project, or challenge.',
    cta: 'Book an Advisory Session',
  },
  {
    title: 'Project-Based Consulting',
    description:
      'Defined initiatives requiring assessment, strategy, development, recommendations, or implementation support.',
    examples:
      'Business startup • restructuring • strategic planning • operational assessment • process redesign • technology strategy • AI implementation planning • business transformation',
    cta: 'Discuss Your Project',
  },
  {
    title: 'Monthly Advisory Retainers',
    description:
      'A premium ongoing relationship for owners and executives who need continued access to strategic guidance.',
    examples:
      'Recurring strategy meetings • decision support • operational problem solving • growth planning • technology and AI guidance • governance and risk guidance • accountability',
    cta: 'Explore Ongoing Advisory',
  },
];

export const processSteps = [
  ['01', 'Understand', 'Understand the business, objectives, challenge, and operating environment.'],
  ['02', 'Assess', 'Evaluate relevant processes, systems, risks, opportunities, and constraints.'],
  ['03', 'Strategize', 'Develop practical recommendations and a prioritized path forward.'],
  ['04', 'Execute', 'Where included in the engagement, support implementation and organizational change.'],
  ['05', 'Advise', 'Provide continued strategic guidance through ongoing advisory relationships where appropriate.'],
] as const;

export const insightCategories = [
  'Starting a Business',
  'Business Strategy',
  'Growth',
  'Operations',
  'Governance & Controls',
  'Technology',
  'AI & Automation',
  'Leadership & Organizations',
  'Business Finance',
];

export const serviceOptions = servicePractices.map((service) => service.title);
