import { EssayPrompt, McqQuestion, ScenarioDrill } from '../types/course';

export const MCQ_BANK: McqQuestion[] = [
  // Module 2.4
  {
    id: 'mcq-2-4-1',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Exam Trap',
    stem: 'Elena was born in Milan, Italy in 2001 to a Filipino mother and an Italian father. She has never visited Manila. Under Article IV, Section 1 of the 1987 Philippine Constitution, what is her citizenship status?',
    conceptAnchor: 'Art. IV, Sec. 1(2) & Jus Sanguinis',
    options: [
      {
        id: 'a',
        text: 'Filipino citizen automatically at birth under Section 1(2)',
        isCorrect: true,
        rationale: 'Correct. Under Art. IV, Sec. 1(2), anyone whose father OR mother is a Filipino citizen is a citizen at birth regardless of birthplace.'
      },
      {
        id: 'b',
        text: 'Must elect Philippine citizenship at majority under Section 1(3)',
        isCorrect: false,
        rationale: 'Distractor trap: Section 1(3) applies ONLY to those born BEFORE January 17, 1973 of Filipino mothers. Elena was born in 2001.'
      },
      {
        id: 'c',
        text: 'Exclusively Italian citizen because Philippine law uses Jus Soli',
        isCorrect: false,
        rationale: 'Distractor trap: The Philippines follows Jus Sanguinis (blood descent), not Jus Soli (soil/birthplace).'
      },
      {
        id: 'd',
        text: 'Requires judicial naturalization as a foreigner under Section 1(4)',
        isCorrect: false,
        rationale: 'Distractor trap: Naturalization is only for foreign nationals lacking Filipino parent citizenship at birth.'
      }
    ]
  },
  {
    id: 'mcq-2-4-2',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Foundational',
    stem: 'Which legal description best captures Naturalization as cited in Module 2.4 (2 Am. Jur. 651 / de Leon, 2011)?',
    conceptAnchor: 'Judicial Naturalization Definition',
    options: [
      {
        id: 'a',
        text: 'Administrative tax residency granted automatically after five continuous years',
        isCorrect: false,
        rationale: 'Tax residency never confers native-born citizen privileges automatically.'
      },
      {
        id: 'b',
        text: 'Judicial adoption conferring native-born privileges while renouncing prior nationality',
        isCorrect: true,
        rationale: 'Correct. Matches 2 Am. Jur. 651: judicial adoption clothing a foreigner with native-born privileges and implying renunciation of former nationality.'
      },
      {
        id: 'c',
        text: 'Constitutional birthright conferred strictly through maternal lineage before 1973',
        isCorrect: false,
        rationale: 'That describes the historical election clause in Sec. 1(3), not naturalization.'
      },
      {
        id: 'd',
        text: 'Temporary civic status granted exclusively to international exchange scholars',
        isCorrect: false,
        rationale: 'Diplomatic or student visa status is unrelated to permanent body-politic citizenship.'
      }
    ]
  },
  {
    id: 'mcq-2-4-3',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Applied',
    stem: 'Why does a healthy democracy decentralize authority to local units while pairing majority rule with individual rights?',
    conceptAnchor: 'Democracy Structure & Prime Function',
    options: [
      {
        id: 'a',
        text: 'To keep government responsive while protecting basic human rights',
        isCorrect: true,
        rationale: 'Correct. Decentralization preserves citizen responsiveness, and protecting basic human rights is democracy’s prime function.'
      },
      {
        id: 'b',
        text: 'To replace citizen tax obligations with voluntary community donations',
        isCorrect: false,
        rationale: 'Democracy explicitly relies on citizens paying taxes, obeying laws, and engaging in respectful political discourse.'
      },
      {
        id: 'c',
        text: 'To encourage passive acceptance of policies without public questioning',
        isCorrect: false,
        rationale: 'Democracy requires an active participatory attitude rather than passive acceptance of the status quo.'
      },
      {
        id: 'd',
        text: 'To anchor regional governance directly inside extended family loyalty',
        isCorrect: false,
        rationale: 'Extreme family centeredness undermines objective, merit-based civic governance.'
      }
    ]
  },
  {
    id: 'mcq-2-4-4',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Applied',
    stem: 'During an academic org festival, members launch chats excitedly on Monday, abandon cleanup duties by Wednesday, and silently begrudge the winning poster team. Which pair of weaknesses is displayed?',
    conceptAnchor: 'Filipino Cultural Weaknesses',
    options: [
      {
        id: 'a',
        text: 'Bayanihan and Amor Propio',
        isCorrect: false,
        rationale: 'Bayanihan (communal mutual aid) is constructive cooperation, the opposite of abandoning cleanup.'
      },
      {
        id: 'b',
        text: 'Ningas Cogon and Kanya-Kanya',
        isCorrect: true,
        rationale: 'Correct. Hot Monday hype that dies by Wednesday is ningas cogon; begrudging peers’ success is kanya-kanya (crab mentality).'
      },
      {
        id: 'c',
        text: 'Flexibility and Utang na Loob',
        isCorrect: false,
        rationale: 'Flexibility/adaptability is one of the 7 Filipino strengths.'
      },
      {
        id: 'd',
        text: 'Hospitality and Faith',
        isCorrect: false,
        rationale: 'Both hospitality and faith/religiosity are classified as strengths rather than civic weaknesses.'
      }
    ]
  },

  // Module 2.5
  {
    id: 'mcq-2-5-1',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Exam Trap',
    stem: 'How has the effort required for the Private Self versus the Public Self "on the wall" shifted from the past to the present?',
    conceptAnchor: 'Private vs. Public Self Inversion',
    options: [
      {
        id: 'a',
        text: 'Past: Public was default; Present: Private is default',
        isCorrect: false,
        rationale: 'Backwards! Without digital feeds, staying private took zero effort in the past.'
      },
      {
        id: 'b',
        text: 'Past: Private was default; Present: Public is default',
        isCorrect: true,
        rationale: 'Correct. Historically privacy required no effort and publicity took work; today sharing on the wall is default and privacy takes effort.'
      },
      {
        id: 'c',
        text: 'Past: Both were effortful; Present: Both require privacy locks',
        isCorrect: false,
        rationale: 'One side has always been the low-friction default, shifting from Private (past) to Public (present).'
      },
      {
        id: 'd',
        text: 'Past: Both were automatic; Present: Private is strictly offline',
        isCorrect: false,
        rationale: 'Online spaces still allow private identity, though maintaining it requires active boundary setting.'
      }
    ]
  },
  {
    id: 'mcq-2-5-2',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Foundational',
    stem: 'According to Russell W. Belk and Bartle (2004), why does losing a customized avatar or digital archive provoke genuine personal distress?',
    conceptAnchor: 'Belk’s Extended Self & Avatar Embodiment',
    options: [
      {
        id: 'a',
        text: 'Platforms levy strict monetary penalties whenever digital avatars reset',
        isCorrect: false,
        rationale: 'Financial cost is secondary; Belk emphasizes psychological identity incorporation.'
      },
      {
        id: 'b',
        text: 'Users embody avatars and absorb digital possessions into personal identity',
        isCorrect: true,
        rationale: 'Correct. Belk shows digital possessions act as impression tools and memory markers, while Bartle notes psycho-physiological identification with avatars.'
      },
      {
        id: 'c',
        text: 'Virtual profiles overwrite Long-Term Memory during hippocampal sleep cycles',
        isCorrect: false,
        rationale: 'Hippocampal sleep firing belongs to Module 3.1 neurobiology, not Belk’s Extended Self.'
      },
      {
        id: 'd',
        text: 'Online disinhibition blocks users from forming non-digital friendships offline',
        isCorrect: false,
        rationale: 'That describes extreme displacement, not why digital artifacts carry personal meaning.'
      }
    ]
  },
  {
    id: 'mcq-2-5-3',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Applied',
    stem: 'Which scenario illustrates POSITIVE online disinhibition rather than toxic disinhibition or pathological internet use?',
    conceptAnchor: 'Two-Sided Online Disinhibition',
    options: [
      {
        id: 'a',
        text: 'Posting harsh anonymous insults beneath a classmate’s graduation portrait',
        isCorrect: false,
        rationale: 'Toxic hostility behind anonymity is negative disinhibition.'
      },
      {
        id: 'b',
        text: 'Skipping intramural sports while lying about nightly gaming duration',
        isCorrect: false,
        rationale: 'These are explicit warning signs of Pathologic Internet Use.'
      },
      {
        id: 'c',
        text: 'A shy student asking honest mental-health questions in moderated forums',
        isCorrect: true,
        rationale: 'Correct. Reduced screen embarrassment can produce benign, constructive openness and supportive connection.'
      },
      {
        id: 'd',
        text: 'Maintaining four conflicting personas until offline self-worth collapses',
        isCorrect: false,
        rationale: 'Fracturing personas and blurring real vs. virtual boundaries harms cognition and behavior.'
      }
    ]
  },
  {
    id: 'mcq-2-5-4',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Applied',
    stem: 'Which cluster of behaviors belongs explicitly among the 13 Warning Signs of Pathologic Internet Use in Module 2.5?',
    conceptAnchor: '13 Warning Signs Screening',
    options: [
      {
        id: 'a',
        text: 'Reading three peer-reviewed PDFs online for a research paper',
        isCorrect: false,
        rationale: 'Purposeful academic reading without distress or impairment is not pathological.'
      },
      {
        id: 'b',
        text: 'Video-calling relatives overseas every Sunday after church',
        isCorrect: false,
        rationale: 'Healthy long-distance socialization is a constructive digital benefit.'
      },
      {
        id: 'c',
        text: 'Offline moodiness, distorted time sense, and lying about duration',
        isCorrect: true,
        rationale: 'Correct. All three—moodiness offline, altered time perception, and lying about online hours—are explicit warning signs.'
      },
      {
        id: 'd',
        text: 'Restricting photo albums to Private so close friends only view',
        isCorrect: false,
        rationale: 'Consciously protecting your Private Self reflects healthy digital agency.'
      }
    ]
  },

  // Module 3.1
  {
    id: 'mcq-3-1-1',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Exam Trap',
    stem: 'In the Atkinson-Shiffrin memory model, how long does information remain active inside Short-Term / Working Memory without ongoing rehearsal?',
    conceptAnchor: 'Working Memory Duration Window',
    options: [
      {
        id: 'a',
        text: 'Under 500 milliseconds (matching raw Sensory Memory)',
        isCorrect: false,
        rationale: 'Sub-second durations apply to fleeting Sensory Memory buffers, not Working Memory.'
      },
      {
        id: 'b',
        text: 'About 10–15 seconds (and up to 1 minute)',
        isCorrect: true,
        rationale: 'Correct. Working memory is a temporary, readily available workspace holding ~10–15 seconds up to 1 minute unless rehearsed or encoded.'
      },
      {
        id: 'c',
        text: 'Between 4 and 6 hours until deep sleep',
        isCorrect: false,
        rationale: 'Unencoded working-memory items vanish in under a minute, long before bedtime.'
      },
      {
        id: 'd',
        text: 'Indefinitely once highlighted across slides with color',
        isCorrect: false,
        rationale: 'Passive highlighting does not create durable Long-Term Memory encoding.'
      }
    ]
  },
  {
    id: 'mcq-3-1-2',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Exam Trap',
    stem: 'What brain-network activity shift occurs AFTER sustained training and skill acquisition according to Module 3.1?',
    conceptAnchor: 'Post-Training Neural Network Shift',
    options: [
      {
        id: 'a',
        text: 'Frontoparietal Control Network increases while Default Network drops',
        isCorrect: false,
        rationale: 'Backwards! Once mastered, heavy executive control demand drops.'
      },
      {
        id: 'b',
        text: 'Frontoparietal Control and Dorsal Attention decrease; Default Network increases',
        isCorrect: true,
        rationale: 'Correct. Automated skill requires less effortful executive policing (FPN ↓, DAN ↓), freeing Default Network activity (↑).'
      },
      {
        id: 'c',
        text: 'Dorsal Attention increases while Myelin Sheath gradually thins',
        isCorrect: false,
        rationale: 'Continuous practice thickens the myelin sheath and reduces Dorsal Attention strain.'
      },
      {
        id: 'd',
        text: 'Hippocampal reverse firing erases older Default Network circuits',
        isCorrect: false,
        rationale: 'During sleep, the hippocampus fires in reverse to recharge and consolidate STM -> LTM.'
      }
    ]
  },
  {
    id: 'mcq-3-1-3',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Foundational',
    stem: 'Which four neurotransmitters carry electrochemical impulses across the synapse during learning?',
    conceptAnchor: 'Synaptic Neurotransmitters',
    options: [
      {
        id: 'a',
        text: 'Acetylcholine, Glutamate, Dopamine, and Norepinephrine',
        isCorrect: true,
        rationale: 'Correct. These four exact neurotransmitters mediate synaptic signaling in Module 3.1.'
      },
      {
        id: 'b',
        text: 'Insulin, Cortisol, Melatonin, and Hemoglobin',
        isCorrect: false,
        rationale: 'These are metabolic/stress/sleep hormones or blood proteins, not the 4 synaptic learning neurotransmitters listed.'
      },
      {
        id: 'c',
        text: 'Dendrite, Axon, Myelin, and Synapse',
        isCorrect: false,
        rationale: 'Those are physical neuron structures, not chemical neurotransmitters.'
      },
      {
        id: 'd',
        text: 'Componential, Experiential, Contextual, and Naturalistic',
        isCorrect: false,
        rationale: 'Those are intelligence dimensions from Sternberg and Gardner.'
      }
    ]
  },
  {
    id: 'mcq-3-1-4',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Applied',
    stem: 'Bea struggles with rigid textbook drills yet thrives whenever professors assign unpredictable field tasks requiring street-smart adjustment. Which Sternberg component fits best?',
    conceptAnchor: 'Sternberg’s Triarchic Theory',
    options: [
      {
        id: 'a',
        text: 'Componential (Analytical) Intelligence',
        isCorrect: false,
        rationale: 'Componential covers abstract logical, verbal, and math analysis—not street-smart real-world adaptation.'
      },
      {
        id: 'b',
        text: 'Contextual (Practical) Intelligence',
        isCorrect: true,
        rationale: 'Correct. Contextual intelligence governs practical real-world adaptation, shaping environments, and street smarts.'
      },
      {
        id: 'c',
        text: 'Experiential (Creative) Intelligence',
        isCorrect: false,
        rationale: 'Experiential focuses on divergent thinking and novelty invention rather than practical street-smart navigation.'
      },
      {
        id: 'd',
        text: 'Intrapersonal Multiple Intelligence',
        isCorrect: false,
        rationale: 'Intrapersonal belongs to Howard Gardner’s 8 intelligences (self-insight), not Sternberg’s Triarchic trio.'
      }
    ]
  },
  {
    id: 'mcq-3-1-5',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Applied',
    stem: 'What does the "Dense Forest" analogy illustrate alongside thickening myelin in Module 3.1?',
    conceptAnchor: 'Dense Forest & Myelination Analogy',
    options: [
      {
        id: 'a',
        text: 'Repeated practice widens neural trails via myelin, accelerating signals',
        isCorrect: true,
        rationale: 'Correct. Initial attempts cut through thick brush; repetition thickens myelin and turns the trail fast and effortless.'
      },
      {
        id: 'b',
        text: 'Synaptic connections lock permanently by age five without pruning',
        isCorrect: false,
        rationale: 'Neuroplasticity continues across life alongside ongoing synaptic pruning.'
      },
      {
        id: 'c',
        text: 'Metacognition prevents learners from noticing unfamiliar textbook topics',
        isCorrect: false,
        rationale: 'Metacognition monitors comprehension so students actively adapt study tactics.'
      },
      {
        id: 'd',
        text: 'Flow states emerge exclusively when cognitive tasks require zero skill',
        isCorrect: false,
        rationale: 'Flow requires full immersion and enjoyment in a well-matched challenge.'
      }
    ]
  },

  // Module 3.2
  {
    id: 'mcq-3-2-1',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Applied',
    stem: 'Which student experience directly exemplifies Bandura’s "Social Modeling" source of Self-Efficacy?',
    conceptAnchor: 'Bandura’s 4 Sources of Self-Efficacy',
    options: [
      {
        id: 'a',
        text: 'Solving five difficult physics problems independently before a quiz',
        isCorrect: false,
        rationale: 'Direct personal success is a Mastery Experience (the strongest source).'
      },
      {
        id: 'b',
        text: 'Watching a similar peer overcome fails and master clinical rounds',
        isCorrect: true,
        rationale: 'Correct. Observing a relatable peer succeed through effort builds vicarious belief via Social Modeling.'
      },
      {
        id: 'c',
        text: 'Hearing a mentor praise specific progress in your lab technique',
        isCorrect: false,
        rationale: 'Credible verbal coaching/encouragement is Social Persuasion.'
      },
      {
        id: 'd',
        text: 'Reading rapid heartbeat before a speech as energized focus',
        isCorrect: false,
        rationale: 'Interpreting bodily arousal cues constructively represents States of Physiology.'
      }
    ]
  },
  {
    id: 'mcq-3-2-2',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Exam Trap',
    stem: 'On Carol Dweck’s Mindset framework (20-item scale), how does a Growth Mindset learner interpret critical negative feedback on a lab report?',
    conceptAnchor: 'Dweck Growth Mindset Feedback Response',
    options: [
      {
        id: 'a',
        text: 'As permanent evidence that innate scientific talent has peaked',
        isCorrect: false,
        rationale: 'Treating setbacks as proof of permanent inability is Fixed Mindset.'
      },
      {
        id: 'b',
        text: 'As diagnostic guidance showing how effort and strategy must adjust',
        isCorrect: true,
        rationale: 'Correct. Growth Mindset views abilities as malleable and extracts improvement cues from negative feedback.'
      },
      {
        id: 'c',
        text: 'As personal hostility unless paired with high praise upfront',
        isCorrect: false,
        rationale: 'Valuing feedback only for validation characterizes Fixed Mindset.'
      },
      {
        id: 'd',
        text: 'As proof that lower Maslow tiers remain dangerously unfulfilled',
        isCorrect: false,
        rationale: 'Unrelated confusion of Maslow’s hierarchy with mindset feedback.'
      }
    ]
  },
  {
    id: 'mcq-3-2-3',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Foundational',
    stem: 'Which list correctly names all 5 Goal-Setting Principles established by Edwin Locke & Gary Latham?',
    conceptAnchor: 'Locke & Latham’s 5 Principles',
    options: [
      {
        id: 'a',
        text: 'Clarity, Challenge, Commitment, Feedback, and Task Complexity',
        isCorrect: true,
        rationale: 'Correct. Specific challenging goals with commitment, feedback loops, and bounded complexity beat vague "do your best" targets.'
      },
      {
        id: 'b',
        text: 'Survival, Safety, Belonging, Esteem, and Self-Actualization',
        isCorrect: false,
        rationale: 'Those are Abraham Maslow’s 5 Hierarchy of Needs.'
      },
      {
        id: 'c',
        text: 'Action, Goal-Directed, People-Person, Detailed, and Intuition',
        isCorrect: false,
        rationale: 'A-G-P-D comes from Module 3.3.2’s Work Tendency Inventory.'
      },
      {
        id: 'd',
        text: 'Sensory, Working, Rehearsal, Myelination, and Retrieval',
        isCorrect: false,
        rationale: 'Those belong to Module 3.1 memory mechanics.'
      }
    ]
  },
  {
    id: 'mcq-3-2-4',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Applied',
    stem: 'Which goal statement satisfies EVERY criterion of the SMART framework (Specific, Measurable, Attainable, Relevant, Time-bound)?',
    conceptAnchor: 'SMART Goal Engineering',
    options: [
      {
        id: 'a',
        text: 'Become the highest-scoring genius in every psychology seminar eventually',
        isCorrect: false,
        rationale: 'Fails Specific, Measurable, Attainable ("genius"), and Time-bound ("eventually").'
      },
      {
        id: 'b',
        text: 'Memorize 120 dense chapters tonight after my 11 PM shift',
        isCorrect: false,
        rationale: 'Violates Attainable due to impossible workload and zero rest.'
      },
      {
        id: 'c',
        text: 'Finish 20 Module 3.2 practice items Tue/Fri before midterms (≥85%)',
        isCorrect: true,
        rationale: 'Correct. Specific items/module, Measurable score & schedule, Attainable pace, Relevant to midterms, and Time-bound.'
      },
      {
        id: 'd',
        text: 'Study harder whenever I happen to feel inspired this year',
        isCorrect: false,
        rationale: 'Vague "do my best" aim lacking measurable criteria or deadline.'
      }
    ]
  },

  // Module 3.3.1
  {
    id: 'mcq-3-3-1-1',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Foundational',
    stem: 'How do Moods differ fundamentally from Emotions according to Module 3.3.1?',
    conceptAnchor: 'Emotion vs. Feeling vs. Mood',
    options: [
      {
        id: 'a',
        text: 'Moods spike rapidly upon danger; emotions linger mildly across weeks',
        isCorrect: false,
        rationale: 'Inverted—Emotions are intense and short-lived; Moods linger.'
      },
      {
        id: 'b',
        text: 'Moods are sustained, milder states; emotions are intense, brief surges',
        isCorrect: true,
        rationale: 'Correct. Emotions flare briefly upon a trigger; Moods color overall disposition over extended periods.'
      },
      {
        id: 'c',
        text: 'Moods stay purely cognitive; emotions operate without physical cues',
        isCorrect: false,
        rationale: 'Emotions explicitly include physiological arousal, and moods reflect sleep/health.'
      },
      {
        id: 'd',
        text: 'Moods trigger immediate shouting; emotions reflect lifelong personality',
        isCorrect: false,
        rationale: 'Immediate behavioral spikes like shouting characterize acute Emotions, not background Moods.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-2',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Applied',
    stem: 'Onstage with a pounding heart and sweaty palms, you see the cheering crowd and conclude "I am thrilled!" Which theory explains how arousal becomes excitement?',
    conceptAnchor: 'Schachter-Singer Two-Factor Theory',
    options: [
      {
        id: 'a',
        text: 'Cannon-Bard Theory',
        isCorrect: false,
        rationale: 'Cannon-Bard stresses simultaneous autonomic arousal and conscious emotion without a context label.'
      },
      {
        id: 'b',
        text: 'Schachter-Singer Two-Factor Theory',
        isCorrect: true,
        rationale: 'Correct. Emotion equals nonspecific physiological arousal (Factor 1) plus conscious cognitive labeling (Factor 2).'
      },
      {
        id: 'c',
        text: 'James-Lange Theory',
        isCorrect: false,
        rationale: 'James-Lange ties specific distinct bodily patterns directly to fixed emotions without re-labeling.'
      },
      {
        id: 'd',
        text: 'Zajonc Low-Road Theory',
        isCorrect: false,
        rationale: 'Zajonc focuses on instant pre-cognitive emotional reactions prior to labeling.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-3',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Exam Trap',
    stem: 'According to Slide 11’s detailed comparison table, how do Zajonc/LeDoux and Richard Lazarus explain a sudden noise in a dark forest?',
    conceptAnchor: 'Zajonc/LeDoux vs. Lazarus (Slide 11)',
    options: [
      {
        id: 'a',
        text: 'Zajonc/LeDoux: instant reaction precedes thought; Lazarus: appraisal defines emotion',
        isCorrect: true,
        rationale: 'Correct. Matches standard psychology and Slide 11 (watch out for Slide 12’s accidental bullet swap!).'
      },
      {
        id: 'b',
        text: 'Zajonc/LeDoux: appraisal precedes reaction; Lazarus: reaction bypasses cognition',
        isCorrect: false,
        rationale: 'That reverses their true positions (reflecting the Slide 12 summary typo).'
      },
      {
        id: 'c',
        text: 'Zajonc/LeDoux: body arousal trails fear; Lazarus: thalamus splits signals',
        isCorrect: false,
        rationale: 'Those describe inverted James-Lange and Cannon-Bard mechanisms.'
      },
      {
        id: 'd',
        text: 'Zajonc/LeDoux: moods dictate dreams; Lazarus: suppression stops fear',
        isCorrect: false,
        rationale: 'Unrelated to the appraisal vs. pre-cognitive pathway debate.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-4',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Foundational',
    stem: 'Which four elements comprise the 4 Components of Emotion taught in Module 3.3.1?',
    conceptAnchor: '4 Components of Emotion',
    options: [
      {
        id: 'a',
        text: 'Physiological Arousal, Cognitive Appraisal, Behavioral Expression, Subjective Experience',
        isCorrect: true,
        rationale: 'Correct. Body reaction, meaning appraisal, outward facial/vocal action, and inner felt quality.'
      },
      {
        id: 'b',
        text: 'Alarm Reaction, Sustained Resistance, Immune Exhaustion, Acceptance',
        isCorrect: false,
        rationale: 'Alarm/Resistance/Exhaustion belong to Hans Selye’s GAS stress model.'
      },
      {
        id: 'c',
        text: 'Specific Target, Measurable Metric, Attainable Plan, Relevant Goal',
        isCorrect: false,
        rationale: 'Those are four letters of SMART goal-setting.'
      },
      {
        id: 'd',
        text: 'Sensory Input, Working Buffer, Rehearsal Loop, Sleep Consolidation',
        isCorrect: false,
        rationale: 'Those belong to memory and learning in Module 3.1.'
      }
    ]
  },

  // Module 3.3.2
  {
    id: 'mcq-3-3-2-1',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Exam Trap',
    stem: 'Which statement accurately contrasts Cognitive Reappraisal with Expressive Suppression?',
    conceptAnchor: 'Cognitive Reappraisal vs. Suppression',
    options: [
      {
        id: 'a',
        text: 'Reappraisal hides tears late; Suppression reframes situations early',
        isCorrect: false,
        rationale: 'Inverted! Reappraisal intervenes early via reason; Suppression masks expression late.'
      },
      {
        id: 'b',
        text: 'Reappraisal reframes situations early; Suppression hides outward display late',
        isCorrect: true,
        rationale: 'Correct. Reappraisal alters meaning before escalation, while Suppression masks outward signs later (useful only selectively).'
      },
      {
        id: 'c',
        text: 'Reappraisal deletes memories; Suppression accelerates parasympathetic calm',
        isCorrect: false,
        rationale: 'Chronic suppression keeps internal sympathetic strain high rather than calming it.'
      },
      {
        id: 'd',
        text: 'Reappraisal relies on distraction; Suppression encourages vocal venting',
        isCorrect: false,
        rationale: 'Venting expresses outward anger, opposite of suppression.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-2',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Applied',
    stem: 'Before starting a capstone task, Carla insists on verifying every rubric column and formatting rule before sketching a slide. Which AGPD style dominates Carla?',
    conceptAnchor: 'AGPD Work Tendency Inventory',
    options: [
      {
        id: 'a',
        text: 'Action (A)',
        isCorrect: false,
        rationale: 'Action types plunge directly into motion without pausing for comprehensive specs.'
      },
      {
        id: 'b',
        text: 'People-Person (P)',
        isCorrect: false,
        rationale: 'People-Persons prioritize interpersonal harmony and team emotional mood first.'
      },
      {
        id: 'c',
        text: 'Detailed (D)',
        isCorrect: true,
        rationale: 'Correct. Detailed tendencies demand complete facts, structure, and precision before execution.'
      },
      {
        id: 'd',
        text: 'Goal-Directed (G)',
        isCorrect: false,
        rationale: 'Goal-Directed types focus on overall big-picture objectives rather than granular formatting rules.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-3',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Exam Trap',
    stem: 'Which pair correctly lists one HEALTHY Covert/Cognitive strategy and one HEALTHY Overt/Behavioral strategy from Module 3.3.2?',
    conceptAnchor: 'Covert vs. Overt Regulation Matrix',
    options: [
      {
        id: 'a',
        text: 'Covert: Rumination | Overt: Substance Abuse',
        isCorrect: false,
        rationale: 'While Covert/Overt categories align, BOTH Rumination and Substance Abuse are maladaptive!'
      },
      {
        id: 'b',
        text: 'Covert: Acceptance | Overt: Exercise',
        isCorrect: true,
        rationale: 'Correct. Acceptance happens inside thought (Covert) and Exercise is a healthy physical action (Overt).'
      },
      {
        id: 'c',
        text: 'Covert: Exercise | Overt: Distraction',
        isCorrect: false,
        rationale: 'Inverted categories—Exercise is Overt/Behavioral; internal Distraction is Covert/Cognitive.'
      },
      {
        id: 'd',
        text: 'Covert: Behavioral Avoidance | Overt: Experiential Avoidance',
        isCorrect: false,
        rationale: 'Both are maladaptive avoidance patterns AND placed in opposite columns.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-4',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Foundational',
    stem: 'In Goleman’s 4-component EI framework, which quadrant specifically reads others’ unspoken frustration and empathy cues?',
    conceptAnchor: 'Goleman’s 4 EI Components',
    options: [
      {
        id: 'a',
        text: 'Self-Awareness',
        isCorrect: false,
        rationale: 'Self-Awareness monitors YOUR OWN internal emotions and triggers.'
      },
      {
        id: 'b',
        text: 'Self-Management',
        isCorrect: false,
        rationale: 'Self-Management regulates YOUR OWN impulses and adaptability.'
      },
      {
        id: 'c',
        text: 'Social Awareness',
        isCorrect: true,
        rationale: 'Correct. Social Awareness reads others’ emotional signals and perspectives accurately.'
      },
      {
        id: 'd',
        text: 'Relationship Management',
        isCorrect: false,
        rationale: 'Relationship Management guides external interaction/conflict once social cues have been read.'
      }
    ]
  },

  // Module 3.3.3
  {
    id: 'mcq-3-3-3-1',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Exam Trap',
    stem: 'Which distinction between Eustress and Distress is scientifically accurate?',
    conceptAnchor: 'Eustress vs. Distress',
    options: [
      {
        id: 'a',
        text: 'Eustress involves zero bodily arousal; Distress elevates pulse',
        isCorrect: false,
        rationale: 'Trap! Positive events (dream job, graduation speech) still mobilize heart rate and require real adaptation.'
      },
      {
        id: 'b',
        text: 'Eustress stems from positive growth demands; Distress from negative overload',
        isCorrect: true,
        rationale: 'Correct. Both activate stress physiology; they differ in positive challenge vs. negative threat overload.'
      },
      {
        id: 'c',
        text: 'Eustress stems solely from catastrophes; Distress from daily hassles',
        isCorrect: false,
        rationale: 'Catastrophes, life changes, and daily hassles are the 3 general Stressor Sources.'
      },
      {
        id: 'd',
        text: 'Eustress skips Alarm Reaction; Distress stays permanently in Resistance',
        isCorrect: false,
        rationale: 'Chronic unbuffered distress progresses from Alarm -> Resistance -> Exhaustion.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-2',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Applied',
    stem: 'For three weeks, Mika hits deadlines on energy drinks despite headaches and neck pain. On Day 22, she catches a fever and breaks down. Trace her GAS phases:',
    conceptAnchor: 'Selye’s General Adaptation Syndrome',
    options: [
      {
        id: 'a',
        text: 'Weeks 1–3 = Phase 2 Resistance; Day 22 = Phase 3 Exhaustion',
        isCorrect: true,
        rationale: 'Correct. Sustained outward coping masking rising aches marks Resistance; fever and collapse mark Exhaustion.'
      },
      {
        id: 'b',
        text: 'Weeks 1–3 = Phase 3 Exhaustion; Day 22 = Phase 1 Alarm',
        isCorrect: false,
        rationale: 'GAS moves from Alarm -> Resistance -> Exhaustion, not Exhaustion backward.'
      },
      {
        id: 'c',
        text: 'Weeks 1–3 = Phase 1 Alarm; Day 22 = Phase 2 Resistance',
        isCorrect: false,
        rationale: 'Fever and collapse reflect depleted reserves (Exhaustion), not ongoing elevated Resistance.'
      },
      {
        id: 'd',
        text: 'Weeks 1–3 = Eustress Adaptation; Day 22 = Flow Recovery',
        isCorrect: false,
        rationale: 'Flow brings joyful absorption without immune breakdown or physical collapse.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-3',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Foundational',
    stem: 'In Module 3.3.3’s coping toolkit, what do S.T.O.P. and the 4-7-8 breathing cadence stand for?',
    conceptAnchor: 'S.T.O.P. & 4-7-8 Protocols',
    options: [
      {
        id: 'a',
        text: 'Stop, Think fast, Overcome, Push | 4s Exhale, 7s Inhale, 8s Hold',
        isCorrect: false,
        rationale: 'Both acronyms and breathing counts are scrambled.'
      },
      {
        id: 'b',
        text: 'Stop, Take 5 breaths, Observe kindly, Proceed | 4s Inhale, 7s Hold, 8s Exhale',
        isCorrect: true,
        rationale: 'Correct. Extended 8-second exhalation slows arousal while S.T.O.P. interrupts reactive spirals.'
      },
      {
        id: 'c',
        text: 'Suppress, Tolerate, Oppose, Pretend | 4s Hold, 7s Exhale, 8s Inhale',
        isCorrect: false,
        rationale: 'Mindful acceptance observes sensations with kindness rather than suppressing or pretending.'
      },
      {
        id: 'd',
        text: 'Study, Test, Organize, Plan | 4h Morning, 7h Class, 8h Rest',
        isCorrect: false,
        rationale: 'Study scheduling belongs to Module 3.2, not Module 3.3.3 acute calming.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-4',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Applied',
    stem: 'Why does Module 3.3.3 list "non-problem-focused companionship" (like sharing lunch without problem talk) as one of the 5 Social Support forms?',
    conceptAnchor: '5 Forms of Social Support & Inactivity Cycle',
    options: [
      {
        id: 'a',
        text: 'It breaks withdrawal in the Inactivity Cycle without forcing constant rumination',
        isCorrect: true,
        rationale: 'Correct. Light social meals interrupt isolation and replenish mood alongside validation and practical help.'
      },
      {
        id: 'b',
        text: 'Friends are discouraged from offering instrumental help or validation',
        isCorrect: false,
        rationale: 'Instrumental task help and emotional validation are ALSO among the 5 support forms.'
      },
      {
        id: 'c',
        text: 'Cognitive Reframing prohibits discussing facts or objective evidence together',
        isCorrect: false,
        rationale: 'Cognitive Reframing actively examines Accuracy, Evidence, and Facts.'
      },
      {
        id: 'd',
        text: 'Casual companionship eliminates physiological stress symptoms without sleep',
        isCorrect: false,
        rationale: 'Nothing replaces restorative sleep; both sleep and balanced support protect resilience.'
      }
    ]
  }
];

export const SCENARIO_DRILLS: ScenarioDrill[] = [
  {
    id: 'drill-citizenship-case',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    category: 'Constitutional Classifier',
    title: 'Citizenship Clause Diagnostic: 1971 Maternal Birth Abroad',
    prompt:
      'Rosa was born in 1971 in Singapore to a Filipino mother and a Singaporean father, and formally elected Philippine citizenship at age 21. Which paragraph of Article IV, Section 1 applies?',
    choices: [
      { id: 'c1', label: 'Art. IV, Sec. 1(1) — Citizen at adoption' },
      { id: 'c2', label: 'Art. IV, Sec. 1(2) — Citizen parent at birth' },
      { id: 'c3', label: 'Art. IV, Sec. 1(3) — Pre-1973 maternal election' },
      { id: 'c4', label: 'Art. IV, Sec. 1(4) — Naturalized under law' }
    ],
    correctChoiceId: 'c3',
    stepByStepSolution: [
      {
        label: 'Step 1: Check the Birth Date Threshold',
        detail: '1971 falls strictly BEFORE January 17, 1973.'
      },
      {
        label: 'Step 2: Check Parental Lineage',
        detail: 'Mother was a Filipino citizen; father was a foreign national.'
      },
      {
        label: 'Step 3: Verify Election Requirement',
        detail: 'Rosa formally elected Philippine citizenship upon reaching majority -> matches Art. IV, Sec. 1(3) verbatim.'
      }
    ]
  },
  {
    id: 'drill-emotion-sequence',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    category: 'Theory Sequence Matcher',
    title: 'Pinpointing the Exact Emotion Theory in a Classroom Scenario',
    prompt:
      'Waiting for scores, Mateo feels a cold sweat and racing heart. After hearing his friend laugh and call the test "curve-graded easy," Mateo suddenly feels euphoric rather than terrified. Which model predicts this shift?',
    choices: [
      { id: 'e1', label: 'James-Lange (Bodily response defines emotion)' },
      { id: 'e2', label: 'Cannon-Bard (Simultaneous body & feeling)' },
      { id: 'e3', label: 'Schachter-Singer (Arousal + cognitive label)' },
      { id: 'e4', label: 'Zajonc/LeDoux (Pre-cognitive instant reflex)' }
    ],
    correctChoiceId: 'e3',
    stepByStepSolution: [
      {
        label: 'Step 1: Isolate Factor 1 (Ambiguous Arousal)',
        detail: 'Cold sweat + racing heart could signal either panic or thrill.'
      },
      {
        label: 'Step 2: Isolate Factor 2 (Cognitive Label from Context)',
        detail: 'Peer cue ("curve-graded easy") supplied a positive cognitive interpretation.'
      },
      {
        label: 'Step 3: Match Two-Factor Output',
        detail: 'Schachter-Singer states General Arousal + Cognitive Label = Specific Conscious Emotion (euphoria).'
      }
    ]
  },
  {
    id: 'drill-memory-pipeline',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    category: 'Neurobiology Troubleshooting',
    title: 'Diagnosing Why Overnight Cramming Failed Long-Term Retrieval',
    prompt:
      'Jamal studied slides silently from 1:00 AM to 5:30 AM without sleep before an 8:00 AM practical. Which biological learning mechanism did skipping sleep directly block?',
    choices: [
      { id: 'm1', label: 'Sensory Memory capture of visual pixels' },
      { id: 'm2', label: 'Hippocampal reverse firing & STM consolidation' },
      { id: 'm3', label: 'Birth-era expansion toward 100B neurons' },
      { id: 'm4', label: 'Maintenance rehearsal inside Working Memory' }
    ],
    correctChoiceId: 'm2',
    stepByStepSolution: [
      {
        label: 'Step 1: Recall Sleep’s Role in Memory Pipeline',
        detail: 'Working memory traces require sleep consolidation to stabilize into Long-Term Memory.'
      },
      {
        label: 'Step 2: Recall Hippocampal Reverse Firing (Module 3.1)',
        detail: 'During sleep, the hippocampus receives fewer neighbor signals, fires in reverse, recharges, and boosts connection power.'
      },
      {
        label: 'Step 3: Result',
        detail: 'Zero sleep strands learned material inside fragile, interference-prone Working Memory.'
      }
    ]
  },
  {
    id: 'drill-mindset-item',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    category: 'Mindset & Self-Efficacy Audit',
    title: 'Classifying Mindset Subscales & Bandura Intervention',
    prompt:
      'A classmate sighs, "No matter how hard I study calculus, my basic brain chemistry just isn’t wired for math." How does this map onto Dweck and Bandura?',
    choices: [
      { id: 'g1', label: 'Growth Mindset (11–20) + Mastery Experience' },
      { id: 'g2', label: 'Fixed Mindset (1–10) + Low Self-Efficacy' },
      { id: 'g3', label: 'Maslow Esteem + Cognitive Reappraisal' },
      { id: 'g4', label: 'Locke-Latham Clarity + Practical Intelligence' }
    ],
    correctChoiceId: 'g2',
    stepByStepSolution: [
      {
        label: 'Step 1: Inspect the Core Belief',
        detail: '"Isn’t wired for math" treats intelligence as static and immune to effort—mirroring Dweck Items 1–10 (Fixed Mindset).'
      },
      {
        label: 'Step 2: Inspect Self-Efficacy',
        detail: 'Believing practice cannot alter performance reflects collapsed Self-Efficacy, curable via scaffolded Mastery Experiences.'
      }
    ]
  },
  {
    id: 'drill-stress-intervention',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    category: 'Stress Coping Selector',
    title: 'Selecting Tools for the Inactivity Cycle & Acute Panic',
    prompt:
      'Before opening a grade alert, Sofia freezes, thinks "My entire future is ruined," holds her breath, and decides to skip her evening walk to hide in bed. Which Module 3.3.3 stack addresses body, thought, and withdrawal?',
    choices: [
      { id: 's1', label: '4-7-8 Breathing + Reframing + Walking' },
      { id: 's2', label: 'Rumination + Avoidance + Sleep Debt' },
      { id: 's3', label: 'Suppression + Isolation + Delayed Meals' },
      { id: 's4', label: 'Shock Endurance + Denial + Caffeine' }
    ],
    correctChoiceId: 's1',
    stepByStepSolution: [
      {
        label: 'Step 1: Reset Autonomic Physiology',
        detail: '4-7-8 Breathing (4s inhale, 7s hold, 8s exhale) relaxes tight breathing immediately.'
      },
      {
        label: 'Step 2: Challenge Catastrophic Distortion',
        detail: 'Cognitive Reframing tests "My entire future is ruined" against Accuracy, Evidence, and Facts.'
      },
      {
        label: 'Step 3: Break Behavioral Feedback Loop',
        detail: 'Taking the evening walk breaks Low Mood <-> Withdrawal & Inactivity directly.'
      }
    ]
  }
];

export const ESSAY_PROMPTS: EssayPrompt[] = [
  {
    id: 'essay-2-4',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    prompt:
      'Explain how Filipino cultural values (such as Pakikisama and Family Orientation) can both strengthen and undermine democratic citizenship, connecting your argument to the 1987 Constitution’s emphasis on active citizen virtue.',
    rubricChecklist: [
      { id: 'e24-1', criterion: 'Defines citizenship basis (1987 Const. Art. IV, Sec. 1 & Jus Sanguinis vs. Naturalization)', points: 2 },
      { id: 'e24-2', criterion: 'Contrasts specific strengths (Family Orientation, Pakikisama, Bayanihan) with shadow weaknesses (Extreme Family Centeredness, Kanya-Kanya, Passivity)', points: 4 },
      { id: 'e24-3', criterion: 'Explains Democracy’s reliance on participatory attitude, political discourse, and heart-led civic virtue', points: 4 }
    ],
    modelAnswer:
      'Under the 1987 Philippine Constitution (Article IV, Section 1), Filipino identity begins legally through Jus Sanguinis (blood descent) or judicial naturalization, while operating within a democracy whose prime function is protecting basic human rights through decentralized governance. Yet legal status alone does not make democracy function. Constructive Filipino values like Family Orientation, Pakikisama, and Bayanihan build tremendous solidarity during disasters and community cleanups. However, when unexamined, those same relational ties mutate into Extreme Family Centeredness (nepotism and political dynasties) and submissive conformity or Kanya-Kanya crab mentality, alongside Lack of Discipline (ningas cogon and mañana habits). Sustaining democratic institutions therefore demands a participatory attitude rather than passive acceptance: engaging in respectful political discourse, checking abuses objectively, and cultivating civic commitment "from the heart" for the common good.'
  },
  {
    id: 'essay-3-1-3-2',
    moduleId: '3-1',
    moduleCode: 'Module 3.1 + 3.2',
    prompt:
      'Using Atkinson-Shiffrin memory mechanics, sleep neurobiology, Carol Dweck’s Mindset Theory, and Locke & Latham’s Goal-Setting principles, explain why spaced practice with 8 hours of sleep plus a SMART goal outperforms passive all-nighter cramming.',
    rubricChecklist: [
      { id: 'e31-1', criterion: 'Explains Sensory -> Working Memory (10–15s) -> Long-Term Memory encoding vs. shallow rehearsal', points: 3 },
      { id: 'e31-2', criterion: 'Cites physical brain changes: neuroplasticity, myelin thickening, and sleep hippocampal reverse firing', points: 3 },
      { id: 'e31-3', criterion: 'Integrates Dweck’s Growth Mindset + Locke & Latham’s 5 Principles / SMART clarity over vague "do my best"', points: 4 }
    ],
    modelAnswer:
      'All-nighter cramming fails biologically because passive rereading relies on temporary visual familiarity inside Working Memory (which holds items for only ~10–15 seconds without deep encoding) and skips restorative sleep. During sleep, the hippocampus disconnects from busy neighbor inputs and fires in reverse to recharge and consolidate Short-Term into durable Long-Term Memory, while repeated multi-day practice physically thickens the myelin sheath (like wearing a clear path through a dense forest) and reduces effortful Frontoparietal Control Network strain. Psychologically, sustaining multi-day study requires Dweck’s Growth Mindset—viewing early quiz errors as diagnostic signals rather than fixed talent deficits—paired with Locke & Latham’s specific, challenging SMART goals and regular feedback instead of vague "do my best" wishes.'
  },
  {
    id: 'essay-3-3',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.1–3.3.3',
    prompt:
      'Trace how an acute academic crisis evolves from initial emotional appraisal (Module 3.3.1) through either Reappraisal or Suppression (Module 3.3.2) into Selye’s General Adaptation Syndrome (Module 3.3.3), and propose a coordinated coping plan.',
    rubricChecklist: [
      { id: 'e33-1', criterion: 'Distinguishes rapid emotional reaction (Zajonc/LeDoux) from cognitive appraisal (Lazarus / Schachter-Singer)', points: 3 },
      { id: 'e33-2', criterion: 'Contrasts Cognitive Reappraisal (early reframing) vs. costly chronic Suppression & overt/covert coping', points: 3 },
      { id: 'e33-3', criterion: 'Traces Selye’s Alarm -> Resistance -> Exhaustion and prescribes concrete tools (S.T.O.P., 4-7-8, Cognitive Reframing, Social Support)', points: 4 }
    ],
    modelAnswer:
      'When an unexpected poor grade arrives, a rapid amygdala startle (Zajonc/LeDoux) triggers physiological arousal before Lazarus-style cognitive appraisal labels whether the setback is catastrophic or solvable. If a student responds with chronic Suppression and silent Rumination, sympathetic stress persists while masking outward distress, pushing them through Selye’s Phase 1 Alarm Reaction into a deceptive Phase 2 Resistance phase where high adrenaline masks headaches, insomnia, and forgetfulness until Phase 3 Exhaustion collapses health. By intervening early with S.T.O.P. and 4-7-8 breathing to settle bodily arousal, applying Cognitive Reappraisal / Reframing (checking Accuracy, Evidence, and Facts), breaking the Inactivity Cycle through brief exercise, and leaning on Social Support (including non-problem-focused companionship), the student transforms raw emotion from a health hazard into an informative guide.'
  }
];
