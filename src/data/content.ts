export type NavDropdown = {
  label: string;
  items: { label: string; href: string; note?: string }[];
};

export const navDropdowns: NavDropdown[] = [
  {
    label: 'Science',
    items: [
      { label: 'Epigenetic editing', href: '#science', note: 'How we write without cutting' },
      { label: 'Delivery platform', href: '#science', note: 'Tissue-targeted LNPs' },
      { label: 'Safety & specificity', href: '#durability', note: 'Durability by design' },
    ],
  },
  {
    label: 'Pipeline',
    items: [
      { label: 'HX-101 · Metabolic', href: '#pipeline', note: 'Preclinical' },
      { label: 'HX-214 · Neuro', href: '#pipeline', note: 'Discovery' },
      { label: 'HX-320 · Immunology', href: '#pipeline', note: 'Lead optimization' },
    ],
  },
  {
    label: 'Team',
    items: [
      { label: 'Leadership', href: '#manifesto', note: 'Builders & scientists' },
      { label: 'Advisors', href: '#manifesto', note: 'Clinical & translational' },
      { label: 'Open roles', href: '#roles', note: 'Join Helixa' },
    ],
  },
  {
    label: 'News',
    items: [
      { label: 'Press', href: '#manifesto', note: 'Announcements' },
      { label: 'Publications', href: '#science', note: 'Peer-reviewed data' },
      { label: 'Events', href: '#manifesto', note: 'Where to find us' },
    ],
  },
];

export const targets = [
  {
    id: 'A',
    name: 'Target A',
    gene: 'PCSK9',
    context: 'Hepatocyte · LDL regulation',
    before: 100,
    after: 38,
    change: '-62%',
    direction: 'down' as const,
    note: 'Sustained suppression without nuclease activity.',
  },
  {
    id: 'B',
    name: 'Target B',
    gene: 'APOE',
    context: 'CNS · Lipid transport',
    before: 42,
    after: 88,
    change: '+110%',
    direction: 'up' as const,
    note: 'Precise upregulation to restore protective expression.',
  },
  {
    id: 'C',
    name: 'Target C',
    gene: 'IL6R',
    context: 'Immune · Inflammatory signaling',
    before: 100,
    after: 55,
    change: '-45%',
    direction: 'down' as const,
    note: 'Tuned attenuation to calm chronic inflammation.',
  },
];

export const tuningTargets = [
  {
    id: 'T1',
    label: 'PCSK9',
    sub: 'Lipid metabolism',
    base: 0.4,
    color: '#1F6F43',
    soft: '#A8E6BE',
  },
  {
    id: 'T2',
    label: 'APOE',
    sub: 'Neuroprotection',
    base: 1.6,
    color: '#2F8A5A',
    soft: '#BFEBD0',
  },
  {
    id: 'T3',
    label: 'IL6R',
    sub: 'Immune signaling',
    base: 0.7,
    color: '#3A9B68',
    soft: '#CFEFDB',
  },
];

export const pipelineStages = [
  {
    id: '01',
    name: 'Design',
    title: 'Design the editor',
    description:
      'We compose a locus-specific guide and effector domain, selecting chromatin marks that match the therapeutic intent. Every construct is versioned, simulated, and screened in silico before it reaches a cell.',
    bullets: ['Guide architecture', 'Effector selection', 'In-silico safety screen'],
    metric: { value: '12,400', label: 'guide candidates scored' },
  },
  {
    id: '02',
    name: 'Predict',
    title: 'Predict the outcome',
    description:
      'Our models forecast on-target potency, off-target risk, and durability across cell types. We rank candidates by predicted therapeutic window, not just expression change.',
    bullets: ['Potency modeling', 'Off-target mapping', 'Durability forecast'],
    metric: { value: '0.3%', label: 'predicted off-target variance' },
  },
  {
    id: '03',
    name: 'Validate',
    title: 'Validate in living systems',
    description:
      'Top candidates move into primary cells and in vivo models. We measure expression, chromatin state, and lineage persistence to confirm the setting holds after division.',
    bullets: ['Primary cell assays', 'In vivo confirmation', 'Lineage persistence readout'],
    metric: { value: '180d', label: 'durable setting observed' },
  },
];

export const roles = [
  { title: 'Principal Scientist, Epigenetics', location: 'Basel, CH', type: 'Full-time' },
  { title: 'Senior ML Engineer, Sequence Modeling', location: 'Basel / Remote (EU)', type: 'Full-time' },
  { title: 'Translational Biology Lead', location: 'Boston, MA', type: 'Full-time' },
];

export const footerLinks = [
  {
    heading: 'Company',
    links: [
      { label: 'Science', href: '#science' },
      { label: 'Pipeline', href: '#pipeline' },
      { label: 'Team', href: '#manifesto' },
      { label: 'News', href: '#manifesto' },
    ],
  },
  {
    heading: 'Contact',
    links: [
      { label: 'hello@helixa.bio', href: 'mailto:hello@helixa.bio' },
      { label: 'press@helixa.bio', href: 'mailto:press@helixa.bio' },
      { label: 'Basel · Boston', href: '#manifesto' },
    ],
  },
  {
    heading: 'Social',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com' },
      { label: 'X / Twitter', href: 'https://x.com' },
    ],
  },
];
