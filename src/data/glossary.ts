import { ModuleId } from '../types/course';
import { LESSONS } from './lessons';

export interface GlossaryEntry {
  id: string;
  term: string;
  moduleId: ModuleId;
  moduleCode: string;
  moduleTitle: string;
  source?: string;
  definition: string;
  examNote: string;
  isSupplemental: boolean;
  lessonDefDomId?: string;
}

const SUPPLEMENTAL_TERMS: Omit<GlossaryEntry, 'moduleCode' | 'moduleTitle' | 'isSupplemental'>[] = [
  {
    id: '1987-constitution-art-iv',
    term: '1987 Constitution, Art. IV, Sec. 1',
    moduleId: '2-4',
    source: 'Philippine Constitutional Law',
    definition:
      'Enumerates four legal classes of Philippine citizens: (1) citizens at 1987 Constitution adoption, (2) children of citizen fathers or mothers, (3) pre-January 17, 1973 children of Filipino mothers who elect citizenship at majority, and (4) naturalized citizens under law.',
    examNote: 'Check birth year against January 17, 1973 before applying Section 1(3).'
  },
  {
    id: 'amor-propio',
    term: 'Amor Propio',
    moduleId: '2-4',
    source: 'Filipino Cultural Lexicon',
    definition:
      'Personal sensitivity to dignity, self-respect, and honor that guards against public humiliation or slights to one’s family name.',
    examNote: 'Supports personal dignity cleanly, though hypersensitivity can discourage constructive criticism.'
  },
  {
    id: 'bahala-na',
    term: 'Bahala Na',
    moduleId: '2-4',
    source: 'Filipino Values Polarity',
    definition:
      'Attitude carrying two contrasting faces: either courageous resolve under uncertainty after exhausting effort, or passive fatalism abandoning advance planning.',
    examNote: 'Distinguish crisis resilience (strength) from unguided neglect (weakness).'
  },
  {
    id: 'bayanihan',
    term: 'Bayanihan',
    moduleId: '2-4',
    source: 'Filipino Cultural Lexicon',
    definition:
      'Traditional spirit of communal solidarity and voluntary collective labor where neighbors rally together to overcome crises or shared community tasks.',
    examNote: 'Direct constructive counterweight to self-centered Kanya-Kanya Syndrome.'
  },
  {
    id: 'colonial-mentality',
    term: 'Colonial Mentality',
    moduleId: '2-4',
    source: '7 Civic Weaknesses',
    definition:
      'Internalized preference for foreign products, standards, and cultural norms paired with chronic skepticism toward domestic Filipino capability.',
    examNote: 'One of the 7 Core Weaknesses listed in Module 2.4.'
  },
  {
    id: 'extreme-family-centeredness',
    term: 'Extreme Family Centeredness',
    moduleId: '2-4',
    source: '7 Civic Weaknesses',
    definition:
      'Overextension of genuine family loyalty into public governance, resulting in nepotism, factionalism, political dynasties, and kin favoritism over merit.',
    examNote: 'Classic distortion of constructive Family Orientation.'
  },
  {
    id: 'hiya',
    term: 'Hiya',
    moduleId: '2-4',
    source: 'Filipino Cultural Lexicon',
    definition:
      'Social sense of propriety and fear of losing face that restrains shameful conduct and promotes respectful public courtesy.',
    examNote: 'Maintains social harmony, yet can stifle honest dissent when people fear offending authority.'
  },
  {
    id: 'pakikisama',
    term: 'Pakikisama',
    moduleId: '2-4',
    source: 'Filipino Cultural Lexicon',
    definition:
      'Skill in cultivating smooth interpersonal relations and accommodating peers to keep group warmth intact.',
    examNote: 'Strength when building teamwork; weakness if it decays into submissive "sipsip" conformity.'
  },
  {
    id: 'pamamagitan',
    term: 'Pamamagitan',
    moduleId: '2-4',
    source: 'Filipino Cultural Lexicon',
    definition:
      'Use of a respected, neutral third-party mediator to bridge conflict between disputing parties so neither loses social dignity.',
    examNote: 'Demonstrates culturally grounded conflict resolution preserving smooth ties.'
  },
  {
    id: 'utang-na-loob',
    term: 'Utang na Loob',
    moduleId: '2-4',
    source: 'Filipino Cultural Lexicon',
    definition:
      'Deep lifelong debt of gratitude owed toward someone who extended vital help, shaping reciprocal moral loyalty.',
    examNote: 'Noble when honoring kindness; ethically risky if abused to demand corrupt public favors.'
  },
  {
    id: 'avatar-embodiment',
    term: 'Avatar Embodiment (Bartle, 2004)',
    moduleId: '2-5',
    source: 'Richard Bartle (2004)',
    definition:
      'Psycho-physiological identification with virtual avatars that lets users enact idealized qualities and discover who they wish to be.',
    examNote: 'Pairs directly with Russell Belk’s Extended Self in explaining virtual attachment.'
  },
  {
    id: 'private-public-inversion',
    term: 'Private vs. Public Self Inversion',
    moduleId: '2-5',
    source: 'Module 2.5 Social Media Shift',
    definition:
      'Generational reversal in social effort: historically staying Private was the effortless default while Publicity required effort; today living publicly "on the wall" is default while Privacy demands active work.',
    examNote: 'Always double-check direction of effort on exam items: Present = Public Default.'
  },
  {
    id: 'atkinson-shiffrin-model',
    term: 'Atkinson-Shiffrin Memory Model',
    moduleId: '3-1',
    source: 'Cognitive Psychology',
    definition:
      'Three-stage human memory architecture tracing inputs from fleeting Sensory Memory via Attention into Working Memory (10–15s, ~1 min max) and durable Long-Term Memory via deep Encoding.',
    examNote: 'Retrieval returns stored schemas from Long-Term Memory back into Working Memory.'
  },
  {
    id: 'default-control-networks',
    term: 'Brain Training Network Shift',
    moduleId: '3-1',
    source: 'Module 3.1 Neuroimaging',
    definition:
      'Measurable neural reorganization following skill practice: activity decreases in the effortful Frontoparietal Control Network and Dorsal Attention Network while Default Network activity increases.',
    examNote: 'Watch the arrow direction: FPN ↓, DAN ↓, Default Network ↑.'
  },
  {
    id: 'gardner-multiple-intelligences',
    term: 'Gardner’s 8 Multiple Intelligences',
    moduleId: '3-1',
    source: 'Howard Gardner',
    definition:
      'Pluralistic intelligence model spanning Verbal-Linguistic, Logical-Mathematical, Visual-Spatial, Musical, Naturalistic, Bodily-Kinesthetic, Interpersonal, and Intrapersonal domains.',
    examNote: 'Keep Interpersonal (reading others) separate from Intrapersonal (self-insight).'
  },
  {
    id: 'maintenance-rehearsal',
    term: 'Maintenance Rehearsal vs. Encoding',
    moduleId: '3-1',
    source: 'Atkinson-Shiffrin Mechanics',
    definition:
      'Maintenance rehearsal repeats surface details to keep items briefly alive inside Working Memory, whereas deep encoding weaves meaningful associations into Long-Term Memory.',
    examNote: 'Passive rereading stops at shallow familiarity and fails applied exam recall.'
  },
  {
    id: 'synaptic-neurotransmitters',
    term: 'Synaptic Neurotransmitters',
    moduleId: '3-1',
    source: 'Module 3.1 Cellular Learning',
    definition:
      'Chemical messengers crossing the microscopic synapse from axon terminals to neighboring dendrites—highlighting acetylcholine, glutamate, dopamine, and norepinephrine.',
    examNote: 'Know both impulse direction (axon -> terminal -> synapse -> dendrite) and these 4 names.'
  },
  {
    id: 'dweck-mindset-scale',
    term: 'Dweck 20-Item Mindset Assessment',
    moduleId: '3-2',
    source: 'Carol Dweck',
    definition:
      'Diagnostic 0–3 rating survey where Items 1–10 evaluate Fixed Mindset beliefs about static ability and Items 11–20 evaluate Growth Mindset beliefs in malleable learning.',
    examNote: 'Remember the split: Items 1–10 = Fixed; Items 11–20 = Growth.'
  },
  {
    id: 'false-growth-mindset',
    term: 'False Growth Mindset',
    moduleId: '3-2',
    source: 'Carol Dweck Clarification',
    definition:
      'Superficial slogan praising blind effort without correcting ineffective study techniques, denying students diagnostic feedback and strategic adjustments.',
    examNote: 'Real Growth Mindset combines persistence with upgraded methods and coaching.'
  },
  {
    id: 'motivation-nature-nurture',
    term: 'Motivation (Nature & Nurture)',
    moduleId: '3-2',
    source: 'Module 3.2 Foundations',
    definition:
      'Need or desire energizing and directing goal behavior, propelled jointly by Nature (biological survival pushes) and Nurture (learned cognitive and social pulls).',
    examNote: 'Complements Maslow’s hierarchy by explaining both innate and learned drivers.'
  },
  {
    id: 'smart-goals',
    term: 'S.M.A.R.T. Goal Criteria',
    moduleId: '3-2',
    source: 'Goal-Setting Execution',
    definition:
      'Operational checklist requiring goals to be Specific, Measurable, Attainable, Relevant, and Time-bound—turning Locke & Latham’s clarity principle into testable plans.',
    examNote: 'Reject options missing deadlines, realistic feasibility, or measurable benchmarks.'
  },
  {
    id: 'four-emotion-components',
    term: 'Four Components of Emotion',
    moduleId: '3-3-1',
    source: 'Module 3.3.1 Structure',
    definition:
      'Four coordinated facets forming any full emotional episode: Physiological Arousal, Cognitive Appraisal, Behavioral Expression, and private Subjective Experience.',
    examNote: 'Do not confuse observable Behavioral Expression (crying) with private Subjective Experience.'
  },
  {
    id: 'six-functions-emotions',
    term: 'Six Functions of Emotions',
    moduleId: '3-3-1',
    source: 'Module 3.3.1 Adaptive Roles',
    definition:
      'Six life-sustaining tasks served by emotion signals: Survival, Decision-Making, Communication, Relationship-Building, Motivation & Action, and Adaptation.',
    examNote: 'Remember Decision-Making and Adaptation alongside dramatic survival reactions.'
  },
  {
    id: 'agpd-work-tendency',
    term: 'AGPD Work Tendency Inventory',
    moduleId: '3-3-2',
    source: 'Module 3.3.2 Team Profiles',
    definition:
      '20-item behavioral work profiler distinguishing Action (dive straight in), Goal-Directed (target/outcome first), People-Person (group climate first), and Detailed (facts/rules first).',
    examNote: 'Social Awareness helps balance clashing A-G-P-D instincts inside group projects.'
  },
  {
    id: 'rumination',
    term: 'Rumination',
    moduleId: '3-3-2',
    source: 'Covert Regulation Traps',
    definition:
      'Maladaptive covert/cognitive loop of passively replaying painful remarks or mistakes without action, intensifying anxiety and depressive mood.',
    examNote: 'Classified under Covert/Cognitive tactics, yet harms well-being unlike Acceptance.'
  },
  {
    id: 'cognitive-reframing-checks',
    term: 'Cognitive Reframing Filter',
    moduleId: '3-3-3',
    source: 'Module 3.3.3 Toolkit',
    definition:
      'Structured cognitive challenge testing catastrophic stress thoughts against three empirical questions—Accuracy, Evidence, and Objective Facts—before forming balanced alternatives.',
    examNote: 'Core cognitive countermeasure against all-or-nothing exam catastrophizing.'
  },
  {
    id: 'social-support-five-forms',
    term: 'Five Forms of Social Support',
    moduleId: '3-3-3',
    source: 'Module 3.3.3 Support Toolkit',
    definition:
      'Comprehensive support mix: (1) emotional validation, (2) caring for others while protecting self, (3) instrumental practical help, (4) non-problem-focused companionship, and (5) professional support agencies.',
    examNote: 'Notice Form 4: restful shared activities without endlessly analyzing the crisis.'
  },
  {
    id: 'strengths-wheel',
    term: 'Strengths Wheel',
    moduleId: '3-3-3',
    source: 'Module 3.3.3 Reflection Tool',
    definition:
      'Personal resilience audit naming five coping strengths, documenting why each matters, rating 1–5 current usage, and planning action deployment under stress.',
    examNote: 'Shifts coping from panic avoidance toward deliberate mobilization of existing assets.'
  },
  {
    id: 'stressor-vs-response',
    term: 'Stressor vs. Stress Response',
    moduleId: '3-3-3',
    source: 'WHO / Hans Selye',
    definition:
      'A Stressor is the external demand (Catastrophes, Significant Life Changes, or Daily Hassles), while the Stress Response is internal mind-body mobilization expressed through 8 classic signs.',
    examNote: 'Daily Hassles erode health stealthily because repeated friction prevents full recovery.'
  }
];

const LESSON_MAP = Object.fromEntries(LESSONS.map((l) => [l.id, l]));

const FROM_LESSONS: GlossaryEntry[] = LESSONS.flatMap((lesson) =>
  lesson.definitions.map((def) => ({
    id: def.id,
    term: def.term,
    moduleId: lesson.id,
    moduleCode: lesson.code,
    moduleTitle: lesson.title,
    source: def.source,
    definition: def.definition,
    examNote: def.examNote,
    isSupplemental: false,
    lessonDefDomId: `def-${def.id}`
  }))
);

const FROM_SUPPLEMENTAL: GlossaryEntry[] = SUPPLEMENTAL_TERMS.map((item) => {
  const mod = LESSON_MAP[item.moduleId];
  return {
    ...item,
    moduleCode: mod?.code ?? item.moduleId,
    moduleTitle: mod?.title ?? '',
    isSupplemental: true
  };
});

export const TOTAL_GLOSSARY: GlossaryEntry[] = [...FROM_LESSONS, ...FROM_SUPPLEMENTAL].sort(
  (a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' })
);
