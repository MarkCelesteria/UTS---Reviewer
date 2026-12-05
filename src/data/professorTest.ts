import { ProfessorIdentificationItem } from '../types/course';

export const PROFESSOR_TEST_META = {
  title: 'Self-assessment for Final Exam',
  subtitle: "Professor's Google Form · Identification Review",
  instructions:
    'Use this self-assessment to review for the final exam. It is ungraded, so focus on finding out what you know and what you still need to study. Answer the following in CAPITAL LETTERS.',
  sourceUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSdKIlaTrq--bDHW12eJMKDIdPezguFNKSdS2oLUbUPTlpxIOQ/viewform',
  totalItems: 20
};

export const PROFESSOR_TEST_ITEMS: ProfessorIdentificationItem[] = [
  {
    id: 'prof-01',
    number: 1,
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    prompt:
      'Section 1, Article IV of the ____ Constitution provides the criteria for citizenship in the Philippines.',
    canonicalAnswer: '1987',
    acceptedAnswers: ['1987', '1987 PHILIPPINE', '1987 PHILIPPINE CONSTITUTION'],
    explanation:
      'Article IV, Section 1 of the 1987 Philippine Constitution enumerates who are citizens of the Philippines (by birth at adoption, by blood/Filipino father or mother, those born before Jan 17, 1973 who elect citizenship at majority, and those naturalized by law).',
    sourceSlideNote: 'Module 2.4 · Political Self (Citizenship Criteria)'
  },
  {
    id: 'prof-02',
    number: 2,
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    prompt:
      'It pertains to the judicial act of adopting a foreigner and clothing him with the privileges of a native-born citizen.',
    canonicalAnswer: 'NATURALIZATION',
    acceptedAnswers: ['NATURALIZATION'],
    explanation:
      'Naturalization is the legal/judicial process by which a non-citizen acquires citizenship and receives the rights and privileges of a native-born citizen after meeting statutory requirements.',
    sourceSlideNote: 'Module 2.4 · Political Self (Acquiring Citizenship)'
  },
  {
    id: 'prof-03',
    number: 3,
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    prompt:
      'At the start of the semester, Berta was eager to participate in group activities, but her classmates now report that she is frequently absent and fails to contribute to group tasks. What Filipino trait does Berta exhibit?',
    canonicalAnswer: 'NINGAS COGON',
    acceptedAnswers: ['NINGAS COGON', 'NINGAS-COGON', 'NINGAS KUGON', 'NINGAS-KUGON'],
    explanation:
      'Ningas Cogon refers to starting a task with intense enthusiasm (like cogon grass catching fire quickly) and then losing interest and abandoning effort shortly after.',
    sourceSlideNote: 'Module 2.4 · Filipino Values & Traits'
  },
  {
    id: 'prof-04',
    number: 4,
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    prompt: 'He wrote about the extended self in the digital world.',
    canonicalAnswer: 'RUSSELL W. BELK',
    acceptedAnswers: ['RUSSELL W. BELK', 'RUSSELL BELK', 'BELK', 'R. BELK', 'R. W. BELK'],
    explanation:
      'Consumer psychologist Russell W. Belk updated his classic "extended self" theory (1988) in 2013 ("Extended Self in a Digital World") to explain how digital possessions, profiles, avatars, and shared online archives become part of who we feel we are.',
    sourceSlideNote: 'Module 2.5 · Digital Self (Extended Self in a Digital World)'
  },
  {
    id: 'prof-05',
    number: 5,
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    prompt:
      'It is the process of creating a carefully chosen digital representation or expression of the real-world self.',
    canonicalAnswer: 'SELECTIVE SELF-PRESENTATION',
    acceptedAnswers: [
      'SELECTIVE SELF-PRESENTATION',
      'SELECTIVE SELF PRESENTATION',
      'SELF-PRESENTATION',
      'IMPRESSION MANAGEMENT'
    ],
    explanation:
      'Selective self-presentation (Goffman / Walther) describes curating photos, bios, posts, and tones online to highlight preferred facets of identity while concealing others.',
    sourceSlideNote: 'Module 2.5 · Digital Self (Impression Management)'
  },
  {
    id: 'prof-06',
    number: 6,
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    prompt:
      '______ online has resulted in a disinhibition which can have positive and negative impacts',
    canonicalAnswer: 'ANONYMITY',
    acceptedAnswers: ['ANONYMITY', 'ONLINE ANONYMITY'],
    explanation:
      'Perceived anonymity online lowers social inhibitions (Suler’s online disinhibition effect), leading to both benign disinhibition (openness, empathy, support) and toxic disinhibition (cyberbullying, hostility).',
    sourceSlideNote: 'Module 2.5 · Slide 11 (Online Disinhibition & Anonymity)'
  },
  {
    id: 'prof-07',
    number: 7,
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    prompt:
      'It is defined as the complex array of mental processes involved in remembering, perceiving, and thinking, and how these processes are employed.',
    canonicalAnswer: 'COGNITION',
    acceptedAnswers: ['COGNITION'],
    explanation:
      'Ashcraft and Radvansky (2010) define cognition as the complex array of mental processes involved in remembering, perceiving, thinking, and how those processes are applied—distinct from metacognition ("thinking about thinking").',
    sourceSlideNote: 'Module 3.1 · Learning to Be a Better Student (Cognition)'
  },
  {
    id: 'prof-08',
    number: 8,
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    prompt: "It is the ability of the brain to change throughout one's life.",
    canonicalAnswer: 'NEUROPLASTICITY',
    acceptedAnswers: ['NEUROPLASTICITY', 'BRAIN PLASTICITY'],
    explanation:
      'Neuroplasticity is the brain’s lifelong capacity to reorganize, strengthen, or prune synaptic connections in response to practice, study, experience, or recovery.',
    sourceSlideNote: 'Module 3.1 · Brain & Behavior Changes'
  },
  {
    id: 'prof-09',
    number: 9,
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    prompt: 'Who introduced the triarchic theory of intelligence?',
    canonicalAnswer: 'ROBERT STERNBERG',
    acceptedAnswers: [
      'ROBERT STERNBERG',
      'ROBERT J. STERNBERG',
      'STERNBERG',
      'DR. ROBERT STERNBERG'
    ],
    explanation:
      'Robert Sternberg proposed the Triarchic Theory of Intelligence, dividing successful intelligence into three interacting components: Analytical (componential), Creative (experiential), and Practical (contextual).',
    sourceSlideNote: 'Module 3.1 · Theories of Intelligence'
  },
  {
    id: 'prof-10',
    number: 10,
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    prompt:
      "According to the theory of multiple intelligence, it is the ability to be sensitive of other people's thoughts and emotions",
    canonicalAnswer: 'INTERPERSONAL INTELLIGENCE',
    acceptedAnswers: ['INTERPERSONAL INTELLIGENCE', 'INTERPERSONAL'],
    explanation:
      'In Howard Gardner’s Multiple Intelligences, Interpersonal Intelligence is the capacity to read, empathize with, and respond effectively to other people’s moods, motivations, and thoughts (contrasted with Intrapersonal, which is understanding oneself).',
    sourceSlideNote: 'Module 3.1 · Gardner Multiple Intelligences'
  },
  {
    id: 'prof-11',
    number: 11,
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    prompt: 'It is a need or desire that energizes and directs behavior.',
    canonicalAnswer: 'MOTIVATION',
    acceptedAnswers: ['MOTIVATION'],
    explanation:
      'Motivation is the internal or external need or desire that initiates, energizes, sustains, and directs goal-oriented human behavior.',
    sourceSlideNote: 'Module 3.2 · Setting Goals for Success (Motivation)'
  },
  {
    id: 'prof-12',
    number: 12,
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    prompt: "In Maslow's hierarchy of needs, this is the most basic human need.",
    canonicalAnswer: 'PHYSIOLOGICAL',
    acceptedAnswers: ['PHYSIOLOGICAL', 'PHYSIOLOGICAL NEEDS', 'PHYSIOLOGICAL NEED'],
    explanation:
      'At the base of Maslow’s hierarchy sit Physiological needs (air, water, food, sleep, shelter, homeostasis), which must be minimally met before higher safety, belonging, esteem, and self-actualization needs govern behavior.',
    sourceSlideNote: "Module 3.2 · Maslow's Hierarchy of Needs"
  },
  {
    id: 'prof-13',
    number: 13,
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    prompt: 'Bandura indicated that there are different ways in building self-efficacy. Name only one',
    canonicalAnswer: 'MASTERY EXPERIENCES',
    acceptedAnswers: [
      'MASTERY EXPERIENCES',
      'MASTERY EXPERIENCE',
      'PERFORMANCE ACCOMPLISHMENTS',
      'SOCIAL MODELING',
      'VICARIOUS EXPERIENCES',
      'VICARIOUS EXPERIENCE',
      'SOCIAL PERSUASION',
      'VERBAL PERSUASION',
      'STATES OF PHYSIOLOGY',
      'PHYSIOLOGICAL STATES',
      'PHYSIOLOGICAL AND EMOTIONAL STATES',
      'EMOTIONAL AROUSAL'
    ],
    explanation:
      'Albert Bandura identified four core sources that build self-efficacy: (1) Mastery Experiences (personal success after effort), (2) Social Modeling / Vicarious Experiences (seeing peers succeed), (3) Social Persuasion (credible encouragement), and (4) States of Physiology / Emotional Arousal (how bodily tension is interpreted).',
    sourceSlideNote: 'Module 3.2 · Bandura Self-Efficacy Sources',
    multipleValidNote:
      'Any of Bandura’s 4 sources counts: MASTERY EXPERIENCES, SOCIAL MODELING, SOCIAL PERSUASION, or STATES OF PHYSIOLOGY.'
  },
  {
    id: 'prof-14',
    number: 14,
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    prompt: 'What does A in S.M.A.R.T. goals stand for?',
    canonicalAnswer: 'ATTAINABLE',
    acceptedAnswers: ['ATTAINABLE', 'ACHIEVABLE'],
    explanation:
      'Module 3.2 defines S.M.A.R.T. as Specific, Measurable, Attainable (or Achievable), Relevant, and Time-bound—ensuring a goal stretches your ability without being impossible given your current resources.',
    sourceSlideNote: 'Module 3.2 · S.M.A.R.T. Goal Framework',
    multipleValidNote:
      'Your module slides teach ATTAINABLE (ACHIEVABLE is also commonly accepted in S.M.A.R.T. models).'
  },
  {
    id: 'prof-15',
    number: 15,
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    prompt:
      'It is the capacity for recognizing our own feelings and those of others, for motivating ourselves, and for managing emotions effectively in ourselves and others.',
    canonicalAnswer: 'EMOTIONAL INTELLIGENCE',
    acceptedAnswers: ['EMOTIONAL INTELLIGENCE', 'EQ', 'EI'],
    explanation:
      'Daniel Goleman (1998) defines Emotional Intelligence (EI/EQ) as the ability to recognize your own feelings and others’ feelings, motivate yourself, and manage emotions well within yourself and your relationships.',
    sourceSlideNote: 'Module 3.3.2 · Emotional Intelligence (Goleman, 1998)'
  },
  {
    id: 'prof-16',
    number: 16,
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    prompt:
      "It involves denial and masking of facial expressions to hide one's current emotional state in certain situations where expressing feelings will not always have positive outcomes, suppression may be practical.",
    canonicalAnswer: 'SUPPRESSION',
    acceptedAnswers: [
      'SUPPRESSION',
      'EMOTIONAL SUPPRESSION',
      'EXPRESSIVE SUPPRESSION'
    ],
    explanation:
      'In emotion regulation (Gross / Module 3.3.2 Slide 9), Suppression is a response-focused strategy that masks outward facial expressions or behavior to hide an active emotion when displaying it openly would cause harm.',
    sourceSlideNote: 'Module 3.3.2 · Slide 9 (Emotion Regulation Strategies)'
  },
  {
    id: 'prof-17',
    number: 17,
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    prompt: 'It is how emotions shown through actions, facial expression voice, and body language.',
    canonicalAnswer: 'BEHAVIORAL EXPRESSION',
    acceptedAnswers: [
      'BEHAVIORAL EXPRESSION',
      'BEHAVIOURAL EXPRESSION',
      'BEHAVIORAL',
      'EXPRESSIVE BEHAVIOR'
    ],
    explanation:
      'Module 3.3.1 divides emotions into three components: Subjective Experience (what you feel inside), Physiological Response (autonomic arousal), and Behavioral Expression (how emotions show outwardly via actions, facial expressions, voice, and posture).',
    sourceSlideNote: 'Module 3.3.1 · Slide 8 (Three Components of Emotion)'
  },
  {
    id: 'prof-18',
    number: 18,
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    prompt: 'Name one function of emotions.',
    canonicalAnswer: 'SURVIVAL',
    acceptedAnswers: [
      'SURVIVAL',
      'DECISION-MAKING',
      'DECISION MAKING',
      'COMMUNICATION',
      'RELATIONSHIP-BUILDING',
      'RELATIONSHIP BUILDING',
      'MOTIVATION AND ACTION',
      'MOTIVATION',
      'ACTION',
      'ADAPTATION',
      'ADAPTION'
    ],
    explanation:
      'Module 3.3.1 lists six core functions of emotions: Survival (threat detection), Decision-making (rapid value cues), Communication (signaling internal states), Relationship-building (empathy & bonding), Motivation and Action (energizing response), and Adaptation (adjusting to change).',
    sourceSlideNote: 'Module 3.3.1 · Slide 13 (6 Functions of Emotions)',
    multipleValidNote:
      'Any of the 6 functions from Slide 13 counts: SURVIVAL, DECISION-MAKING, COMMUNICATION, RELATIONSHIP-BUILDING, MOTIVATION AND ACTION, or ADAPTATION.'
  },
  {
    id: 'prof-19',
    number: 19,
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    prompt: 'A state worry or mental tension caused by a difficult situation.',
    canonicalAnswer: 'STRESS',
    acceptedAnswers: ['STRESS'],
    explanation:
      'The World Health Organization (WHO) defines stress as a state of worry or mental tension caused by a difficult situation—a natural human response that prompts us to address challenges and threats.',
    sourceSlideNote: 'Module 3.3.3 · Stress Management (WHO Definition)'
  },
  {
    id: 'prof-20',
    number: 20,
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    prompt: 'It occurs when people experience positive events that require them to adjust.',
    canonicalAnswer: 'EUSTRESS',
    acceptedAnswers: ['EUSTRESS'],
    explanation:
      'Coined by Hans Selye, Eustress is positive, motivating stress triggered by exciting or growth-oriented life events (such as graduation, starting a new job, or getting married) that still demand adaptation.',
    sourceSlideNote: 'Module 3.3.3 · Types of Stress (Eustress vs. Distress)'
  }
];
