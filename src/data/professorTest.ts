import { McqQuestion, ModuleId } from '../types/course';

export interface ProfSlideFocus {
  moduleId: ModuleId;
  moduleCode: string;
  topic: string;
  emphasis: string;
  watchOut: string;
}

export interface ProfIdentificationItem {
  id: string;
  number: number;
  moduleId: ModuleId;
  moduleCode: string;
  prompt: string;
  officialAnswer: string;
  acceptedAnswers: string[];
  explanation: string;
}

export const PROF_IDENTIFICATION_ITEMS: ProfIdentificationItem[] = [
  {
    id: 'teacher-01',
    number: 1,
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    prompt: '______ online has resulted in a disinhibition which can have positive and negative impacts',
    officialAnswer: 'ANONYMITY',
    acceptedAnswers: ['ANONYMITY', 'ANONYMITY ONLINE'],
    explanation:
      'Screen anonymity and hidden physical cues loosen everyday social brakes (Online Disinhibition), producing both helpful self-disclosure and toxic hostility.'
  },
  {
    id: 'teacher-02',
    number: 2,
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    prompt: 'It is the process of creating a carefully chosen digital representation or expression of the real-world self.',
    officialAnswer: 'SELECTIVE SELF-PRESENTATION',
    acceptedAnswers: [
      'SELECTIVE SELF-PRESENTATION',
      'SELECTIVE SELF PRESENTATION',
      'SELF-PRESENTATION',
      'SELF PRESENTATION'
    ],
    explanation:
      'Selective Self-Presentation curates specific photos, captions, and bios to project an intentional online version of the real-world self.'
  },
  {
    id: 'teacher-03',
    number: 3,
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    prompt:
      'At the start of the semester, Berta was eager to participate in group activities, but her classmates now report that she is frequently absent and fails to contribute to group tasks. What Filipino trait does Berta exhibit?',
    officialAnswer: 'NINGAS COGON',
    acceptedAnswers: [
      'NINGAS COGON',
      'NINGAS-COGON',
      'NINGAS KUGON',
      'NINGAS-KUGON',
      'NINGAS COGON SYNDROME'
    ],
    explanation:
      'Ningas Cogon describes intense enthusiasm at the launch of an endeavor followed by rapid burnout and abandonment once steady effort is required.'
  },
  {
    id: 'teacher-04',
    number: 4,
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    prompt: 'What does A in S.M.A.R.T. goals stand for?',
    officialAnswer: 'ATTAINABLE',
    acceptedAnswers: ['ATTAINABLE', 'ACHIEVABLE', 'ATTAINABLE / ACHIEVABLE'],
    explanation:
      'In Module 3.2, S.M.A.R.T. stands for Specific, Measurable, Attainable (achievable/realistic), Relevant, and Time-bound.'
  },
  {
    id: 'teacher-05',
    number: 5,
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    prompt: 'Name one function of emotions.',
    officialAnswer: 'SURVIVAL (OR DECISION-MAKING / COMMUNICATION / RELATIONSHIP-BUILDING / MOTIVATION / ADAPTATION)',
    acceptedAnswers: [
      'SURVIVAL',
      'DECISION-MAKING',
      'DECISION MAKING',
      'COMMUNICATION',
      'COMMUNICATING',
      'RELATIONSHIP-BUILDING',
      'RELATIONSHIP BUILDING',
      'RELATIONSHIPS',
      'BUILDING RELATIONSHIPS',
      'MOTIVATION',
      'MOTIVATION AND ACTION',
      'MOTIVATION & ACTION',
      'ACTION',
      'ADAPTATION',
      'ADAPTING'
    ],
    explanation:
      'Module 3.3.1 lists 6 core Functions of Emotions: Survival, Decision-Making, Communication, Relationship-Building, Motivation & Action, and Adaptation.'
  },
  {
    id: 'teacher-06',
    number: 6,
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    prompt:
      'It is the capacity for recognizing our own feelings and those of others, for motivating ourselves, and for managing emotions effectively in ourselves and others.',
    officialAnswer: 'EMOTIONAL INTELLIGENCE',
    acceptedAnswers: ['EMOTIONAL INTELLIGENCE', 'EI', 'EQ'],
    explanation:
      'Daniel Goleman (1998) defines Emotional Intelligence as recognizing our own and others’ feelings, motivating ourselves, and managing emotions smoothly.'
  },
  {
    id: 'teacher-07',
    number: 7,
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    prompt: "In Maslow's hierarchy of needs, this is the most basic human need.",
    officialAnswer: 'PHYSIOLOGICAL NEEDS',
    acceptedAnswers: [
      'PHYSIOLOGICAL NEEDS',
      'PHYSIOLOGICAL',
      'PHYSIOLOGICAL NEED',
      'BASIC PHYSIOLOGICAL NEEDS'
    ],
    explanation:
      'Maslow’s foundation tier starts with Physiological Needs (food, water, air, sleep, shelter) before Safety, Love/Belonging, Esteem, and Self-Actualization.'
  },
  {
    id: 'teacher-08',
    number: 8,
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    prompt: "It is the ability of the brain to change throughout one's life.",
    officialAnswer: 'NEUROPLASTICITY',
    acceptedAnswers: ['NEUROPLASTICITY', 'BRAIN PLASTICITY', 'NEURAL PLASTICITY'],
    explanation:
      'Neuroplasticity enables the brain to remodel across the lifespan by forming new neural connections, thickening myelin sheaths, and reorganizing active pathways.'
  },
  {
    id: 'teacher-09',
    number: 9,
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    prompt:
      'It is defined as the complex array of mental processes involved in remembering, perceiving, and thinking, and how these processes are employed.',
    officialAnswer: 'COGNITION',
    acceptedAnswers: ['COGNITION'],
    explanation:
      'Verbatim definition from Ashcraft & Radavansky (2010) in Module 3.1: Cognition encompasses both the mental processes and how we deploy them.'
  },
  {
    id: 'teacher-10',
    number: 10,
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    prompt: 'Who introduced the triarchic theory of intelligence?',
    officialAnswer: 'ROBERT STERNBERG',
    acceptedAnswers: ['ROBERT STERNBERG', 'STERNBERG', 'ROBERT J. STERNBERG', 'ROBERT J STERNBERG'],
    explanation:
      'Robert Sternberg proposed the Triarchic Theory of Intelligence comprising Componential (Analytical), Experiential (Creative), and Contextual (Practical) domains.'
  },
  {
    id: 'teacher-11',
    number: 11,
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    prompt:
      'It pertains to the judicial act of adopting a foreigner and clothing him with the privileges of a native-born citizen.',
    officialAnswer: 'NATURALIZATION',
    acceptedAnswers: ['NATURALIZATION', 'JUDICIAL NATURALIZATION'],
    explanation:
      'Under de Leon (2011) and Art. IV, Sec. 1(4), Naturalization is the judicial act granting native-born privileges while renouncing former national allegiance.'
  },
  {
    id: 'teacher-12',
    number: 12,
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    prompt: 'It is how emotions shown through actions, facial expression voice, and body language.',
    officialAnswer: 'BEHAVIORAL EXPRESSION',
    acceptedAnswers: ['BEHAVIORAL EXPRESSION', 'BEHAVIORAL', 'BEHAVIOURAL EXPRESSION'],
    explanation:
      'Behavioral Expression is the observable outward component of emotion (alongside Physiological Arousal, Cognitive Appraisal, and Subjective Experience).'
  },
  {
    id: 'teacher-13',
    number: 13,
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    prompt: 'He wrote about the extended self in the digital world.',
    officialAnswer: 'RUSSELL BELK',
    acceptedAnswers: ['RUSSELL BELK', 'BELK', 'RUSSELL W. BELK', 'RUSSELL W BELK'],
    explanation:
      'Russell W. Belk authored "Extended Self in a Digital World," explaining how avatars, digital possessions, and online archives integrate into identity.'
  },
  {
    id: 'teacher-14',
    number: 14,
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    prompt: 'It is a need or desire that energizes and directs behavior.',
    officialAnswer: 'MOTIVATION',
    acceptedAnswers: ['MOTIVATION'],
    explanation:
      'Module 3.2 defines Motivation as the internal need or desire (shaped by Nature and Nurture) that energizes and directs goal-oriented behavior.'
  },
  {
    id: 'teacher-15',
    number: 15,
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    prompt: 'A state worry or mental tension caused by a difficult situation.',
    officialAnswer: 'STRESS',
    acceptedAnswers: ['STRESS'],
    explanation:
      'The World Health Organization defines Stress as a state of worry or mental tension caused by a difficult situation, prompting humans to address challenges and threats.'
  },
  {
    id: 'teacher-16',
    number: 16,
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    prompt: 'It occurs when people experience positive events that require them to adjust.',
    officialAnswer: 'EUSTRESS',
    acceptedAnswers: ['EUSTRESS'],
    explanation:
      'Eustress is beneficial, energizing stress triggered by positive events and growth challenges requiring adaptation—contrasted with overwhelming Distress.'
  },
  {
    id: 'teacher-17',
    number: 17,
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    prompt: 'Bandura indicated that there are different ways in building self-efficacy. Name only one',
    officialAnswer: 'MASTERY EXPERIENCES (OR SOCIAL MODELING / SOCIAL PERSUASION / STATES OF PHYSIOLOGY)',
    acceptedAnswers: [
      'MASTERY EXPERIENCES',
      'MASTERY EXPERIENCE',
      'MASTERY',
      'SOCIAL MODELING',
      'VICARIOUS EXPERIENCES',
      'VICARIOUS EXPERIENCE',
      'SOCIAL PERSUASION',
      'VERBAL PERSUASION',
      'STATES OF PHYSIOLOGY',
      'PHYSIOLOGICAL STATES',
      'PHYSIOLOGICAL AND EMOTIONAL STATES',
      'PSYCHOLOGICAL RESPONSES',
      'EMOTIONAL STATES'
    ],
    explanation:
      'Albert Bandura’s 4 Sources of Self-Efficacy are: (1) Mastery Experiences, (2) Social Modeling / Vicarious Experiences, (3) Social Persuasion, and (4) States of Physiology.'
  },
  {
    id: 'teacher-18',
    number: 18,
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    prompt:
      "According to the theory of multiple intelligence, it is the ability to be sensitive of other people's thoughts and emotions",
    officialAnswer: 'INTERPERSONAL INTELLIGENCE',
    acceptedAnswers: ['INTERPERSONAL INTELLIGENCE', 'INTERPERSONAL'],
    explanation:
      'In Howard Gardner’s Multiple Intelligences, Interpersonal Intelligence discerns others’ moods, motives, and feelings (vs. Intrapersonal = self-awareness).'
  },
  {
    id: 'teacher-19',
    number: 19,
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    prompt: 'Section 1, Article IV of the ____ Constitution provides the criteria for citizenship in the Philippines.',
    officialAnswer: '1987',
    acceptedAnswers: ['1987', '1987 PHILIPPINE', '1987 PHILIPPINE CONSTITUTION', '1987 CONSTITUTION'],
    explanation:
      'Section 1, Article IV of the 1987 Philippine Constitution enumerates the four legal pathways to Filipino citizenship.'
  },
  {
    id: 'teacher-20',
    number: 20,
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    prompt:
      "It involves denial and masking of facial expressions to hide one's current emotional state in certain situations where expressing feelings will not always have positive outcomes, suppression may be practical.",
    officialAnswer: 'SUPPRESSION',
    acceptedAnswers: ['SUPPRESSION', 'EXPRESSIVE SUPPRESSION', 'EMOTIONAL SUPPRESSION'],
    explanation:
      'Module 3.3.2 notes that Suppression masks outward facial expressions late in an episode—costly if chronic, yet sometimes tactically practical.'
  }
];

export const PROF_SLIDE_FOCUS: ProfSlideFocus[] = [
  {
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    topic: 'Constitutional Citizenship & Filipino Values',
    emphasis:
      'Article IV, Section 1(1)–(4) rules, Jus Sanguinis vs. Jus Soli, Judicial Naturalization, and the 7 Strengths vs. 7 Weaknesses.',
    watchOut:
      'Always test birth dates against January 17, 1973 for maternal-line citizenship—and remember democracy balances majority rule with human rights.'
  },
  {
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    topic: 'Digital Self, Belk Extended Self & Disinhibition',
    emphasis:
      'Selective self-presentation, Bartle (2004) avatar embodiment, Private/Public Self inversion, benign vs. toxic disinhibition, and 13 PIU warning signs.',
    watchOut:
      'Present day defaults to Public Self "on the wall" while Privacy requires effort; hour count alone never defines pathology without behavioral markers.'
  },
  {
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    topic: 'Cognition, Memory Pipeline & Brain Plasticity',
    emphasis:
      'Ashcraft & Radavansky (2010), Sensory/Working (10–15s)/LTM, 4 synaptic neurotransmitters, sleep reverse-firing, myelin, and Gardner vs. Sternberg.',
    watchOut:
      'After training, Frontoparietal Control and Dorsal Attention networks DECREASE while Default Network INCREASES.'
  },
  {
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    topic: 'Motivation, Self-Efficacy, Mindset & SMART Goals',
    emphasis:
      'Maslow hierarchy order, Bandura’s 4 efficacy sources, Dweck’s 20-item scale, Locke & Latham’s 5 Principles, and SMART structure.',
    watchOut:
      'Items 1–10 test Fixed Mindset and Items 11–20 test Growth Mindset; vague "do my best" aims consistently underperform specific challenging targets.'
  },
  {
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    topic: 'Emotions, Feelings, Moods & 5 Theories',
    emphasis:
      'Emotion -> Feeling -> Mood spectrum, 4 components, James-Lange vs. Cannon-Bard vs. Schachter-Singer vs. Zajonc/LeDoux vs. Lazarus, and 6 functions.',
    watchOut:
      'Know Slide 11’s true mapping (Zajonc/LeDoux = instant pre-appraisal; Lazarus = cognitive appraisal) and watch for Slide 12’s swapped labels.'
  },
  {
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    topic: 'Emotional Intelligence, AGPD & Regulation',
    emphasis:
      'Bar-On, Mayer et al., Goleman’s 4 quadrants, AGPD work styles, Cognitive Reappraisal vs. Suppression, Covert/Overt tactics, and 6 maturity traits.',
    watchOut:
      'Both Covert (Acceptance vs. Rumination) and Overt (Exercise vs. Substance Abuse) lists contain healthy AND unhealthy behaviors.'
  },
  {
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    topic: 'Stressors, Selye’s GAS Curve & 6 Coping Tools',
    emphasis:
      'Stressor vs. Stress Response, Eustress vs. Distress, Daily Hassles impact, Selye (1976) GAS phases, 8 symptoms, S.T.O.P., 4-7-8, and Reframing.',
    watchOut:
      'Phase 2 (Resistance) looks normal externally while reserves drain; 4-7-8 puts 8 full seconds on the EXHALE.'
  }
];

export const PROF_REVIEW_QUESTIONS: McqQuestion[] = [
  // MODULE 2.4 (4 QUESTIONS)
  {
    id: 'prof-2-4-1',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Exam Trap',
    stem: 'Which constitutional clause governs a person born in 1970 to a Filipino mother and a foreign father who elected Philippine citizenship at age 21?',
    conceptAnchor: 'Art. IV, Sec. 1(3) Pre-1973 Rule',
    options: [
      {
        id: 'a',
        text: 'Article IV, Section 1(1) covering citizens at adoption',
        isCorrect: false,
        rationale: 'Paragraph (1) covers those already citizens when the 1987 Constitution took effect.'
      },
      {
        id: 'b',
        text: 'Article IV, Section 1(4) covering judicial naturalization',
        isCorrect: false,
        rationale: 'Naturalization applies to foreign nationals adopting Philippine citizenship through court decree.'
      },
      {
        id: 'c',
        text: 'Article IV, Section 1(3) covering pre-1973 maternal election',
        isCorrect: true,
        rationale: 'Correct. Births BEFORE January 17, 1973 to Filipino mothers required formal election upon reaching majority under Section 1(3).'
      },
      {
        id: 'd',
        text: 'Article IV, Section 1(2) covering post-1973 automatic birth',
        isCorrect: false,
        rationale: 'Section 1(2) grants automatic birth citizenship for citizen fathers or mothers without requiring election.'
      }
    ]
  },
  {
    id: 'prof-2-4-2',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Foundational',
    stem: 'According to 2 Am. Jur. 651 cited in de Leon (2011), what dual legal implication accompanies judicial Naturalization?',
    conceptAnchor: 'Judicial Naturalization Implications',
    options: [
      {
        id: 'a',
        text: 'Renouncing former nationality and entering new body politic allegiance',
        isCorrect: true,
        rationale: 'Correct. Naturalization legally entails renouncing prior nationality while assuming allegiance and native-born privileges.'
      },
      {
        id: 'b',
        text: 'Retaining tourist visa exemptions without pledging national fidelity',
        isCorrect: false,
        rationale: 'Naturalization confers full citizenship duties rather than temporary tourist exemptions.'
      },
      {
        id: 'c',
        text: 'Inheriting automatic territorial birthright regardless of adult residence',
        isCorrect: false,
        rationale: 'Territorial birthright describes Jus Soli, not adult judicial naturalization.'
      },
      {
        id: 'd',
        text: 'Replacing local tax duties with honorary community observer status',
        isCorrect: false,
        rationale: 'Naturalized citizens assume full civic obligations alongside native-born citizens.'
      }
    ]
  },
  {
    id: 'prof-2-4-3',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Applied',
    stem: 'Which synthesis captures Module 2.4’s core argument about Filipino cultural values such as Family Orientation and Pakikisama?',
    conceptAnchor: 'Cultural Value Polarity',
    options: [
      {
        id: 'a',
        text: 'Traditional values belong strictly outside modern democratic governance',
        isCorrect: false,
        rationale: 'Constructive traits like bayanihan and industry strongly reinforce democratic communities.'
      },
      {
        id: 'b',
        text: 'Cultural weaknesses occur only among citizens naturalized in adulthood',
        isCorrect: false,
        rationale: 'Both strengths and weaknesses reflect broad shared socialization patterns.'
      },
      {
        id: 'c',
        text: 'Strong kinship ties always prevent nepotism and political favoritism',
        isCorrect: false,
        rationale: 'Unchecked family loyalty frequently fuels nepotism and political dynasties.'
      },
      {
        id: 'd',
        text: 'Constructive relational strengths turn civic-harming when left unchecked',
        isCorrect: true,
        rationale: 'Correct. Family Orientation can distort into Extreme Family Centeredness, and Pakikisama into submissive conformity.'
      }
    ]
  },
  {
    id: 'prof-2-4-4',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Foundational',
    stem: 'Why does Module 2.4 conclude that fulfilling civic responsibilities "does not come from the head, but from the heart"?',
    conceptAnchor: 'Heart-Led Citizen Virtue',
    options: [
      {
        id: 'a',
        text: 'Because emotional impulses replace written laws in democratic courts',
        isCorrect: false,
        rationale: 'Constitutional law still governs courts; civic devotion animates citizens to uphold it.'
      },
      {
        id: 'b',
        text: 'Because durable citizenship demands lived moral care beyond dry rules',
        isCorrect: true,
        rationale: 'Correct. Laws define status, yet democracy thrives only when citizens actively care for the common good.'
      },
      {
        id: 'c',
        text: 'Because cognitive memory cannot retain basic civic tax schedules',
        isCorrect: false,
        rationale: 'The maxim addresses moral civic motivation rather than memory limits.'
      },
      {
        id: 'd',
        text: 'Because majority votes override individual rights during crises',
        isCorrect: false,
        rationale: 'Protecting individual human rights remains democracy’s prime function.'
      }
    ]
  },

  // MODULE 2.5 (4 QUESTIONS)
  {
    id: 'prof-2-5-1',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Exam Trap',
    stem: 'Which pairing states the exact historical reversal between Private Self and Public Self "on the wall" in Module 2.5?',
    conceptAnchor: 'Private vs. Public Self Inversion',
    options: [
      {
        id: 'a',
        text: 'Past: Public was automatic | Present: Private is automatic',
        isCorrect: false,
        rationale: 'That reverses both timelines; privacy used to be automatic.'
      },
      {
        id: 'b',
        text: 'Past: Both needed licenses | Present: Neither needs control',
        isCorrect: false,
        rationale: 'Modern users must work deliberately to guard privacy against default sharing.'
      },
      {
        id: 'c',
        text: 'Past: Privacy was illegal | Present: Anonymity is required',
        isCorrect: false,
        rationale: 'Privacy was simply the low-effort social baseline prior to feeds.'
      },
      {
        id: 'd',
        text: 'Past: Private was default | Present: Public is default',
        isCorrect: true,
        rationale: 'Correct. Historically privacy was effortless while publicity took effort; today public wall life is default.'
      }
    ]
  },
  {
    id: 'prof-2-5-2',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Foundational',
    stem: 'According to Russell Belk and Richard Bartle (2004), why do digital avatars and virtual possessions feel deeply personal?',
    conceptAnchor: 'Extended Self & Avatar Embodiment',
    options: [
      {
        id: 'a',
        text: 'Digital algorithms delete real memories once profiles turn offline',
        isCorrect: false,
        rationale: 'Social platforms preserve rather than erase shared autobiographical archives.'
      },
      {
        id: 'b',
        text: 'Users absorb virtual goods and avatars into identity expression',
        isCorrect: true,
        rationale: 'Correct. Avatars enable idealized self-embodiment while virtual possessions manage impressions and preserve memories.'
      },
      {
        id: 'c',
        text: 'Online badges substitute completely for face-to-face family belonging',
        isCorrect: false,
        rationale: 'Replacing real relationships for screens actually flags Pathologic Internet Use.'
      },
      {
        id: 'd',
        text: 'Platforms guarantee identical attachment strength across all ages',
        isCorrect: false,
        rationale: 'Belk notes attachment to digital artifacts varies notably across age groups.'
      }
    ]
  },
  {
    id: 'prof-2-5-3',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Applied',
    stem: 'Which overview accurately describes Online Disinhibition as presented in Module 2.5?',
    conceptAnchor: 'Benign & Toxic Disinhibition',
    options: [
      {
        id: 'a',
        text: 'Lowered screen restraint creating both support candor and hostility',
        isCorrect: true,
        rationale: 'Correct. Anonymity and missing physical cues loosen social brakes positively (candor) and negatively (flaming).'
      },
      {
        id: 'b',
        text: 'Strict self-censorship enforcing cautious silence inside all forums',
        isCorrect: false,
        rationale: 'Disinhibition lowers restraint rather than silencing expression.'
      },
      {
        id: 'c',
        text: 'Deliberate facial suppression used to conceal distress in classrooms',
        isCorrect: false,
        rationale: 'Expressive suppression is an emotion-regulation tactic in Module 3.3.2.'
      },
      {
        id: 'd',
        text: 'Mandatory legal verification matching user handles to birth records',
        isCorrect: false,
        rationale: 'Legal identity records govern citizenship rules rather than screen disinhibition.'
      }
    ]
  },
  {
    id: 'prof-2-5-4',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Applied',
    stem: 'Which pair specifically separates Pathologic Internet Use (13 Warning Signs) from heavy productive coursework online?',
    conceptAnchor: 'Diagnostic Screening Criteria',
    options: [
      {
        id: 'a',
        text: 'Spending four focused hours drafting citations before normal bedtime',
        isCorrect: false,
        rationale: 'Focused study with healthy sleep intact does not trigger pathology indicators.'
      },
      {
        id: 'b',
        text: 'Organizing academic articles into shared cloud folders with peers',
        isCorrect: false,
        rationale: 'Constructive academic collaboration exhibits zero compulsion or impairment.'
      },
      {
        id: 'c',
        text: 'Deception about screen hours paired with withdrawal irritability',
        isCorrect: true,
        rationale: 'Correct. Lying about usage, sleep loss, irritation when interrupted, and dropping offline hobbies define the 13 signs.'
      },
      {
        id: 'd',
        text: 'Limiting personal wall photos exclusively to verified close relatives',
        isCorrect: false,
        rationale: 'Managing privacy settings protects healthy Private Self boundaries.'
      }
    ]
  },

  // MODULE 3.1 (4 QUESTIONS)
  {
    id: 'prof-3-1-1',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Exam Trap',
    stem: 'Which pairing states the accurate retention durations inside the Atkinson-Shiffrin Memory Model?',
    conceptAnchor: 'Sensory vs. Working Memory Duration',
    options: [
      {
        id: 'a',
        text: 'Sensory: thirty minutes | Working: several permanent weeks',
        isCorrect: false,
        rationale: 'Permanent retention belongs to Long-Term Memory rather than Sensory or Working buffers.'
      },
      {
        id: 'b',
        text: 'Sensory: under two seconds | Working: ten to fifteen seconds',
        isCorrect: true,
        rationale: 'Correct. Sensory echoes fade within ~2 seconds; Working Memory holds items ~10–15 seconds (up to ~1 min).'
      },
      {
        id: 'c',
        text: 'Sensory: ten minutes | Working: fraction of a millisecond',
        isCorrect: false,
        rationale: 'Sensory capture is briefer than Working Memory, not longer.'
      },
      {
        id: 'd',
        text: 'Sensory: eight sleep hours | Working: twenty-four hours exact',
        isCorrect: false,
        rationale: 'Sleep consolidates STM into LTM rather than indexing Sensory duration.'
      }
    ]
  },
  {
    id: 'prof-3-1-2',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Foundational',
    stem: 'Which two physical brain processes from Module 3.1 explain why multi-day spaced practice paired with full sleep beats cramming?',
    conceptAnchor: 'Sleep Reverse Firing & Myelin Sheath',
    options: [
      {
        id: 'a',
        text: 'Sensory decay stops while birth neurons double past 200 billion',
        isCorrect: false,
        rationale: 'Pruning trims unused connections from ~100B rather than doubling birth counts.'
      },
      {
        id: 'b',
        text: 'Cortisol dissolves axons while maintenance rehearsal blocks recall',
        isCorrect: false,
        rationale: 'Spaced practice strengthens pathways rather than dissolving axons.'
      },
      {
        id: 'c',
        text: 'Dendrites detach completely so Working Memory freezes at fifteen days',
        isCorrect: false,
        rationale: 'Sleep consolidation strengthens synaptic connections rather than freezing Working Memory.'
      },
      {
        id: 'd',
        text: 'Hippocampus fires in reverse during sleep while myelin thickens',
        isCorrect: true,
        rationale: 'Correct. Repeated study thickens myelin sheaths, and sleep lets the hippocampus fire in reverse to consolidate STM into LTM.'
      }
    ]
  },
  {
    id: 'prof-3-1-3',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Exam Trap',
    stem: 'How do the Frontoparietal Control, Dorsal Attention, and Default Networks shift once repeated practice automates a skill?',
    conceptAnchor: 'Trained Brain Network Shifts',
    options: [
      {
        id: 'a',
        text: 'Frontoparietal and dorsal attention spike while Default shuts off',
        isCorrect: false,
        rationale: 'Effortful control demands decrease rather than spike after mastery.'
      },
      {
        id: 'b',
        text: 'Only Dorsal Attention drops while Control and Default hold flat',
        isCorrect: false,
        rationale: 'Both Frontoparietal Control and Dorsal Attention decrease as Default activity climbs.'
      },
      {
        id: 'c',
        text: 'Control and dorsal attention decrease while Default Network rises',
        isCorrect: true,
        rationale: 'Correct. Module 3.1 reports FPN ↓, DAN ↓ (less strain needed), and Default Network ↑.'
      },
      {
        id: 'd',
        text: 'All three networks invert roles only during passive re-reading',
        isCorrect: false,
        rationale: 'Passive re-reading rarely builds automated neural mastery.'
      }
    ]
  },
  {
    id: 'prof-3-1-4',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Applied',
    stem: 'Which distinction correctly separates Robert Sternberg’s Contextual Intelligence from Howard Gardner’s Intrapersonal Intelligence?',
    conceptAnchor: 'Sternberg Contextual vs. Gardner Intrapersonal',
    options: [
      {
        id: 'a',
        text: 'Contextual adapts to environments; Intrapersonal understands self',
        isCorrect: true,
        rationale: 'Correct. Contextual ("street smarts") selects or shapes external settings; Intrapersonal reads inward feelings and motives.'
      },
      {
        id: 'b',
        text: 'Contextual classifies plants; Intrapersonal solves abstract math',
        isCorrect: false,
        rationale: 'Plant classification is Gardner’s Naturalistic intelligence; abstract logic is Componential/Logical.'
      },
      {
        id: 'c',
        text: 'Contextual tracks rhythm; Intrapersonal reads peer body language',
        isCorrect: false,
        rationale: 'Reading other people belongs to Interpersonal—NOT Intrapersonal—intelligence.'
      },
      {
        id: 'd',
        text: 'Contextual invents novel art; Intrapersonal requires no reflection',
        isCorrect: false,
        rationale: 'Novel creative synthesis belongs to Sternberg’s Experiential facet.'
      }
    ]
  },

  // MODULE 3.2 (4 QUESTIONS)
  {
    id: 'prof-3-2-1',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Applied',
    stem: 'Within Albert Bandura’s four Sources of Self-Efficacy, how does the strongest builder differ from Social Persuasion?',
    conceptAnchor: 'Mastery vs. Social Persuasion',
    options: [
      {
        id: 'a',
        text: 'Mastery watches peers succeed; Persuasion monitors pulse cues',
        isCorrect: false,
        rationale: 'Watching similar peers succeed is Social Modeling, and monitoring pulse is States of Physiology.'
      },
      {
        id: 'b',
        text: 'Mastery avoids hard problems; Persuasion uses blind effort praise',
        isCorrect: false,
        rationale: 'Mastery specifically grows by overcoming real challenges yourself.'
      },
      {
        id: 'c',
        text: 'Mastery stems from own wins; Persuasion comes from credible coaches',
        isCorrect: true,
        rationale: 'Correct. Personal Mastery Experiences provide firsthand proof of ability, outlasting verbal Social Persuasion alone.'
      },
      {
        id: 'd',
        text: 'Mastery tracks global worth; Persuasion replaces numeric targets',
        isCorrect: false,
        rationale: 'Global worth describes Self-Esteem rather than task-specific Self-Efficacy.'
      }
    ]
  },
  {
    id: 'prof-3-2-2',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Foundational',
    stem: 'How are Items 1–10 and Items 11–20 partitioned inside Carol Dweck’s 20-item Mindset Assessment included in Module 3.2?',
    conceptAnchor: 'Dweck 20-Item Mindset Partition',
    options: [
      {
        id: 'a',
        text: 'Items 1–10 evaluate Fixed beliefs; Items 11–20 evaluate Growth',
        isCorrect: true,
        rationale: 'Correct. Items 1–10 measure Fixed Mindset endorsement while Items 11–20 measure Growth Mindset endorsement.'
      },
      {
        id: 'b',
        text: 'Items 1–10 rate AGPD Action; Items 11–20 rate People warmth',
        isCorrect: false,
        rationale: 'Action and People-Person belong to Module 3.3.2’s AGPD inventory.'
      },
      {
        id: 'c',
        text: 'Items 1–10 score Maslow tiers; Items 11–20 score SMART deadlines',
        isCorrect: false,
        rationale: 'Dweck’s 20 items focus strictly on beliefs about whether intelligence can grow.'
      },
      {
        id: 'd',
        text: 'Items 1–10 audit sleep habits; Items 11–20 audit anxiety signs',
        isCorrect: false,
        rationale: 'Sleep and somatic symptom checklists appear in Modules 3.1 and 3.3.3.'
      }
    ]
  },
  {
    id: 'prof-3-2-3',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Foundational',
    stem: 'Why did Edwin Locke and Gary Latham demonstrate that specific challenging targets beat telling students "just do your best"?',
    conceptAnchor: 'Locke & Latham Empirical Core',
    options: [
      {
        id: 'a',
        text: 'Because challenging aims require zero feedback or time schedules',
        isCorrect: false,
        rationale: 'Feedback and deadlines are essential principles in Locke & Latham’s model.'
      },
      {
        id: 'b',
        text: 'Because vague wishes fulfill Maslow’s Physiological tier faster',
        isCorrect: false,
        rationale: 'Maslow’s physiological survival tier depends on sleep, water, and nutrition.'
      },
      {
        id: 'c',
        text: 'Because easy unmeasured intentions prevent task stress entirely',
        isCorrect: false,
        rationale: 'Easy intentions weaken effort and persistence rather than optimizing outcomes.'
      },
      {
        id: 'd',
        text: 'Because explicit metrics direct effort and enable corrective checks',
        isCorrect: true,
        rationale: 'Correct. Clarity, Challenge, Commitment, Feedback, and manageable Task Complexity turn goals into measurable action.'
      }
    ]
  },
  {
    id: 'prof-3-2-4',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Exam Trap',
    stem: 'Which statement separates Albert Bandura’s Self-Efficacy cleanly from general Self-Esteem?',
    conceptAnchor: 'Self-Efficacy vs. Self-Esteem',
    options: [
      {
        id: 'a',
        text: 'Self-Efficacy reflects genetic IQ; Self-Esteem reflects sleep health',
        isCorrect: false,
        rationale: 'Neither construct measures genetic intelligence quotient.'
      },
      {
        id: 'b',
        text: 'Self-Efficacy judges task skill; Self-Esteem rates broad self-worth',
        isCorrect: true,
        rationale: 'Correct. A learner can feel solid global Self-Esteem yet hold low task Self-Efficacy in calculus—and vice versa.'
      },
      {
        id: 'c',
        text: 'Self-Efficacy stays static forever; Self-Esteem shifts hourly',
        isCorrect: false,
        rationale: 'Self-Efficacy develops dynamically across mastery, modeling, persuasion, and physiology.'
      },
      {
        id: 'd',
        text: 'Self-Efficacy applies to emotions; Self-Esteem strictly to sports',
        isCorrect: false,
        rationale: 'Self-Efficacy operates across academic, athletic, and health domains.'
      }
    ]
  },

  // MODULE 3.3.1 (4 QUESTIONS)
  {
    id: 'prof-3-3-1-1',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Exam Trap',
    stem: 'How does Module 3.3.1 reconcile Slide 11’s authoritative two-column table with Slide 12’s swapped summary labels?',
    conceptAnchor: 'Slide 11 vs. Slide 12 Reconciliation',
    options: [
      {
        id: 'a',
        text: 'Slide 11 is accurate: Zajonc is instant pre-appraisal; Lazarus appraises',
        isCorrect: true,
        rationale: 'Correct. Zajonc/LeDoux prove rapid amygdala reactions before appraisal; Lazarus argues cognitive appraisal shapes emotion.'
      },
      {
        id: 'b',
        text: 'Slide 12 is accurate: Zajonc requires conscious essay appraisal first',
        isCorrect: false,
        rationale: 'Slide 12 accidentally swapped those two summary labels.'
      },
      {
        id: 'c',
        text: 'Both theorists agree emotions fire strictly twenty seconds after thought',
        isCorrect: false,
        rationale: 'Zajonc and LeDoux demonstrate split-second pre-conscious startle pathways.'
      },
      {
        id: 'd',
        text: 'Both theories reject physiological heart rate changes in fear events',
        isCorrect: false,
        rationale: 'Both acknowledge rapid bodily mobilization during threat episodes.'
      }
    ]
  },
  {
    id: 'prof-3-3-1-2',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Foundational',
    stem: 'Which ordering arranges Emotions, Feelings, and Moods strictly from SHORTEST/SHARPEST to LONGEST/MILDEST?',
    conceptAnchor: 'Affective Duration & Intensity',
    options: [
      {
        id: 'a',
        text: 'Moods shortest, Feelings intermediate, Emotions longest',
        isCorrect: false,
        rationale: 'Moods endure across hours or days, whereas Emotions flare briefly.'
      },
      {
        id: 'b',
        text: 'Feelings shortest, Emotions intermediate, Moods longest',
        isCorrect: false,
        rationale: 'Feelings outlast the sudden emotional spark via personal meaning.'
      },
      {
        id: 'c',
        text: 'Emotions shortest, Feelings intermediate, Moods longest',
        isCorrect: true,
        rationale: 'Correct. Emotions surge briefly on triggers; Feelings interpret them longer; Moods form sustained background climates.'
      },
      {
        id: 'd',
        text: 'Emotions shortest, Moods intermediate, Feelings longest',
        isCorrect: false,
        rationale: 'Background Moods drift longer than discrete stimulus-linked Feelings.'
      }
    ]
  },
  {
    id: 'prof-3-3-1-3',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Exam Trap',
    stem: 'Which mechanism differentiates James-Lange Theory strictly from Schachter-Singer’s Two-Factor Theory?',
    conceptAnchor: 'James-Lange vs. Schachter-Singer',
    options: [
      {
        id: 'a',
        text: 'James-Lange skips bodily change; Schachter-Singer omits brain input',
        isCorrect: false,
        rationale: 'James-Lange literally begins with bodily response causing emotion.'
      },
      {
        id: 'b',
        text: 'James-Lange reads body directly; Schachter-Singer adds context label',
        isCorrect: true,
        rationale: 'Correct. James-Lange ties specific arousal directly to feeling; Schachter-Singer requires arousal PLUS a cognitive label.'
      },
      {
        id: 'c',
        text: 'James-Lange fires body and mind together; Schachter-Singer ignores arousal',
        isCorrect: false,
        rationale: 'Simultaneous parallel output describes Cannon-Bard rather than James-Lange.'
      },
      {
        id: 'd',
        text: 'James-Lange measures chronic moods; Schachter-Singer measures genetics',
        isCorrect: false,
        rationale: 'Both models analyze acute emotional episodes rather than baseline genetics.'
      }
    ]
  },
  {
    id: 'prof-3-3-1-4',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Foundational',
    stem: 'Which pair names elements belonging inside the 4 Components of Emotion rather than the 6 Functions of Emotions?',
    conceptAnchor: '4 Components vs. 6 Functions',
    options: [
      {
        id: 'a',
        text: 'Relationship-Building and long-term environmental Adaptation',
        isCorrect: false,
        rationale: 'Relationship-Building and Adaptation are two of the 6 adaptive Functions.'
      },
      {
        id: 'b',
        text: 'Survival alarms and gut risk-guided Decision-Making',
        isCorrect: false,
        rationale: 'Survival and Decision-Making name Functions of emotion.'
      },
      {
        id: 'c',
        text: 'Communication signals and Motivation for goal action',
        isCorrect: false,
        rationale: 'Communication and Motivation belong to the 6 Functions list.'
      },
      {
        id: 'd',
        text: 'Physiological Arousal and observable Behavioral Expression',
        isCorrect: true,
        rationale: 'Correct. Physiological Arousal, Cognitive Appraisal, Behavioral Expression, and Subjective Experience are the 4 Components.'
      }
    ]
  },

  // MODULE 3.3.2 (4 QUESTIONS)
  {
    id: 'prof-3-3-2-1',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Exam Trap',
    stem: 'Which contrast captures the timing and physiological cost of Cognitive Reappraisal versus Expressive Suppression?',
    conceptAnchor: 'Reappraisal vs. Suppression',
    options: [
      {
        id: 'a',
        text: 'Reappraisal hides tears late; Suppression alters meaning early',
        isCorrect: false,
        rationale: 'Backwards: Reappraisal adjusts meaning early; Suppression conceals visible expression late.'
      },
      {
        id: 'b',
        text: 'Reappraisal intensifies panic; Suppression erases heart rate surges',
        isCorrect: false,
        rationale: 'Suppression masks face cues while leaving internal sympathetic stress active.'
      },
      {
        id: 'c',
        text: 'Both tactics ignore trigger appraisal and rely strictly on distraction',
        isCorrect: false,
        rationale: 'Reappraisal directly engages cognitive re-evaluation of the trigger.'
      },
      {
        id: 'd',
        text: 'Reappraisal reframes early before peaking; Suppression masks late',
        isCorrect: true,
        rationale: 'Correct. Early Reappraisal lowers distress cleanly; Suppression is reserved only for narrow high-stakes composure.'
      }
    ]
  },
  {
    id: 'prof-3-3-2-2',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Applied',
    stem: 'Which pair matches one healthy Covert/Cognitive strategy with one healthy Overt/Behavioral strategy from Module 3.3.2?',
    conceptAnchor: 'Adaptive Covert & Overt Tactics',
    options: [
      {
        id: 'a',
        text: 'Covert Rumination paired with Overt Substance Abuse',
        isCorrect: false,
        rationale: 'Although categories match, both Rumination and Substance Abuse worsen distress.'
      },
      {
        id: 'b',
        text: 'Covert Acceptance paired with Overt regular Exercise',
        isCorrect: true,
        rationale: 'Correct. Acceptance regulates inside thought constructively, and Exercise burns stress constructively through action.'
      },
      {
        id: 'c',
        text: 'Covert Exercise paired with Overt Distraction thoughts',
        isCorrect: false,
        rationale: 'Physical Exercise is Overt/Behavioral while mental Distraction is Covert/Cognitive.'
      },
      {
        id: 'd',
        text: 'Covert Behavioral Avoidance paired with Overt Experiential Denial',
        isCorrect: false,
        rationale: 'Both reflect maladaptive avoidance and sit in swapped columns.'
      }
    ]
  },
  {
    id: 'prof-3-3-2-3',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Foundational',
    stem: 'Inside Module 3.3.2’s 20-item AGPD Work Tendency Inventory, how do Action (A) and Detailed (D) styles differ?',
    conceptAnchor: 'AGPD Action vs. Detailed',
    options: [
      {
        id: 'a',
        text: 'Action checks team feelings; Detailed sets final exam deadlines',
        isCorrect: false,
        rationale: 'Team feelings reflect People-Person (P) and deadlines reflect Goal-Directed (G).'
      },
      {
        id: 'b',
        text: 'Action delays all drafts; Detailed ignores formal guidelines',
        isCorrect: false,
        rationale: 'Action jumps straight into execution, while Detailed checks guidelines carefully.'
      },
      {
        id: 'c',
        text: 'Action dives right in; Detailed verifies rules and facts first',
        isCorrect: true,
        rationale: 'Correct. Action prefers immediate trial, Goal-Directed sets big targets, People checks rapport, Detailed inspects specifics.'
      },
      {
        id: 'd',
        text: 'Action avoids group labor; Detailed skips planning steps altogether',
        isCorrect: false,
        rationale: 'Detailed members rely most heavily on organized specifications before starting.'
      }
    ]
  },
  {
    id: 'prof-3-3-2-4',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Foundational',
    stem: 'Alongside Self-Control, Trustworthiness, Adaptability, and Empathy, which pair completes the 6 Qualities of Emotional Maturity?',
    conceptAnchor: '6 Qualities of Emotional Maturity',
    options: [
      {
        id: 'a',
        text: 'Conscientiousness and Innovation',
        isCorrect: true,
        rationale: 'Correct. Module 3.3.2 specifies Self-Control, Trustworthiness, Conscientiousness, Adaptability, Innovation, and Empathy.'
      },
      {
        id: 'b',
        text: 'Rumination and Display Suppression',
        isCorrect: false,
        rationale: 'Rumination and chronic suppression undermine emotional flexibility.'
      },
      {
        id: 'c',
        text: 'Fixed Mindset and Task Avoidance',
        isCorrect: false,
        rationale: 'Both reflect defensive insecurity rather than emotional maturity.'
      },
      {
        id: 'd',
        text: 'Anonymity and Passive Conformity',
        isCorrect: false,
        rationale: 'Those belong to digital distance and civic passivity.'
      }
    ]
  },

  // MODULE 3.3.3 (4 QUESTIONS)
  {
    id: 'prof-3-3-3-1',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Exam Trap',
    stem: 'Why does Hans Selye’s Phase 2 (Resistance) prove uniquely dangerous for students juggling intense exam deadlines?',
    conceptAnchor: 'Why Phase 2 Resistance Deceives',
    options: [
      {
        id: 'a',
        text: 'Because sympathetic stress halts completely once deadlines pass week one',
        isCorrect: false,
        rationale: 'Sympathetic stress remains elevated overtime during Resistance.'
      },
      {
        id: 'b',
        text: 'Because adrenalized output looks stable while reserves quietly drain',
        isCorrect: true,
        rationale: 'Correct. Outward performance appears functional even as headaches, sleep loss, and aches push toward Exhaustion.'
      },
      {
        id: 'c',
        text: 'Because Phase 2 boosts long-term immune defense without sleep recovery',
        isCorrect: false,
        rationale: 'Skipping rest steadily erodes immune stability until Phase 3 collapse.'
      },
      {
        id: 'd',
        text: 'Because all eight somatic warning signs stay invisible until graduation',
        isCorrect: false,
        rationale: 'Headaches, forgetfulness, and muscle tension already signal warning load during Phase 2.'
      }
    ]
  },
  {
    id: 'prof-3-3-3-2',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Foundational',
    stem: 'Which comparison defines Eustress versus Distress accurately within Module 3.3.3’s stress framework?',
    conceptAnchor: 'Eustress vs. Distress',
    options: [
      {
        id: 'a',
        text: 'Eustress triggers zero heartbeat changes; Distress spikes adrenaline',
        isCorrect: false,
        rationale: 'Both positive and negative stressors provoke sympathetic physiological arousal.'
      },
      {
        id: 'b',
        text: 'Eustress skips Alarm Reaction; Distress enters Exhaustion immediately',
        isCorrect: false,
        rationale: 'Both challenge adjustment systems starting with immediate mobilization.'
      },
      {
        id: 'c',
        text: 'Eustress stems from Daily Hassles; Distress strictly from Catastrophes',
        isCorrect: false,
        rationale: 'Ongoing Daily Hassles primarily generate cumulative Distress when unmanaged.'
      },
      {
        id: 'd',
        text: 'Both mobilize arousal; Eustress stems from positive growth challenges',
        isCorrect: true,
        rationale: 'Correct. Winning honors or starting growth challenges induces Eustress, whereas threatening overload drives Distress.'
      }
    ]
  },
  {
    id: 'prof-3-3-3-3',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Exam Trap',
    stem: 'Which combination matches "O" in S.T.O.P., the longest phase of 4-7-8 breathing, and the 3 Cognitive Reframing checks?',
    conceptAnchor: 'Integrated Stress Toolkit Mechanics',
    options: [
      {
        id: 'a',
        text: 'Observe kindly, eight-second exhale, Accuracy/Evidence/Facts',
        isCorrect: true,
        rationale: 'Correct. S.T.O.P. Observes kindly, 4-7-8 extends the exhale to 8 seconds, and Reframing tests Accuracy, Evidence, and Facts.'
      },
      {
        id: 'b',
        text: 'Overcome panic, eight-second hold, Clarity/Challenge/Feedback',
        isCorrect: false,
        rationale: 'O stands for Observe (not Overcome), exhale is 8 seconds, and Clarity/Challenge belong to Locke & Latham.'
      },
      {
        id: 'c',
        text: 'Oppose worry, eight-second inhale, Suppression/Denial/Distraction',
        isCorrect: false,
        rationale: 'Inhale is 4 seconds, and Reframing checks empirical Facts rather than denial.'
      },
      {
        id: 'd',
        text: 'Observe kindly, seven-second exhale, Alarm/Resistance/Exhaustion',
        isCorrect: false,
        rationale: '7 seconds is the Hold count (8 seconds is Exhale), and GAS phases are biological stress stages.'
      }
    ]
  },
  {
    id: 'prof-3-3-3-4',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Applied',
    stem: 'What sequence rule breaks the self-reinforcing Inactivity Cycle (Low Mood <-> Withdrawal & Inactivity) in Module 3.3.3?',
    conceptAnchor: 'Breaking the Inactivity Cycle',
    options: [
      {
        id: 'a',
        text: 'Wait patiently in bed until bright enthusiasm returns naturally',
        isCorrect: false,
        rationale: 'Waiting for mood first keeps Withdrawal and Low Mood trapped in a loop.'
      },
      {
        id: 'b',
        text: 'Cut off peer companionship until every academic task concludes',
        isCorrect: false,
        rationale: 'Isolating from Form 4 non-problem companionship deepens exhaustion.'
      },
      {
        id: 'c',
        text: 'Initiate small physical movement first so activity lifts mood upward',
        isCorrect: true,
        rationale: 'Correct. Behavioral activation reverses the cycle by acting gently first rather than waiting on mood.'
      },
      {
        id: 'd',
        text: 'Mask fatigue completely through chronic nighttime espresso use',
        isCorrect: false,
        rationale: 'Sleep deprivation accelerates collapse from Resistance into Exhaustion.'
      }
    ]
  }
];
