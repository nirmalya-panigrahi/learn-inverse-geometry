import type { BasicId } from '../basics';

export type GuidedLabId =
  | 'lab-inversion-choice'
  | 'lab-sqrt-bc'
  | 'lab-power-radical'
  | 'lab-poles-polars'
  | 'lab-homothety-spiral';

export type ModuleId =
  | 'angle-chasing'
  | 'power-radical-axes'
  | 'homothety-spiral'
  | 'inversion-basics'
  | 'choosing-centre'
  | 'sqrt-bc-inversion'
  | 'poles-polars-harmonic'
  | 'mixed-problems';

export interface PracticeProblem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  statement: string;
  hints: [string, string, string];
  solution: string[];
}

export interface GoDeeperLink {
  label: string;
  description: string;
  target:
    | { kind: 'basic'; basicId: BasicId }
    | { kind: 'subsection'; subsectionId: string };
}

export type CurriculumStageId =
  | 'foundations'
  | 'transformations'
  | 'toolkit'
  | 'synthesis';

export interface CurriculumStageMeta {
  id: CurriculumStageId;
  partLabel: string;
  title: string;
  subtitle: string;
}

export const CURRICULUM_STAGES: CurriculumStageMeta[] = [
  {
    id: 'foundations',
    partLabel: 'Part I',
    title: 'Foundations',
    subtitle: 'Build angle-chasing instincts and circle power before introducing any transformations.',
  },
  {
    id: 'transformations',
    partLabel: 'Part II',
    title: 'Core Transformations',
    subtitle: 'Meet the two fundamental ways to move circles: inversion and scaling-rotation.',
  },
  {
    id: 'toolkit',
    partLabel: 'Part III',
    title: 'Olympiad Toolkit',
    subtitle: 'Turn the core ideas into tactical proof weapons: centres, polarity, and √bc inversion.',
  },
  {
    id: 'synthesis',
    partLabel: 'Part IV',
    title: 'Synthesis',
    subtitle: 'Choose the right tool yourself across classic multi-step Olympiad problems.',
  },
];

export interface CurriculumModule {
  id: ModuleId;
  stage: CurriculumStageId;
  order: string;
  navLabel: string;
  title: string;
  summary: string;
  goals: string[];
  prerequisites: string[];
  lesson: Array<{
    heading: string;
    body: string[];
  }>;
  linkedLabId?: GuidedLabId;
  linkedLabLabel?: string;
  workedExample: {
    title: string;
    statement: string;
    steps: string[];
  };
  problems: PracticeProblem[];
  goDeeper: {
    heading: string;
    summary: string;
    links: GoDeeperLink[];
  };
}

export interface GuidedLabMeta {
  id: GuidedLabId;
  order: string;
  navLabel: string;
  title: string;
  summary: string;
  pairedWith: string;
}

export const GUIDED_LABS: GuidedLabMeta[] = [
  {
    id: 'lab-power-radical',
    order: 'L1',
    navLabel: 'Power & radical axes',
    title: 'Power of a point and radical axes',
    summary: 'Explore equal power lines, tangents, and radical centres.',
    pairedWith: 'Module 2',
  },
  {
    id: 'lab-inversion-choice',
    order: 'L2',
    navLabel: 'Inversion centre & radius',
    title: 'Choose the inversion centre and radius',
    summary: 'Compare circles, lines, and distances before and after inversion.',
    pairedWith: 'Modules 3 & 5',
  },
  {
    id: 'lab-homothety-spiral',
    order: 'L3',
    navLabel: 'Homothety & spiral',
    title: 'Homothety and spiral similarity',
    summary: 'Locate $S \\in (PAC) \\cap (PBD)$ and watch special cases appear.',
    pairedWith: 'Module 4',
  },
  {
    id: 'lab-poles-polars',
    order: 'L4',
    navLabel: 'Poles & polars',
    title: 'Poles, polars, and La Hire’s theorem',
    summary: 'Move $P$ inside, on, and outside $\\omega$ and verify reciprocity.',
    pairedWith: 'Module 6',
  },
  {
    id: 'lab-sqrt-bc',
    order: 'L5',
    navLabel: '√bc inversion',
    title: '$\\sqrt{bc}$ inversion: swapping $B$ and $C$',
    summary: 'Watch $B \\leftrightarrow C$, $I \\leftrightarrow I_A$, and $BC \\leftrightarrow (ABC)$.',
    pairedWith: 'Module 7',
  },
];
