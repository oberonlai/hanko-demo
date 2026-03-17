export const siteName = 'Hanko';
export const siteTagline = 'A corporate theme stamped with Japanese authority.';
export const siteDescription =
  'Hanko is a premium Astro corporate theme for studios, consultancies, and boutique firms who want a formal yet warm web presence — structured bento layouts, GSAP seal animations, and a Japanese stationery aesthetic.';

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const footerLinks = [
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const company = {
  kanji: '判子',
  lead: 'Consulting with the authority of a signature mark.',
  summary:
    'Hanko is designed for boutique firms, advisory practices, and professional studios that need a corporate web presence with warmth and precision. The theme references Japanese stationery aesthetics — disciplined grids, stamp marks, and parchment tones that feel assured without being cold.',
  note: 'Accepting new client engagements for Q3 2025.',
  location: 'Tokyo / New York / Remote',
  contactEmail: 'hello@hanko-theme.example',
  contactPhone: '+81 3-0000-0000',
  address: 'Marunouchi, Tokyo 100-0005',
};

export const heroStats = [
  { value: '18+', label: 'years of practice across finance, consulting, and technology sectors' },
  { value: '240', label: 'client engagements delivered with precision and discretion' },
  { value: '4', label: 'core disciplines: strategy, advisory, systems, and transformation' },
];

export const trustClients = [
  'Mitsubishi',
  'Nomura',
  'Recruit',
  'SoftBank',
  'Toray Industries',
  'NTT Data',
];

export type Service = {
  title: string;
  kanji: string;
  summary: string;
  scope: string[];
  outcome: string;
  timeline: string;
  idealClient: string;
};

export const services: Service[] = [
  {
    title: 'Strategic Advisory',
    kanji: '戦略',
    summary: 'Board-level counsel on market positioning, growth architecture, and organizational transformation for firms navigating complex change.',
    scope: ['Market analysis', 'Go-to-market strategy', 'Executive alignment', 'Competitive positioning'],
    outcome: 'A clear strategic direction with actionable priorities and executive alignment.',
    timeline: '6–12 weeks',
    idealClient: 'Mid-market and enterprise firms facing growth or transformation pressure.',
  },
  {
    title: 'Operations & Systems',
    kanji: '運営',
    summary: 'Workflow redesign and operating model transformation that removes friction without sacrificing quality or institutional knowledge.',
    scope: ['Process mapping', 'Systems integration', 'Efficiency analysis', 'Change management'],
    outcome: 'Streamlined operations with measurable efficiency gains and reduced overhead.',
    timeline: '8–16 weeks',
    idealClient: 'Organizations scaling operations who need rigor without bureaucracy.',
  },
  {
    title: 'Digital Transformation',
    kanji: 'デジタル',
    summary: 'Technology adoption and digital operating model design for companies that want to modernize while preserving institutional integrity.',
    scope: ['Digital audit', 'Platform selection', 'Implementation roadmap', 'Adoption strategy'],
    outcome: 'A phased digital roadmap grounded in business reality, not vendor hype.',
    timeline: '10–20 weeks',
    idealClient: 'Established firms modernizing legacy systems or customer-facing platforms.',
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Discovery',
    body: 'We begin with a structured intake — understanding your organization, objectives, and constraints before any recommendation is made.',
  },
  {
    number: '02',
    title: 'Analysis',
    body: 'Deep-dive research, stakeholder interviews, and competitive mapping to surface the real problem beneath the presenting symptom.',
  },
  {
    number: '03',
    title: 'Strategy',
    body: 'A clear, prioritized recommendation set with implementation sequencing, owner assignments, and measurable success criteria.',
  },
  {
    number: '04',
    title: 'Delivery',
    body: 'Hands-on support through execution — tracking progress, removing blockers, and ensuring the strategy lands as designed.',
  },
];

export type TeamMember = {
  name: string;
  role: string;
  strength: string;
  bio: string;
  initials: string;
  accentColor: string;
};

export const team: TeamMember[] = [
  {
    name: 'Kenji Mori',
    role: 'Managing Partner',
    strength: 'Board-level clarity under pressure',
    bio: 'Twenty years in corporate strategy across Tokyo, Singapore, and New York. Known for distilling complex organizational challenges into decisive action plans.',
    initials: '森',
    accentColor: 'rgba(166, 58, 43, 0.22)',
  },
  {
    name: 'Yuki Tanaka',
    role: 'Operations Lead',
    strength: 'Systems that actually get used',
    bio: 'Former operations director at a global logistics firm. Specializes in workflow transformation that respects institutional culture while eliminating real friction.',
    initials: '田',
    accentColor: 'rgba(177, 138, 61, 0.22)',
  },
  {
    name: 'Aoi Nakamura',
    role: 'Digital Principal',
    strength: 'Technology decisions that age well',
    bio: 'A decade in enterprise technology advisory. Focuses on platform choices that survive the next wave of change rather than creating new dependencies.',
    initials: '中',
    accentColor: 'rgba(74, 94, 115, 0.22)',
  },
];

export const companyValues = [
  {
    title: 'Precision',
    kanji: '精度',
    body: 'Every recommendation is grounded in evidence. We do not offer opinions dressed as strategy.',
  },
  {
    title: 'Discretion',
    kanji: '慎重',
    body: 'Client relationships are confidential by default. Trust is built through consistent restraint, not publicity.',
  },
  {
    title: 'Longevity',
    kanji: '継続',
    body: 'We design for the next decade, not the next quarter. Quick wins that create long-term debt are not wins.',
  },
];

export const companyTimeline = [
  {
    year: '2006',
    label: 'Practice founded in Tokyo with a focus on manufacturing and financial services clients.',
  },
  {
    year: '2013',
    label: 'Expanded into digital transformation advisory as clients navigated the first wave of platform disruption.',
  },
  {
    year: '2019',
    label: 'Opened New York office to serve Japanese firms entering North American markets.',
  },
  {
    year: '2024',
    label: 'Current emphasis: organizational resilience and operating model design for firms facing AI-driven disruption.',
  },
];

export const testimonial = {
  quote: 'The Hanko team gave us exactly what we needed — not a thick report, but a clear path. They understood our constraints from day one and never wasted our time.',
  author: 'Hiroshi Yamamoto',
  role: 'CFO, Seiwa Group',
};
