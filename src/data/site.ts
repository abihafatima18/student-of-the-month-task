export type NavAction = 'roles' | 'partner';

export interface NavLeaf {
  label: string;
  description: string;
  target: string;
  action?: NavAction;
}

export interface NavGroup {
  label: string;
  id: string;
  items: NavLeaf[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Science',
    id: 'science',
    items: [
      {
        label: 'The epigenetic write',
        description: 'Heritable chromatin marks without double-strand breaks.',
        target: 'science',
      },
      {
        label: 'Multi-target tuning',
        description: 'Dose three loci together with calibrated expression control.',
        target: 'tuning',
      },
      {
        label: 'Durability & division',
        description: 'Longitudinal inheritance across erythroid lineages.',
        target: 'durability',
      },
    ],
  },
  {
    label: 'Pipeline',
    id: 'pipeline',
    items: [
      {
        label: 'HX-101 · Sickle cell',
        description: 'Multiplex HbF induction, lead clinical candidate.',
        target: 'pipeline',
      },
      {
        label: 'Editor model stack',
        description: 'Design, predict, and validate before a single cell is touched.',
        target: 'pipeline',
      },
      {
        label: 'Partner programs',
        description: 'Co-develop calibrated epigenetic medicines.',
        target: 'manifesto',
        action: 'partner',
      },
    ],
  },
  {
    label: 'Team',
    id: 'team',
    items: [
      {
        label: 'Research & clinical',
        description: 'Epigenetics, computational biology, and translational medicine.',
        target: 'manifesto',
      },
      {
        label: 'Open roles',
        description: 'Join the team building durable genetic medicines.',
        target: 'roles',
        action: 'roles',
      },
    ],
  },
  {
    label: 'News',
    id: 'news',
    items: [
      {
        label: 'D45 lineage data',
        description: 'Persistent setting retention in primary HSC assays.',
        target: 'durability',
      },
      {
        label: 'Model validation release',
        description: 'Off-target probability below 0.02% across donor panels.',
        target: 'pipeline',
      },
      {
        label: 'Press & inquiries',
        description: 'Speak with our scientific and partnerships teams.',
        target: 'manifesto',
        action: 'partner',
      },
    ],
  },
];

export interface HeroTarget {
  code: string;
  gene: string;
  locus: string;
  role: string;
  before: number;
  after: number;
  beforeLabel: string;
  afterLabel: string;
  mechanism: string;
  mark: string;
  durability: string;
  accent: string;
}

export const HERO_TARGETS: HeroTarget[] = [
  {
    code: 'A',
    gene: 'HBG1 / HBG2',
    locus: 'γ-globin promoters',
    role: 'Fetal hemoglobin induction',
    before: 14,
    after: 71,
    beforeLabel: 'Baseline expression',
    afterLabel: 'Post-edit expression',
    mechanism: 'Promoter demethylation lifts developmental silencing of γ-globin.',
    mark: 'H3K27ac ↑ · 5mC ↓',
    durability: '97% retained at D45',
    accent: '#1F6F43',
  },
  {
    code: 'B',
    gene: 'BCL11A',
    locus: 'Erythroid enhancer',
    role: 'Repressor attenuation',
    before: 82,
    after: 29,
    beforeLabel: 'Repressor activity',
    afterLabel: 'Post-edit activity',
    mechanism: 'Enhancer decommissioning reduces the fetal-globin brake without editing coding sequence.',
    mark: 'H3K27me3 ↑ · 5mC ↑',
    durability: '96% retained at D45',
    accent: '#2E8B57',
  },
  {
    code: 'C',
    gene: 'HBB',
    locus: 'β-globin locus',
    role: 'Adult globin compensation',
    before: 38,
    after: 86,
    beforeLabel: 'Functional output',
    afterLabel: 'Post-edit output',
    mechanism: 'Allele-balanced compensation restores total functional globin per erythroid cell.',
    mark: 'H3K4me3 ↑ · 5mC ↓',
    durability: '95% retained at D45',
    accent: '#4E9F6E',
  },
];

export interface TuningColumn {
  index: string;
  gene: string;
  locus: string;
  role: string;
  unit: string;
  metricName: string;
  sensitivity: number;
  base: number;
  gain: number;
  min: number;
  max: number;
  accent: string;
}

export const TUNING_COLUMNS: TuningColumn[] = [
  {
    index: '01',
    gene: 'HBG1 / HBG2',
    locus: 'chr11p15.4',
    role: 'γ-globin induction',
    unit: '%',
    metricName: 'HbF share',
    sensitivity: 1.0,
    base: 12,
    gain: 40,
    min: 18,
    max: 88,
    accent: '#1F6F43',
  },
  {
    index: '02',
    gene: 'BCL11A',
    locus: 'chr2p16.1',
    role: 'Repressor tuning',
    unit: '%',
    metricName: 'BCL11A activity',
    sensitivity: 0.86,
    base: 94,
    gain: -44,
    min: 10,
    max: 94,
    accent: '#2E8B57',
  },
  {
    index: '03',
    gene: 'HBB',
    locus: 'chr11p15.4',
    role: 'β-globin compensation',
    unit: '%',
    metricName: 'Functional β-globin',
    sensitivity: 0.94,
    base: 30,
    gain: 35,
    min: 30,
    max: 94,
    accent: '#4E9F6E',
  },
];

export const MULTIPLIER_STOPS = [0.5, 1.0, 2.0] as const;

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function columnMetric(column: TuningColumn, multiplier: number) {
  const raw = column.base + column.gain * multiplier * column.sensitivity;
  return Math.round(clamp(raw, column.min, column.max));
}

export interface TuningReadout {
  metrics: number[];
  heritability: number;
  offTarget: number;
  loadIndex: number;
}

export function computeTuningReadout(multipliers: number[]): TuningReadout {
  const metrics = multipliers.map((m, i) => columnMetric(TUNING_COLUMNS[i], m));
  const mean = multipliers.reduce((acc, m) => acc + m, 0) / multipliers.length;
  const sum = multipliers.reduce((acc, m) => acc + m, 0);
  return {
    metrics,
    heritability: Math.round(clamp(97 - Math.max(0, sum - 3) * 3.2, 82, 98)),
    offTarget: Number(clamp(0.01 + Math.max(0, sum - 2.6) * 0.09, 0.01, 0.48).toFixed(2)),
    loadIndex: Number(mean.toFixed(2)),
  };
}

export interface DurabilityStage {
  id: string;
  index: string;
  day: string;
  title: string;
  baselineRetention: number;
  persistentRetention: number;
  baselineBadge: string;
  persistentBadge: string;
  baselineNote: string;
  persistentNote: string;
}

export const DURABILITY_STAGES: DurabilityStage[] = [
  {
    id: 'dose',
    index: '01',
    day: 'D0',
    title: 'Dose',
    baselineRetention: 100,
    persistentRetention: 100,
    baselineBadge: 'Installed',
    persistentBadge: 'Installed',
    baselineNote: 'Nuclease reaches target loci; transient editing begins.',
    persistentNote: 'Multiplex writer deposits heritable chromatin marks.',
  },
  {
    id: 'division-1',
    index: '02',
    day: 'D14',
    title: 'Division 1',
    baselineRetention: 61,
    persistentRetention: 99,
    baselineBadge: '61% retained',
    persistentBadge: '99% retained',
    baselineNote: 'Dilution across daughter cells erodes the initial setting.',
    persistentNote: 'Copied mark propagates through both erythroid daughter lineages.',
  },
  {
    id: 'division-2',
    index: '03',
    day: 'D45',
    title: 'Division 2',
    baselineRetention: 24,
    persistentRetention: 97,
    baselineBadge: '24% · fading',
    persistentBadge: '97% · heritable',
    baselineNote: 'Expression drifts toward baseline; re-dosing required.',
    persistentNote: 'Setting holds across four generations of primary HSCs.',
  },
];

export interface PipelineStage {
  index: string;
  id: string;
  title: string;
  kicker: string;
  headline: string;
  body: string;
  readoutLabel: string;
  readoutValue: string;
  confirmation: string;
  metrics: { label: string; value: string }[];
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    index: '01',
    id: 'design',
    title: 'Design',
    kicker: 'Locus architecture',
    headline: 'Every editor is a model first.',
    body: 'We select regulatory loci from human genetic evidence, then compose a multiplex writer that tunes expression without making a single cut in the genome.',
    readoutLabel: 'Guide architecture',
    readoutValue: '3 loci · 0 DSBs',
    confirmation: 'Model converged · p < 0.001',
    metrics: [
      { label: 'Target windows', value: '03' },
      { label: 'Coding cuts', value: '00' },
      { label: 'Donor panels', value: '12' },
    ],
  },
  {
    index: '02',
    id: 'predict',
    title: 'Predict',
    kicker: 'In-silico calibration',
    headline: 'Simulated before it is synthesized.',
    body: 'Chromatin state and off-target propensity are modeled across 4.2 million cell-state permutations, reserving wet lab capacity for candidates with a clean margin.',
    readoutLabel: 'Off-target probability',
    readoutValue: '≤ 0.02%',
    confirmation: 'Specificity cleared · 4.2M states',
    metrics: [
      { label: 'States modeled', value: '4.2M' },
      { label: 'Off-target', value: '0.02%' },
      { label: 'Margin', value: '18.4×' },
    ],
  },
  {
    index: '03',
    id: 'validate',
    title: 'Validate',
    kicker: 'Primary cell assay',
    headline: 'Confirmed through cell division.',
    body: 'Candidate writers are tested in primary hematopoietic stem cells and tracked across serial divisions to verify that the setting survives beyond the dose.',
    readoutLabel: 'Setting retention at D45',
    readoutValue: '97%',
    confirmation: 'Assay confirmed · primary HSC',
    metrics: [
      { label: 'Retention D45', value: '97%' },
      { label: 'Viability', value: '94%' },
      { label: 'HbF share', value: '68%' },
    ],
  },
];

export interface Role {
  title: string;
  team: string;
  location: string;
  type: string;
}

export const ROLES: Role[] = [
  {
    title: 'Senior Epigenetics Scientist',
    team: 'Platform',
    location: 'Cambridge, MA',
    type: 'Full-time',
  },
  {
    title: 'Computational Biologist, Model Systems',
    team: 'Predictive Design',
    location: 'Cambridge, MA',
    type: 'Full-time',
  },
  {
    title: 'Clinical Operations Lead, HX-101',
    team: 'Translational',
    location: 'Remote · US',
    type: 'Full-time',
  },
  {
    title: 'Process Development Associate',
    team: 'Manufacturing',
    location: 'Cambridge, MA',
    type: 'Full-time',
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Science',
    links: [
      { label: 'Epigenetic writing', target: 'science' },
      { label: 'Target tuning', target: 'tuning' },
      { label: 'Durability data', target: 'durability' },
      { label: 'Model stack', target: 'pipeline' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Pipeline', target: 'pipeline' },
      { label: 'Manifesto', target: 'manifesto' },
      { label: 'Open roles', action: 'roles' as NavAction },
      { label: 'Partner with us', action: 'partner' as NavAction },
    ],
  },
];
