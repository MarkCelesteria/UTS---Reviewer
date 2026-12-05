export type ModuleId =
  | '2-4'
  | '2-5'
  | '3-1'
  | '3-2'
  | '3-3-1'
  | '3-3-2'
  | '3-3-3';

export type AppView = 'lessons' | 'exam';

export type ExamSubMode = 'mcq' | 'professor' | 'drills' | 'essays';

export interface ProfessorIdentificationItem {
  id: string;
  number: number;
  moduleId: ModuleId;
  moduleCode: string;
  prompt: string;
  canonicalAnswer: string;
  acceptedAnswers: string[];
  explanation: string;
  sourceSlideNote: string;
  multipleValidNote?: string;
}

export interface LessonSection {
  id: string;
  title: string;
  kind: 'intuition' | 'mechanics' | 'edge-cases' | 'exam-traps';
  paragraphs: string[];
  formalRules?: {
    label: string;
    detail: string;
  }[];
  callout?: {
    title: string;
    body: string;
    variant: 'info' | 'warning' | 'quote';
  };
}

export interface KeyDefinition {
  id: string;
  term: string;
  source?: string;
  definition: string;
  examNote: string;
}

export interface SlideOutlineItem {
  slideRange: string;
  title: string;
  summary: string;
}

export interface WalkthroughStep {
  stepNumber: number;
  title: string;
  whatHappens: string;
  whyItWorks: string;
}

export interface WorkedWalkthrough {
  id: string;
  moduleId: ModuleId;
  title: string;
  problemType: string;
  setup: string;
  question: string;
  steps: WalkthroughStep[];
  finalTakeaway: string;
}

export interface LessonModule {
  id: ModuleId;
  code: string;
  partTitle: string;
  title: string;
  subtitle: string;
  readingTime: string;
  pdfLabel: string;
  overview: string;
  sections: LessonSection[];
  definitions: KeyDefinition[];
  walkthroughs: WorkedWalkthrough[];
  slideBreakdown: SlideOutlineItem[];
  relatedComparisonIds: string[];
}

export interface CellExample {
  title: string;
  scenario: string;
  whyItFits: string;
}

export interface ComparisonCell {
  id: string;
  text: string;
  example: CellExample;
}

export interface ComparisonRow {
  id: string;
  criterion: string;
  cells: ComparisonCell[];
}

export interface ComparisonMatrix {
  id: string;
  moduleId: ModuleId;
  moduleCode: string;
  title: string;
  pairLabel: string;
  literalDifference: string;
  examWatchOut: string;
  columns: string[];
  rows: ComparisonRow[];
}

export interface McqOption {
  id: string;
  text: string;
  isCorrect: boolean;
  rationale: string;
}

export interface McqQuestion {
  id: string;
  moduleId: ModuleId;
  moduleCode: string;
  difficulty: 'Foundational' | 'Applied' | 'Exam Trap';
  stem: string;
  options: McqOption[];
  conceptAnchor: string;
}

export interface ScenarioDrill {
  id: string;
  moduleId: ModuleId;
  moduleCode: string;
  category: string;
  title: string;
  prompt: string;
  choices: {
    id: string;
    label: string;
  }[];
  correctChoiceId: string;
  stepByStepSolution: {
    label: string;
    detail: string;
  }[];
}

export interface EssayPrompt {
  id: string;
  moduleId: ModuleId;
  moduleCode: string;
  prompt: string;
  rubricChecklist: {
    id: string;
    criterion: string;
    points: number;
  }[];
  modelAnswer: string;
}

export interface SearchHit {
  id: string;
  kind:
    | 'lesson'
    | 'section'
    | 'definition'
    | 'walkthrough'
    | 'comparison'
    | 'question';
  title: string;
  subtitle: string;
  snippet: string;
  targetView: AppView;
  moduleId?: ModuleId;
  comparisonId?: string;
  questionId?: string;
  domId?: string;
}
