import { EssayPrompt, McqQuestion, ScenarioDrill } from '../types/course';

export const MCQ_BANK: McqQuestion[] = [
  // =========================================================================
  // MODULE 2.4 — THE POLITICAL SELF AND BEING A FILIPINO (20 QUESTIONS)
  // =========================================================================
  {
    id: 'mcq-2-4-1',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Exam Trap',
    stem: 'Elena was born in Milan, Italy in 2001 to a Filipino mother and an Italian father, and has never visited Manila. Under Article IV, Section 1 of the 1987 Constitution, what is her status?',
    conceptAnchor: 'Art. IV, Sec. 1(2) & Jus Sanguinis',
    options: [
      {
        id: 'a',
        text: 'Filipino citizen at birth under Section 1(2)',
        isCorrect: true,
        rationale: 'Correct. Under Art. IV, Sec. 1(2), a child whose father OR mother is Filipino is a citizen at birth regardless of birthplace.'
      },
      {
        id: 'b',
        text: 'Elective citizen upon turning eighteen under Section 1(3)',
        isCorrect: false,
        rationale: 'Section 1(3) applies ONLY to births before January 17, 1973; Elena was born in 2001.'
      },
      {
        id: 'c',
        text: 'Exclusively foreign national because of Italian Jus Soli',
        isCorrect: false,
        rationale: 'Philippine nationality law follows Jus Sanguinis (parental blood descent), not territorial birthplace.'
      },
      {
        id: 'd',
        text: 'Resident alien eligible only via judicial naturalization',
        isCorrect: false,
        rationale: 'Judicial naturalization is for non-citizens lacking a Filipino parent at birth.'
      }
    ]
  },
  {
    id: 'mcq-2-4-2',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Foundational',
    stem: 'Which legal formulation accurately defines Naturalization as presented in Module 2.4 (2 Am. Jur. 651 / de Leon, 2011)?',
    conceptAnchor: 'Judicial Naturalization Definition',
    options: [
      {
        id: 'a',
        text: 'Administrative residency permit conferring voting privileges without renouncing home ties',
        isCorrect: false,
        rationale: 'Permanent residency does not confer native-born citizen rights and involves no oath of renunciation.'
      },
      {
        id: 'b',
        text: 'Judicial adoption giving native-born rights while renouncing prior allegiance',
        isCorrect: true,
        rationale: 'Correct. Naturalization is a judicial act adopting a foreigner with native-born privileges and implying renunciation of former nationality.'
      },
      {
        id: 'c',
        text: 'Constitutional birthright granted solely through maternal lineage prior to 1973',
        isCorrect: false,
        rationale: 'That describes the historical election clause in Art. IV, Sec. 1(3), not naturalization.'
      },
      {
        id: 'd',
        text: 'Automatic dual status awarded immediately upon domestic land purchase',
        isCorrect: false,
        rationale: 'Purchasing property never bypasses statutory judicial naturalization procedures.'
      }
    ]
  },
  {
    id: 'mcq-2-4-3',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Applied',
    stem: 'Why does a democratic republic decentralize governance to local authorities while pairing majority rule with constitutional rights?',
    conceptAnchor: 'Democracy Structure & Prime Function',
    options: [
      {
        id: 'a',
        text: 'To concentrate fiscal decisions exclusively inside national executive cabinets',
        isCorrect: false,
        rationale: 'Decentralization distributes authority outward so local communities stay directly represented.'
      },
      {
        id: 'b',
        text: 'To suspend minor civil liberties whenever temporary voting majorities shift',
        isCorrect: false,
        rationale: 'Majority rule is explicitly constrained to prevent trampling minority human rights.'
      },
      {
        id: 'c',
        text: 'To keep leadership accessible while protecting basic individual human rights',
        isCorrect: true,
        rationale: 'Correct. Decentralization preserves citizen responsiveness, while safeguarding human rights is democracy’s prime function.'
      },
      {
        id: 'd',
        text: 'To anchor municipal appointments primarily inside trusted kinship networks',
        isCorrect: false,
        rationale: 'Kinship preference reflects Extreme Family Centeredness, which weakens democratic accountability.'
      }
    ]
  },
  {
    id: 'mcq-2-4-4',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Applied',
    stem: 'During a student council cleanup, members post enthusiastic stories Monday, vanish before Wednesday sorting, and silently disparage the top-performing committee. Which pair of weaknesses appears?',
    conceptAnchor: 'Filipino Cultural Weaknesses',
    options: [
      {
        id: 'a',
        text: 'Bayanihan and Amor Propio',
        isCorrect: false,
        rationale: 'Bayanihan reflects shared cooperative toil, the opposite of abandoning cleanup.'
      },
      {
        id: 'b',
        text: 'Utang na Loob and Hospitality',
        isCorrect: false,
        rationale: 'Neither gratitude norms nor welcoming hospitality captures vanishing effort and peer envy.'
      },
      {
        id: 'c',
        text: 'Hard Work and Flexibility',
        isCorrect: false,
        rationale: 'Both belong to the seven constructive Filipino cultural strengths.'
      },
      {
        id: 'd',
        text: 'Ningas Cogon and Kanya-Kanya',
        isCorrect: true,
        rationale: 'Correct. Intense start followed by rapid drop-off is ningas cogon; envious tearing down of peers is kanya-kanya.'
      }
    ]
  },
  {
    id: 'mcq-2-4-5',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Exam Trap',
    stem: 'Arturo was born in 1968 in Cebu to a Filipino mother and a foreign father. Upon reaching legal majority, he formally executed an oath electing Philippine citizenship. Which clause covers Arturo?',
    conceptAnchor: 'Pre-1973 Maternal Election Clause',
    options: [
      {
        id: 'a',
        text: 'Article IV, Section 1(3) of the 1987 Constitution',
        isCorrect: true,
        rationale: 'Correct. Born BEFORE January 17, 1973 to a Filipino mother and electing citizenship at majority matches Sec. 1(3) verbatim.'
      },
      {
        id: 'b',
        text: 'Article IV, Section 1(4) governing statutory naturalization',
        isCorrect: false,
        rationale: 'Arturo acquired citizenship through maternal election rather than judicial naturalization.'
      },
      {
        id: 'c',
        text: 'Article IV, Section 1(2) governing automatic birthright',
        isCorrect: false,
        rationale: 'Before January 17, 1973, children of Filipino mothers and alien fathers did not acquire citizenship automatically at birth without election.'
      },
      {
        id: 'd',
        text: 'Territorial Jus Soli doctrine under municipal statute',
        isCorrect: false,
        rationale: 'The Philippines does not confer birthright citizenship solely via territorial delivery.'
      }
    ]
  },
  {
    id: 'mcq-2-4-6',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Exam Trap',
    stem: 'Two visiting German scientists give birth to their son inside a Quezon City hospital while attending a six-month fellowship. How does Philippine constitutional law classify the newborn?',
    conceptAnchor: 'Jus Sanguinis vs. Jus Soli Boundary',
    options: [
      {
        id: 'a',
        text: 'Natural-born Filipino citizen by territorial soil',
        isCorrect: false,
        rationale: 'That assumes Jus Soli (right of soil), which the Philippine Constitution does not apply.'
      },
      {
        id: 'b',
        text: 'Foreign national lacking birthright Philippine citizenship',
        isCorrect: true,
        rationale: 'Correct. Under Jus Sanguinis (blood descent), neither parent is a Philippine citizen, so Manila birthplace does not confer citizenship.'
      },
      {
        id: 'c',
        text: 'Provisional citizen required to elect at eighteen',
        isCorrect: false,
        rationale: 'Maternal election applies only when the mother was a Filipino citizen prior to Jan 17, 1973.'
      },
      {
        id: 'd',
        text: 'Dual citizen automatically under Section 1(1)',
        isCorrect: false,
        rationale: 'Section 1(1) refers to persons already citizens when the 1987 Constitution took effect.'
      }
    ]
  },
  {
    id: 'mcq-2-4-7',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Applied',
    stem: 'How does the constructive Filipino strength of Family Orientation transform into a civic weakness when left unchecked in public institutions?',
    conceptAnchor: 'Value Polarity in Civic Institutions',
    options: [
      {
        id: 'a',
        text: 'It pushes voters toward excessive reliance on foreign consultants',
        isCorrect: false,
        rationale: 'Preference for foreign standards over local output reflects Colonial Mentality, not family orientation.'
      },
      {
        id: 'b',
        text: 'It triggers brief enthusiasm that collapses before project deadlines',
        isCorrect: false,
        rationale: 'Quick enthusiasm followed by abandonment is ningas cogon (Lack of Discipline).'
      },
      {
        id: 'c',
        text: 'It fosters nepotism and kinship favoritism over public merit',
        isCorrect: true,
        rationale: 'Correct. Strong family care turns into Extreme Family Centeredness when kinship loyalty overrides objective public standards.'
      },
      {
        id: 'd',
        text: 'It replaces personal initiative with strict legal proceduralism',
        isCorrect: false,
        rationale: 'Nepotism bypasses formal procedural rules rather than enforcing them rigidly.'
      }
    ]
  },
  {
    id: 'mcq-2-4-8',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Applied',
    stem: 'A campus organization routinely dismisses innovative proposals from local freshmen as inferior while praising any unverified template borrowed from overseas universities. Which weakness is operating?',
    conceptAnchor: 'Colonial Mentality vs. Other Weaknesses',
    options: [
      {
        id: 'a',
        text: 'Extreme Personalism',
        isCorrect: false,
        rationale: 'Extreme Personalism interprets objective feedback as personal hostility or relies on "palakasan" favors.'
      },
      {
        id: 'b',
        text: 'Mañana Habit',
        isCorrect: false,
        rationale: 'Mañana habit refers to habitual procrastination ("mamaya na"), not automatic preference for foreign models.'
      },
      {
        id: 'c',
        text: 'Lack of Self-Reflection',
        isCorrect: false,
        rationale: 'Lack of self-analysis involves superficial complacency rather than deferring reflexively to foreign origin.'
      },
      {
        id: 'd',
        text: 'Colonial Mentality',
        isCorrect: true,
        rationale: 'Correct. Reflexively valorizing imported ideas while undervaluing local capability illustrates Colonial Mentality.'
      }
    ]
  },
  {
    id: 'mcq-2-4-9',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Foundational',
    stem: 'Which cultural concept pairs an interpersonal debt of gratitude for vital past assistance with moral reciprocity rather than pure market payment?',
    conceptAnchor: 'Filipino Cultural Lexicon',
    options: [
      {
        id: 'a',
        text: 'Utang na Loob',
        isCorrect: true,
        rationale: 'Correct. Utang na Loob denotes a deep inner debt of gratitude binding relational reciprocity across time.'
      },
      {
        id: 'b',
        text: 'Pamamagitan',
        isCorrect: false,
        rationale: 'Pamamagitan refers to third-party mediation used to preserve harmony during conflict.'
      },
      {
        id: 'c',
        text: 'Bahala Na',
        isCorrect: false,
        rationale: 'Bahala na captures courageous resolve or fatalistic surrender in uncertainty.'
      },
      {
        id: 'd',
        text: 'Hiya',
        isCorrect: false,
        rationale: 'Hiya expresses social propriety or shame restraining disrespectful conduct.'
      }
    ]
  },
  {
    id: 'mcq-2-4-10',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Foundational',
    stem: 'According to Module 2.4’s closing civic principle, what separates sustainable citizenship in a democracy from mere compliance on paper?',
    conceptAnchor: 'Participatory Virtue & Heart Commitment',
    options: [
      {
        id: 'a',
        text: 'Memorizing constitutional articles without questioning policy outcomes',
        isCorrect: false,
        rationale: 'Passive acceptance without evaluation weakens democratic responsiveness.'
      },
      {
        id: 'b',
        text: 'Lived commitment rooted in the heart alongside active participation',
        isCorrect: true,
        rationale: 'Correct. The module stresses that civic commitment comes "not from the head, but from the heart," paired with participatory discourse.'
      },
      {
        id: 'c',
        text: 'Avoiding public political debates to maintain effortless comfort',
        isCorrect: false,
        rationale: 'Respectful political discourse is an essential citizen duty rather than something to avoid.'
      },
      {
        id: 'd',
        text: 'Delegating community obligations exclusively to national tax collectors',
        isCorrect: false,
        rationale: 'Paying taxes is one duty, alongside civic engagement, lawfulness, and mutual care.'
      }
    ]
  },
  {
    id: 'mcq-2-4-11',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Foundational',
    stem: 'Which group lists exclusively Filipino traits classified as Core Strengths rather than societal weaknesses in Module 2.4?',
    conceptAnchor: '7 Core Filipino Strengths',
    options: [
      {
        id: 'a',
        text: 'Joy and Humor, Passivity, and Ability to Survive',
        isCorrect: false,
        rationale: 'Passivity and Lack of Initiative sit among the seven civic weaknesses, not strengths.'
      },
      {
        id: 'b',
        text: 'Hard Work and Industry, Flexibility, and Faith',
        isCorrect: true,
        rationale: 'Correct. Industry, Adaptability/Flexibility, and Faith belong to the 7 constructive Core Filipino Strengths.'
      },
      {
        id: 'c',
        text: 'Pakikisama, Colonial Mentality, and Family Care',
        isCorrect: false,
        rationale: 'Colonial Mentality is one of the 7 weaknesses, weakening pride in local capacity.'
      },
      {
        id: 'd',
        text: 'Extreme Personalism, Bayanihan, and Resourcefulness',
        isCorrect: false,
        rationale: 'Extreme Personalism belongs on the weakness list because it blurs public rules with favors.'
      }
    ]
  },
  {
    id: 'mcq-2-4-12',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Applied',
    stem: 'When two neighbors clash over property noise, a respected barangay elder gently mediates between both households so neither loses face. Which cultural term applies?',
    conceptAnchor: 'Filipino Cultural Lexicon',
    options: [
      {
        id: 'a',
        text: 'Mañana Habit (habitual delay of community obligations)',
        isCorrect: false,
        rationale: 'Mañana Habit refers to procrastinating responsibilities until later.'
      },
      {
        id: 'b',
        text: 'Colonial Mentality (preferring imported norms automatically)',
        isCorrect: false,
        rationale: 'Colonial Mentality undervalues domestic standards relative to foreign models.'
      },
      {
        id: 'c',
        text: 'Kanya-Kanya Syndrome (envious withdrawal from cooperation)',
        isCorrect: false,
        rationale: 'Kanya-Kanya pushes people into rivalry instead of reconciling feuds.'
      },
      {
        id: 'd',
        text: 'Pamamagitan (trusted third-party conflict mediation)',
        isCorrect: true,
        rationale: 'Correct. Pamamagitan uses a respected go-between to resolve tension while preserving interpersonal harmony and dignity.'
      }
    ]
  },
  {
    id: 'mcq-2-4-13',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Applied',
    stem: 'Why does Module 2.4 include "genuinely celebrating the achievements of fellow citizens" inside its checklist of democratic civic duties?',
    conceptAnchor: 'Countering Kanya-Kanya Syndrome',
    options: [
      {
        id: 'a',
        text: 'To counteract envious crab mentality with shared civic solidarity',
        isCorrect: true,
        rationale: 'Correct. Honoring peers’ earned success directly counters Kanya-Kanya Syndrome and strengthens national unity.'
      },
      {
        id: 'b',
        text: 'To replace formal voting ballots with neighborhood popularity awards',
        isCorrect: false,
        rationale: 'Appreciation complements—never replaces—free elections and institutional accountability.'
      },
      {
        id: 'c',
        text: 'To guarantee automatic judicial naturalization for foreign residents',
        isCorrect: false,
        rationale: 'Naturalization depends on statutory court proceedings, not social praise.'
      },
      {
        id: 'd',
        text: 'To eliminate respectful debate whenever public policies appear flawed',
        isCorrect: false,
        rationale: 'Healthy democracy encourages respectful scrutiny alongside goodwill toward neighbors.'
      }
    ]
  },
  {
    id: 'mcq-2-4-14',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Exam Trap',
    stem: 'How does the cultural attitude "Bahala Na" display two contrasting psychological faces within Module 2.4’s analysis?',
    conceptAnchor: 'Dual Polarity of Bahala Na',
    options: [
      {
        id: 'a',
        text: 'Constitutional birthright abroad versus territorial birthright at home',
        isCorrect: false,
        rationale: 'That contrasts Jus Sanguinis against Jus Soli in citizenship law.'
      },
      {
        id: 'b',
        text: 'Automatic memory encoding versus short-term rehearsal maintenance',
        isCorrect: false,
        rationale: 'Memory stages belong to Atkinson-Shiffrin processing in Module 3.1.'
      },
      {
        id: 'c',
        text: 'Courageous resolve during crisis versus reckless unguided fatalism',
        isCorrect: true,
        rationale: 'Correct. Bahala Na can inspire brave crisis action after doing one’s best, or excuse passive neglect of planning.'
      },
      {
        id: 'd',
        text: 'Anonymous forum candor versus hostile cyberbullying attacks',
        isCorrect: false,
        rationale: 'Those reflect positive versus negative online disinhibition in Module 2.5.'
      }
    ]
  },
  {
    id: 'mcq-2-4-15',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Exam Trap',
    stem: 'Why did framers of the 1987 Constitution retain Article IV, Section 1(3) specifically for children of Filipino mothers born before January 17, 1973?',
    conceptAnchor: 'Historical Transition in Art. IV, Sec. 1(3)',
    options: [
      {
        id: 'a',
        text: 'Because foreign soil automatically stripped citizenship starting in 1973',
        isCorrect: false,
        rationale: 'Jus Sanguinis preserved citizenship abroad; the 1973 Constitution actually expanded equality for maternal lines.'
      },
      {
        id: 'b',
        text: 'Because pre-1973 law did not grant maternal-line citizenship automatically',
        isCorrect: true,
        rationale: 'Correct. Earlier constitutional rules defaulted to patrilineal descent, requiring pre-1973 maternal-line children to elect status.'
      },
      {
        id: 'c',
        text: 'Because dual nationals born after 1973 had to apply through courts',
        isCorrect: false,
        rationale: 'Post-Jan 17, 1973 children of citizen mothers become citizens automatically at birth under Section 1(2).'
      },
      {
        id: 'd',
        text: 'Because naturalization courts only opened inside Manila after 1973',
        isCorrect: false,
        rationale: 'Judicial naturalization under Section 1(4) is separate from maternal-line birth elections.'
      }
    ]
  },
  {
    id: 'mcq-2-4-16',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Foundational',
    stem: 'What are the literal Greek roots of the term "Democracy" as presented in Module 2.4?',
    conceptAnchor: 'Etymology of Democracy',
    options: [
      {
        id: 'a',
        text: '"Demos" (people) and "kratos" (power or rule)',
        isCorrect: true,
        rationale: 'Correct. Democracy derives from demos (people) and kratos (power or rule), vesting supreme authority in citizens.'
      },
      {
        id: 'b',
        text: '"Jus" (right) and "sanguinis" (blood lineage)',
        isCorrect: false,
        rationale: 'Jus sanguinis is Latin for right of blood, describing birthright nationality rather than democracy.'
      },
      {
        id: 'c',
        text: '"Polis" (city) and "lex" (judicial decree)',
        isCorrect: false,
        rationale: 'Those roots mix Greek and Latin terms unrelated to the course definition of democracy.'
      },
      {
        id: 'd',
        text: '"Ethnos" (tribe) and "nomos" (customary habit)',
        isCorrect: false,
        rationale: 'Module 2.4 explicitly grounds Democracy in demos and kratos rather than ethnos and nomos.'
      }
    ]
  },
  {
    id: 'mcq-2-4-17',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Foundational',
    stem: 'Which legal class of Filipino citizens is stated explicitly in Article IV, Section 1, Paragraph (1) of the 1987 Constitution?',
    conceptAnchor: '1987 Constitution Art. IV, Sec. 1(1)',
    options: [
      {
        id: 'a',
        text: 'Children born inside Philippine territory to any visiting parents',
        isCorrect: false,
        rationale: 'The 1987 Constitution rejects territorial Jus Soli birthright rules.'
      },
      {
        id: 'b',
        text: 'Foreign nationals adopted judicially under statutory law',
        isCorrect: false,
        rationale: 'Naturalized citizens are enumerated in Paragraph (4), not Paragraph (1).'
      },
      {
        id: 'c',
        text: 'Pre-1973 children of Filipino mothers electing citizenship at majority',
        isCorrect: false,
        rationale: 'The pre-January 17, 1973 maternal election clause sits in Paragraph (3).'
      },
      {
        id: 'd',
        text: 'Those who were citizens upon adoption of the 1987 Constitution',
        isCorrect: true,
        rationale: 'Correct. Paragraph (1) recognizes all persons already holding Philippine citizenship when the 1987 Constitution took effect.'
      }
    ]
  },
  {
    id: 'mcq-2-4-18',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Foundational',
    stem: 'According to Module 2.4’s Democratic Sustainment Formula, which two citizen qualities work together to sustain a healthy republic?',
    conceptAnchor: 'Democratic Sustainment Formula',
    options: [
      {
        id: 'a',
        text: 'Passive deference paired with private kinship favoritism',
        isCorrect: false,
        rationale: 'Passivity and Extreme Family Centeredness erode public institutions.'
      },
      {
        id: 'b',
        text: 'Territorial Jus Soli paired with uncritical conformity',
        isCorrect: false,
        rationale: 'Neither Jus Soli nor uncritical conformity sustains Philippine democratic accountability.'
      },
      {
        id: 'c',
        text: 'Participatory attitude paired with shared citizen virtue',
        isCorrect: true,
        rationale: 'Correct. Democracy depends on active participatory involvement and citizen virtue caring for the common good.'
      },
      {
        id: 'd',
        text: 'Strict silence during elections paired with fatalism',
        isCorrect: false,
        rationale: 'Democratic self-governance requires respectful political discourse rather than silent fatalism.'
      }
    ]
  },
  {
    id: 'mcq-2-4-19',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Foundational',
    stem: 'In Module 2.4’s Filipino cultural lexicon, what does "Utang na Loob" strictly signify?',
    conceptAnchor: 'Utang na Loob Definition',
    options: [
      {
        id: 'a',
        text: 'Third-party mediation preserving dignity during neighborhood disputes',
        isCorrect: false,
        rationale: 'Third-party conflict mediation is termed Pamamagitan.'
      },
      {
        id: 'b',
        text: 'Deep reciprocal debt of gratitude for vital past assistance',
        isCorrect: true,
        rationale: 'Correct. Utang na Loob describes an inner debt of gratitude recognizing vital help received from another.'
      },
      {
        id: 'c',
        text: 'Sensational opening energy that quickly fades out before completion',
        isCorrect: false,
        rationale: 'Intense starts that burn out rapidly describe Ningas Cogon.'
      },
      {
        id: 'd',
        text: 'Automatic preference for foreign standards over local skills',
        isCorrect: false,
        rationale: 'Devaluing local standards in favor of foreign norms defines Colonial Mentality.'
      }
    ]
  },
  {
    id: 'mcq-2-4-20',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    difficulty: 'Foundational',
    stem: 'Complete the closing civic principle of Module 2.4: "The commitment to fulfilling the responsibilities of a citizen does not come from the head, ___."',
    conceptAnchor: 'Closing Civic Principle',
    options: [
      {
        id: 'a',
        text: 'but from the heart',
        isCorrect: true,
        rationale: 'Correct. True civic commitment grows from moral care in the heart rather than cold abstract calculation alone.'
      },
      {
        id: 'b',
        text: 'but from tax penalties',
        isCorrect: false,
        rationale: 'Legal penalties enforce compliance, whereas Module 2.4 locates lasting commitment in the heart.'
      },
      {
        id: 'c',
        text: 'but from court decrees',
        isCorrect: false,
        rationale: 'Court decrees govern formal naturalization rather than the inner motivation of civic duty.'
      },
      {
        id: 'd',
        text: 'but from foreign approval',
        isCorrect: false,
        rationale: 'Civic virtue originates from authentic care for one’s community, not external approval.'
      }
    ]
  },

  // =========================================================================
  // MODULE 2.5 — THE DIGITAL SELF (20 QUESTIONS)
  // =========================================================================
  {
    id: 'mcq-2-5-1',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Exam Trap',
    stem: 'How has the effort required to maintain the Private Self versus the Public Self "on the wall" inverted from past generations to today?',
    conceptAnchor: 'Private vs. Public Self Inversion',
    options: [
      {
        id: 'a',
        text: 'Past: Public was default | Present: Both stay automatic',
        isCorrect: false,
        rationale: 'Historically, staying private required no effort while gaining publicity took deliberate work.'
      },
      {
        id: 'b',
        text: 'Past: Both required locks | Present: Private is automatic',
        isCorrect: false,
        rationale: 'Social feeds reverse privacy defaults by sharing posts, locations, and timestamps automatically.'
      },
      {
        id: 'c',
        text: 'Past: Private was default | Present: Public is default',
        isCorrect: true,
        rationale: 'Correct. Historically privacy was effortless; today living publicly "on the wall" is default and privacy requires active control.'
      },
      {
        id: 'd',
        text: 'Past: Public was offline | Present: Private is impossible',
        isCorrect: false,
        rationale: 'Private identity remains possible today, though it demands deliberate privacy configuration.'
      }
    ]
  },
  {
    id: 'mcq-2-5-2',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Foundational',
    stem: 'According to Russell W. Belk and Bartle (2004), why does losing a long-curated game avatar or cloud photo archive provoke genuine grief?',
    conceptAnchor: 'Belk’s Extended Self & Avatar Embodiment',
    options: [
      {
        id: 'a',
        text: 'Platforms charge punitive fines whenever user profiles reset',
        isCorrect: false,
        rationale: 'Psychological distress stems from identity attachment rather than platform billing fees.'
      },
      {
        id: 'b',
        text: 'Online disinhibition prevents users from recalling offline events',
        isCorrect: false,
        rationale: 'Disinhibition alters restraint during interaction, not archival grief.'
      },
      {
        id: 'c',
        text: 'Virtual clouds interfere with hippocampal consolidation during sleep',
        isCorrect: false,
        rationale: 'Sleep consolidation belongs to Module 3.1 neurobiology.'
      },
      {
        id: 'd',
        text: 'Users embody avatars and absorb digital artifacts into identity',
        isCorrect: true,
        rationale: 'Correct. Belk’s Extended Self and Bartle show users identify psycho-physiologically with avatars and digital memory markers.'
      }
    ]
  },
  {
    id: 'mcq-2-5-3',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Applied',
    stem: 'Which digital interaction specifically illustrates BENIGN (positive) online disinhibition rather than toxic disinhibition or pathological use?',
    conceptAnchor: 'Two-Sided Online Disinhibition',
    options: [
      {
        id: 'a',
        text: 'A shy student asking honest anxiety questions in a support forum',
        isCorrect: true,
        rationale: 'Correct. Reduced screen embarrassment can encourage constructive openness, vulnerability, and empathy.'
      },
      {
        id: 'b',
        text: 'Posting harsh anonymous insults beneath a peer’s project showcase',
        isCorrect: false,
        rationale: 'Degrading others behind anonymity exemplifies toxic disinhibition.'
      },
      {
        id: 'c',
        text: 'Skipping varsity training while lying about nightly gaming hours',
        isCorrect: false,
        rationale: 'Deception about hours and dropping offline activities reflect Pathologic Internet Use.'
      },
      {
        id: 'd',
        text: 'Running contradictory personas until real-world relationships deteriorate',
        isCorrect: false,
        rationale: 'Persona fragmentation and boundary collapse impair real-world cognition and social ties.'
      }
    ]
  },
  {
    id: 'mcq-2-5-4',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Applied',
    stem: 'Which cluster of behaviors appears explicitly among Module 2.5’s 13 Warning Signs of Pathologic Internet Use?',
    conceptAnchor: '13 Warning Signs Screening',
    options: [
      {
        id: 'a',
        text: 'Downloading three assigned textbooks for an evening literature seminar',
        isCorrect: false,
        rationale: 'Completed coursework without compulsion or distress does not signal pathology.'
      },
      {
        id: 'b',
        text: 'Offline irritability, distorted time sense, and lying about usage',
        isCorrect: true,
        rationale: 'Correct. Moodiness offline, losing track of hours, and hiding usage duration are direct warning signs.'
      },
      {
        id: 'c',
        text: 'Joining weekly family video calls across overseas time zones',
        isCorrect: false,
        rationale: 'Intentional family connection supports social belonging rather than displacing it.'
      },
      {
        id: 'd',
        text: 'Restricting personal photo galleries to close family audiences',
        isCorrect: false,
        rationale: 'Managing audience boundaries intentionally protects the Private Self.'
      }
    ]
  },
  {
    id: 'mcq-2-5-5',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Foundational',
    stem: 'Which term captures the process of curating selected photos, captions, and traits to construct a polished digital expression of who you are?',
    conceptAnchor: 'Selective Self-Presentation',
    options: [
      {
        id: 'a',
        text: 'Pathologic Displacement',
        isCorrect: false,
        rationale: 'Displacement describes sacrificing offline friends and hobbies for excessive screen time.'
      },
      {
        id: 'b',
        text: 'Toxic Disinhibition',
        isCorrect: false,
        rationale: 'Toxic disinhibition involves hostile, unrestrained behavior behind anonymity.'
      },
      {
        id: 'c',
        text: 'Selective Self-Presentation',
        isCorrect: true,
        rationale: 'Correct. Selective self-presentation is deliberately editing online artifacts to highlight desired facets of identity.'
      },
      {
        id: 'd',
        text: 'Expressive Suppression',
        isCorrect: false,
        rationale: 'Expressive suppression masks facial feelings offline and belongs to Module 3.3.2.'
      }
    ]
  },
  {
    id: 'mcq-2-5-6',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Foundational',
    stem: 'What primary social-media factor weakens everyday social restraints online, generating both helpful candor and impulsive hostility?',
    conceptAnchor: 'Anonymity & Online Disinhibition',
    options: [
      {
        id: 'a',
        text: 'Physical Co-Presence',
        isCorrect: false,
        rationale: 'Immediate physical co-presence tends to strengthen everyday inhibitions rather than loosen them.'
      },
      {
        id: 'b',
        text: 'Strict Privacy Locks',
        isCorrect: false,
        rationale: 'Privacy settings limit audience reach but do not explain why restraints drop across anonymous threads.'
      },
      {
        id: 'c',
        text: 'Offline Accountability',
        isCorrect: false,
        rationale: 'Direct offline accountability reduces anonymous disinhibition rather than causing it.'
      },
      {
        id: 'd',
        text: 'Online Anonymity',
        isCorrect: true,
        rationale: 'Correct. Anonymity and absence of immediate physical feedback lower social brakes in both benign and toxic ways.'
      }
    ]
  },
  {
    id: 'mcq-2-5-7',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Applied',
    stem: 'Under Belk’s analysis of the Extended Self, how do digital possessions such as curated playlists, badges, and shared albums function psychologically?',
    conceptAnchor: 'Functions of Digital Possessions',
    options: [
      {
        id: 'a',
        text: 'As impression-management tools and autobiographical memory markers',
        isCorrect: true,
        rationale: 'Correct. Digital objects project chosen identity signals to peers while anchoring personal life memories.'
      },
      {
        id: 'b',
        text: 'As neutral file caches carrying zero emotional meaning for age cohorts',
        isCorrect: false,
        rationale: 'Belk explicitly shows attachment to digital possessions varies strongly across age groups and shapes identity.'
      },
      {
        id: 'c',
        text: 'As temporary buffers lasting under fifteen seconds without rehearsal',
        isCorrect: false,
        rationale: 'Ten-to-fifteen-second retention describes Working Memory in Module 3.1.'
      },
      {
        id: 'd',
        text: 'As automatic safeguards eliminating cyberbullying in public comment threads',
        isCorrect: false,
        rationale: 'Digital possessions express identity and memories; they do not prevent online hostility.'
      }
    ]
  },
  {
    id: 'mcq-2-5-8',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Exam Trap',
    stem: 'What cognitive and relational risk emerges when a student maintains radically contradictory personas across public and anonymous accounts?',
    conceptAnchor: 'Persona Fragmentation & Reality Blur',
    options: [
      {
        id: 'a',
        text: 'Immediate strengthening of offline self-confidence and clarity',
        isCorrect: false,
        rationale: 'Fragmented personas erode self-coherence rather than strengthening it.'
      },
      {
        id: 'b',
        text: 'Blurring of virtual and real boundaries that strains cognition and behavior',
        isCorrect: true,
        rationale: 'Correct. Contradictory personas elevate cognitive strain and distort real-world versus virtual self-worth.'
      },
      {
        id: 'c',
        text: 'Automatic elimination of validation cravings across social media',
        isCorrect: false,
        rationale: 'Managing competing accounts often intensifies sensitivity to likes and peer feedback.'
      },
      {
        id: 'd',
        text: 'Permanent protection against sleep loss and interruption anger',
        isCorrect: false,
        rationale: 'Constant switching between personas increases screen hours and nocturnal alertness.'
      }
    ]
  },
  {
    id: 'mcq-2-5-9',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Exam Trap',
    stem: 'Rosa spends six focused hours online daily analyzing court cases for pre-law, sleeps eight hours, keeps weekend soccer, and logs off comfortably. How should her habit be classified?',
    conceptAnchor: 'Distinguishing High Study Use vs. Pathology',
    options: [
      {
        id: 'a',
        text: 'Severe Pathologic Internet Use triggered by exceeding four screen hours',
        isCorrect: false,
        rationale: 'Hour count alone never diagnoses pathology without functional impairment or distress markers.'
      },
      {
        id: 'b',
        text: 'Compulsive Digital Displacement requiring withdrawal from coursework',
        isCorrect: false,
        rationale: 'Rosa kept her offline sport, sleep, and emotional calm fully intact.'
      },
      {
        id: 'c',
        text: 'Non-pathological purposeful use lacking behavioral impairment markers',
        isCorrect: true,
        rationale: 'Correct. Module 2.5’s 13 warning signs assess sleep loss, deception, irritability, and hobby displacement—all absent here.'
      },
      {
        id: 'd',
        text: 'Negative Online Disinhibition driven by excessive academic reading',
        isCorrect: false,
        rationale: 'Studying court cases involves no hostile or uninhibited online interaction.'
      }
    ]
  },
  {
    id: 'mcq-2-5-10',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Foundational',
    stem: 'Which theme in Module 2.5 highlights how photo clouds, status histories, and shared posts turn social feeds into lasting memory records beyond offline recall?',
    conceptAnchor: 'Digital Archival Persistence',
    options: [
      {
        id: 'a',
        text: 'Fleeting sensory capture before working-memory decay',
        isCorrect: false,
        rationale: 'Sensory capture and working-memory decay belong to Module 3.1.'
      },
      {
        id: 'b',
        text: 'Judicial renunciation of former civic allegiance',
        isCorrect: false,
        rationale: 'Judicial renunciation defines Naturalization in Module 2.4.'
      },
      {
        id: 'c',
        text: 'Physiological arousal paired with situational cognitive labels',
        isCorrect: false,
        rationale: 'That describes Schachter-Singer Two-Factor Emotion Theory in Module 3.3.1.'
      },
      {
        id: 'd',
        text: 'Archival persistence of self and collective memories across platforms',
        isCorrect: true,
        rationale: 'Correct. Social media acts as an enduring digital archive preserving personal and shared memories over time.'
      }
    ]
  },
  {
    id: 'mcq-2-5-11',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Foundational',
    stem: 'Which quote from Bartle (2004) captures why avatar customization in virtual worlds reveals real identity desires?',
    conceptAnchor: 'Bartle (2004) Avatar Embodiment',
    options: [
      {
        id: 'a',
        text: 'Digital spaces strip identity down into purely anonymous statistical handles',
        isCorrect: false,
        rationale: 'Bartle argues avatars actively deepen self-discovery rather than stripping identity away.'
      },
      {
        id: 'b',
        text: 'Physical possessions always outweigh virtual artifacts across every cohort',
        isCorrect: false,
        rationale: 'Belk demonstrates virtual artifacts carry potent psychological weight.'
      },
      {
        id: 'c',
        text: 'Virtual worlds let you discover who you are by enacting who you wish to be',
        isCorrect: true,
        rationale: 'Correct. Bartle notes virtual worlds let users explore idealized traits, fostering deep psycho-physiological identification.'
      },
      {
        id: 'd',
        text: 'Online algorithms make genuine private reflection technically impossible',
        isCorrect: false,
        rationale: 'Maintaining privacy today takes effort, yet remains entirely possible.'
      }
    ]
  },
  {
    id: 'mcq-2-5-12',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Foundational',
    stem: 'Within Russell Belk’s examination of digital possessions (music playlists, avatars, photo clouds), what demographic factor noticeably shapes attachment intensity?',
    conceptAnchor: 'Age Differences in Digital Attachment',
    options: [
      {
        id: 'a',
        text: 'Age cohort differences in how users value virtual artifacts',
        isCorrect: true,
        rationale: 'Correct. Belk specifically observes that personal attachment to digital possessions varies meaningfully by age.'
      },
      {
        id: 'b',
        text: 'Blood descent under Article IV constitutional statutes',
        isCorrect: false,
        rationale: 'Citizenship inheritance rules govern legal nationality in Module 2.4.'
      },
      {
        id: 'c',
        text: 'Baseline resting heart rate before entering an oral defense',
        isCorrect: false,
        rationale: 'Heart rate reactivity relates to emotion arousal and stress physiology.'
      },
      {
        id: 'd',
        text: 'Speed of hippocampal reverse firing inside early REM cycles',
        isCorrect: false,
        rationale: 'Hippocampal reverse firing governs sleep consolidation in Module 3.1.'
      }
    ]
  },
  {
    id: 'mcq-2-5-13',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Applied',
    stem: 'Beyond impression management, how does social media participation shape ongoing autobiographical identity in Belk’s Extended Self model?',
    conceptAnchor: 'Collective Memory & Self-Reaffirmation',
    options: [
      {
        id: 'a',
        text: 'By erasing past life events whenever accounts switch usernames',
        isCorrect: false,
        rationale: 'Platforms preserve historical posts rather than erasing offline life.'
      },
      {
        id: 'b',
        text: 'By enforcing strict privacy defaults automatically across every post',
        isCorrect: false,
        rationale: 'Modern platforms default toward public wall sharing unless restricted.'
      },
      {
        id: 'c',
        text: 'By eliminating age-based differences in emotional self-regulation',
        isCorrect: false,
        rationale: 'Emotion regulation continues developing across adolescence and adulthood.'
      },
      {
        id: 'd',
        text: 'By reaffirming self and peers while archiving shared social memories',
        isCorrect: true,
        rationale: 'Correct. Social feeds help users validate identity socially and preserve individual and collective memory traces.'
      }
    ]
  },
  {
    id: 'mcq-2-5-14',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Applied',
    stem: 'Nico tells himself he will browse clips for ten minutes at 10:30 PM, then looks up stunned to find it is 2:15 AM while sacrificing sleep. Which screening sign applies?',
    conceptAnchor: 'Distorted Time & Failed Limits',
    options: [
      {
        id: 'a',
        text: 'Benign self-disclosure supporting anxious freshmen classmates',
        isCorrect: false,
        rationale: 'Compulsive late-night scrolling reflects personal loss of control rather than peer support.'
      },
      {
        id: 'b',
        text: 'Selective self-presentation strengthening academic portfolio clarity',
        isCorrect: false,
        rationale: 'Losing four hours unintentionally impairs sleep rather than curating an academic profile.'
      },
      {
        id: 'c',
        text: 'Distorted time sense paired with broken usage limits and lost sleep',
        isCorrect: true,
        rationale: 'Correct. Losing track of elapsed hours, violating self-limits, and reducing sleep are explicit markers on the 13-sign checklist.'
      },
      {
        id: 'd',
        text: 'Constructive cognitive reappraisal reframing late-night exam anxiety',
        isCorrect: false,
        rationale: 'Cognitive reappraisal deliberately reframes stressors using reason.'
      }
    ]
  },
  {
    id: 'mcq-2-5-15',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Exam Trap',
    stem: 'Why does communicating behind a computer screen trigger Online Disinhibition more intensely than sitting face-to-face in a lecture hall?',
    conceptAnchor: 'Mechanism Behind Screen Disinhibition',
    options: [
      {
        id: 'a',
        text: 'Invisibility and missing face cues mute everyday social restraints',
        isCorrect: true,
        rationale: 'Correct. Screen distance removes instant eye contact and real-time social brakes, enabling both candor and hostility.'
      },
      {
        id: 'b',
        text: 'Keyboards slow typing speed enough to amplify conscientious empathy',
        isCorrect: false,
        rationale: 'Screen distance often produces rapid, unedited remarks rather than heightened empathy.'
      },
      {
        id: 'c',
        text: 'Avatars prevent users from forming emotional attachments to communities',
        isCorrect: false,
        rationale: 'Bartle and Belk show avatars foster deep personal attachment.'
      },
      {
        id: 'd',
        text: 'Social platforms delete anonymous replies within fifteen seconds',
        isCorrect: false,
        rationale: 'Digital posts typically persist inside searchable archives.'
      }
    ]
  },
  {
    id: 'mcq-2-5-16',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Foundational',
    stem: 'According to Russell W. Belk’s Extended Self framework, what two psychological roles do digital possessions (playlists, badges, cloud albums) serve?',
    conceptAnchor: 'Belk Digital Possession Roles',
    options: [
      {
        id: 'a',
        text: 'Enforcing statutory privacy laws and deleting public wall posts',
        isCorrect: false,
        rationale: 'Digital artifacts do not automatically enforce privacy locks or erase walls.'
      },
      {
        id: 'b',
        text: 'Suppressing facial emotions and accelerating REM memory cycles',
        isCorrect: false,
        rationale: 'Emotional display suppression and sleep consolidation belong to Modules 3.3.2 and 3.1.'
      },
      {
        id: 'c',
        text: 'Preventing anonymous hostility and capping weekly screen hours',
        isCorrect: false,
        rationale: 'Digital possessions express identity and do not cap online time automatically.'
      },
      {
        id: 'd',
        text: 'Managing others’ impressions and serving as memory markers',
        isCorrect: true,
        rationale: 'Correct. Belk explains that digital possessions shape how others view us while anchoring personal autobiographical memories.'
      }
    ]
  },
  {
    id: 'mcq-2-5-17',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Foundational',
    stem: 'Why does Module 2.5 note that online domains uniquely demand an explicit identification device (username, handle, or login ID) before participation?',
    conceptAnchor: 'Digital Identification Entry',
    options: [
      {
        id: 'a',
        text: 'Because legal citizenship expires once users leave home countries',
        isCorrect: false,
        rationale: 'Jus Sanguinis citizenship stays intact regardless of physical location or digital login.'
      },
      {
        id: 'b',
        text: 'Because digital environments lack immediate face-to-face bodily cues',
        isCorrect: true,
        rationale: 'Correct. Without physical presence, platforms rely on constructed identification markers to establish who is interacting.'
      },
      {
        id: 'c',
        text: 'Because sensory memory holds text handles for over twenty hours',
        isCorrect: false,
        rationale: 'Sensory memory decays within a fraction of a second to roughly two seconds.'
      },
      {
        id: 'd',
        text: 'Because Belk states offline belongings carry zero personal meaning',
        isCorrect: false,
        rationale: 'Belk’s Extended Self spans BOTH material offline possessions and digital artifacts.'
      }
    ]
  },
  {
    id: 'mcq-2-5-18',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Exam Trap',
    stem: 'How does Module 2.5 classify the overall behavioral impact of Online Disinhibition across internet users?',
    conceptAnchor: 'Polarity of Online Disinhibition',
    options: [
      {
        id: 'a',
        text: 'Strictly toxic hostility producing cyberbullying in all forums',
        isCorrect: false,
        rationale: 'Online disinhibition is not exclusively harmful; benign disinhibition fosters helpful candor.'
      },
      {
        id: 'b',
        text: 'Strictly therapeutic openness boosting confidence without risks',
        isCorrect: false,
        rationale: 'Unchecked screen distance also enables flaming, hostility, and harmful oversharing.'
      },
      {
        id: 'c',
        text: 'Two-sided, spanning benign openness and toxic hostility',
        isCorrect: true,
        rationale: 'Correct. Module 2.5 emphasizes both positive (benign candor/support) and negative (toxic bullying/oversharing) effects.'
      },
      {
        id: 'd',
        text: 'Identical to Expressive Suppression inside quiet lecture halls',
        isCorrect: false,
        rationale: 'Disinhibition lowers behavioral restraints, the exact opposite of suppressing expression.'
      }
    ]
  },
  {
    id: 'mcq-2-5-19',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Foundational',
    stem: 'Which symptom appears verbatim among Module 2.5’s 13 Warning Signs of Pathologic Internet Use?',
    conceptAnchor: '13 Warning Signs Exact Criteria',
    options: [
      {
        id: 'a',
        text: 'Distorted sense of elapsed time while engaged online',
        isCorrect: true,
        rationale: 'Correct. Altered time perception, sleep sacrifice, lying about hours, and offline irritability appear directly on the 13-sign list.'
      },
      {
        id: 'b',
        text: 'Increased hippocampal firing while reading PDF textbooks',
        isCorrect: false,
        rationale: 'Hippocampal reverse firing takes place during restorative sleep in Module 3.1.'
      },
      {
        id: 'c',
        text: 'Curating private family photo albums behind password locks',
        isCorrect: false,
        rationale: 'Deliberately securing privacy protects the Private Self rather than signaling pathology.'
      },
      {
        id: 'd',
        text: 'Balancing digital study blocks with pre-internet sports',
        isCorrect: false,
        rationale: 'Dropping pre-internet hobbies—not keeping them—is the warning sign.'
      }
    ]
  },
  {
    id: 'mcq-2-5-20',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    difficulty: 'Foundational',
    stem: 'What enduring identity question does Module 2.5 raise about social media timelines acting as individual and collective memory repositories?',
    conceptAnchor: 'Persistence in Digital Archives',
    options: [
      {
        id: 'a',
        text: 'Whether constitutional elections require paper verification sheets',
        isCorrect: false,
        rationale: 'Election procedures belong to civic governance in Module 2.4.'
      },
      {
        id: 'b',
        text: 'Whether synaptic pruning deletes childhood memories at age twenty',
        isCorrect: false,
        rationale: 'Synaptic pruning optimizes neural pathways rather than explaining digital timelines.'
      },
      {
        id: 'c',
        text: 'Whether Eustress produces identical adrenaline drops as Exhaustion',
        isCorrect: false,
        rationale: 'Stress response trajectories belong to Hans Selye’s GAS model in Module 3.3.3.'
      },
      {
        id: 'd',
        text: 'Whether personal selfhood persists inside archived digital records',
        isCorrect: true,
        rationale: 'Correct. Module 2.5 asks whether our self continues enduring within stored digital memories and collective archives.'
      }
    ]
  },

  // =========================================================================
  // MODULE 3.1 — LEARNING TO BE A BETTER STUDENT (20 QUESTIONS)
  // =========================================================================
  {
    id: 'mcq-3-1-1',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Exam Trap',
    stem: 'In the Atkinson-Shiffrin model, roughly how long can new items survive in Short-Term / Working Memory without ongoing maintenance rehearsal?',
    conceptAnchor: 'Working Memory Duration Window',
    options: [
      {
        id: 'a',
        text: 'Strictly under half a second matching Sensory Memory',
        isCorrect: false,
        rationale: 'Sub-second retention characterizes fleeting Sensory Memory rather than Working Memory.'
      },
      {
        id: 'b',
        text: 'Roughly ten to fifteen seconds (up to one minute)',
        isCorrect: true,
        rationale: 'Correct. Unrehearsed items decay in Working Memory after ~10–15 seconds (and up to 1 minute).'
      },
      {
        id: 'c',
        text: 'Four to six hours prior to overnight slow-wave sleep',
        isCorrect: false,
        rationale: 'Without rehearsal or encoding, Working Memory clears long before bedtime.'
      },
      {
        id: 'd',
        text: 'Permanent retention immediately after highlighting textbook terms',
        isCorrect: false,
        rationale: 'Passive color highlighting does not transfer concepts automatically into Long-Term Memory.'
      }
    ]
  },
  {
    id: 'mcq-3-1-2',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Exam Trap',
    stem: 'According to Module 3.1 neuroimaging findings, what large-scale brain network pattern emerges AFTER sustained skill training and mastery?',
    conceptAnchor: 'Post-Training Neural Network Shift',
    options: [
      {
        id: 'a',
        text: 'Frontoparietal Control and Dorsal Attention drop; Default rises',
        isCorrect: true,
        rationale: 'Correct. Automated skill demands less effortful control (FPN ↓, DAN ↓), allowing Default Network activity to rise (↑).'
      },
      {
        id: 'b',
        text: 'Frontoparietal Control rises sharply while Default Network drops',
        isCorrect: false,
        rationale: 'Backwards: high Frontoparietal Control strain occurs when novices struggle with unfamiliar steps.'
      },
      {
        id: 'c',
        text: 'Dorsal Attention climbs permanently while Myelin gradually thins',
        isCorrect: false,
        rationale: 'Repeated training thickens myelin and reduces continuous attention bottleneck effort.'
      },
      {
        id: 'd',
        text: 'Hippocampal reverse firing silences all Default Network pathways',
        isCorrect: false,
        rationale: 'Hippocampal reverse firing consolidates STM to LTM during sleep rather than erasing networks.'
      }
    ]
  },
  {
    id: 'mcq-3-1-3',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Foundational',
    stem: 'Which exact group of four chemical messengers carries learning signals across the microscopic synaptic cleft in Module 3.1?',
    conceptAnchor: 'Synaptic Neurotransmitters',
    options: [
      {
        id: 'a',
        text: 'Dendrite, Axon, Soma, and Myelin Sheath',
        isCorrect: false,
        rationale: 'Those are physical structural parts of a neuron, not chemical neurotransmitters.'
      },
      {
        id: 'b',
        text: 'Insulin, Cortisol, Melatonin, and Thyroxine',
        isCorrect: false,
        rationale: 'Those are endocrine/metabolic hormones rather than the four synaptic messengers named in Module 3.1.'
      },
      {
        id: 'c',
        text: 'Acetylcholine, Glutamate, Dopamine, and Norepinephrine',
        isCorrect: true,
        rationale: 'Correct. Module 3.1 explicitly identifies these four neurotransmitters driving synaptic transmission.'
      },
      {
        id: 'd',
        text: 'Componential, Experiential, Contextual, and Naturalistic',
        isCorrect: false,
        rationale: 'Those labels belong to Sternberg’s Triarchic and Gardner’s Multiple Intelligence models.'
      }
    ]
  },
  {
    id: 'mcq-3-1-4',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Applied',
    stem: 'Marco performs modestly on isolated multiple-choice drills yet thrives in unpredictable internships by adapting quickly and shaping workplace habits. Which Sternberg intelligence fits?',
    conceptAnchor: 'Sternberg’s Triarchic Theory',
    options: [
      {
        id: 'a',
        text: 'Componential (Analytical) Intelligence',
        isCorrect: false,
        rationale: 'Componential reflects textbook logic, verbal reasoning, and abstract calculation.'
      },
      {
        id: 'b',
        text: 'Experiential (Creative) Intelligence',
        isCorrect: false,
        rationale: 'Experiential governs divergent invention on novel problems rather than practical workplace adaptation.'
      },
      {
        id: 'c',
        text: 'Intrapersonal Multiple Intelligence',
        isCorrect: false,
        rationale: 'Intrapersonal belongs to Howard Gardner’s 8-intelligence framework (self-knowledge).'
      },
      {
        id: 'd',
        text: 'Contextual (Practical) Intelligence',
        isCorrect: true,
        rationale: 'Correct. Contextual intelligence governs street-smart adaptation, shaping, and selecting real-world environments.'
      }
    ]
  },
  {
    id: 'mcq-3-1-5',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Applied',
    stem: 'What biological principle does the "Dense Forest" metaphor illustrate alongside repeated deliberate practice in Module 3.1?',
    conceptAnchor: 'Dense Forest & Myelination Analogy',
    options: [
      {
        id: 'a',
        text: 'Repetition thickens myelin trails, making neural firing faster',
        isCorrect: true,
        rationale: 'Correct. Walking a brushy trail repeatedly flattens weeds just as practice thickens myelin for rapid signaling.'
      },
      {
        id: 'b',
        text: 'Birth neurons multiply tenfold every night without synaptic pruning',
        isCorrect: false,
        rationale: 'The brain begins with ~100B neurons and prunes unused pathways to boost efficiency.'
      },
      {
        id: 'c',
        text: 'Metacognition prevents learners from spotting errors in unfamiliar skills',
        isCorrect: false,
        rationale: 'Metacognition actively monitors comprehension errors so study methods improve.'
      },
      {
        id: 'd',
        text: 'Flow states emerge exclusively when tasks feel trivial and effortless',
        isCorrect: false,
        rationale: 'Flow requires an engaging challenge matched with deep concentration.'
      }
    ]
  },
  {
    id: 'mcq-3-1-6',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Foundational',
    stem: 'According to Ashcraft & Radvansky (2010), what two elements together define Cognition rather than passive exposure?',
    conceptAnchor: 'Cognition vs. Metacognition',
    options: [
      {
        id: 'a',
        text: 'Automatic sensory reflexes and unchanging genetic intelligence scores',
        isCorrect: false,
        rationale: 'Module 3.1 rejects static intelligence views in favor of neuroplastic cognitive processes.'
      },
      {
        id: 'b',
        text: 'Mental processes of remembering/thinking and how they are employed',
        isCorrect: true,
        rationale: 'Correct. Ashcraft & Radvansky define cognition as the complex mental processes AND how individuals employ them.'
      },
      {
        id: 'c',
        text: 'Emotional facial masking and sympathetic fight-or-flight hormones',
        isCorrect: false,
        rationale: 'Facial masking and autonomic hormones belong to Emotion & Stress modules.'
      },
      {
        id: 'd',
        text: 'Extrinsic grade incentives and fixed weekly planner timetables',
        isCorrect: false,
        rationale: 'Timetables and external rewards relate to Module 3.2 goal-setting.'
      }
    ]
  },
  {
    id: 'mcq-3-1-7',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Foundational',
    stem: 'Starting from roughly 100 billion neurons at birth, what lifelong structural process enables adults to reorganize brain circuits after new learning?',
    conceptAnchor: 'Neuroplasticity & Synaptic Pruning',
    options: [
      {
        id: 'a',
        text: 'Cognitive Suppression',
        isCorrect: false,
        rationale: 'Suppression is an emotion regulation tactic from Module 3.3.2.'
      },
      {
        id: 'b',
        text: 'Maintenance Rehearsal',
        isCorrect: false,
        rationale: 'Maintenance rehearsal briefly circulates items inside Working Memory without structural reorganization.'
      },
      {
        id: 'c',
        text: 'Neuroplasticity',
        isCorrect: true,
        rationale: 'Correct. Neuroplasticity is the brain’s lifelong capacity to form interconnections and reorganize following experience.'
      },
      {
        id: 'd',
        text: 'Emotional Disinhibition',
        isCorrect: false,
        rationale: 'Disinhibition refers to lowered online social restraint in Module 2.5.'
      }
    ]
  },
  {
    id: 'mcq-3-1-8',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Applied',
    stem: 'Why does pulling an overnight cramming session before an 8:00 AM exam severely cripple retrieval compared with sleeping 8 hours?',
    conceptAnchor: 'Sleep Consolidation & Reverse Firing',
    options: [
      {
        id: 'a',
        text: 'Sensory Memory shuts down permanently whenever students stay awake past midnight',
        isCorrect: false,
        rationale: 'Sensory receptors still register sights and sounds awake; consolidation into LTM fails.'
      },
      {
        id: 'b',
        text: 'Synaptic pruning deletes all Long-Term Memory archives every twenty-four hours',
        isCorrect: false,
        rationale: 'Synaptic pruning removes unused routes gradually rather than wiping consolidated LTM overnight.'
      },
      {
        id: 'c',
        text: 'Acetylcholine transforms directly into Cortisol during bright laptop reading',
        isCorrect: false,
        rationale: 'Neurotransmitters do not chemically transform into cortisol.'
      },
      {
        id: 'd',
        text: 'Skip-sleep blocks hippocampal reverse firing needed to consolidate STM',
        isCorrect: true,
        rationale: 'Correct. During sleep, reduced neighbor input allows hippocampal reverse firing to recharge and lock STM into LTM.'
      }
    ]
  },
  {
    id: 'mcq-3-1-9',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Exam Trap',
    stem: 'Under Howard Gardner’s Multiple Intelligences, which pair contrasts reading OTHER people’s feelings accurately versus monitoring YOUR OWN inner motives?',
    conceptAnchor: 'Interpersonal vs. Intrapersonal Intelligence',
    options: [
      {
        id: 'a',
        text: 'Interpersonal (others) versus Intrapersonal (self)',
        isCorrect: true,
        rationale: 'Correct. "Inter-" = sensitivity to others’ moods/thoughts; "Intra-" = deep self-understanding.'
      },
      {
        id: 'b',
        text: 'Intrapersonal (others) versus Interpersonal (self)',
        isCorrect: false,
        rationale: 'Inverted prefixes—intra- always points inward toward oneself; inter- points between people.'
      },
      {
        id: 'c',
        text: 'Naturalistic (others) versus Visual-Spatial (self)',
        isCorrect: false,
        rationale: 'Naturalistic reads flora/fauna/patterns; Visual-Spatial perceives 3D geometry.'
      },
      {
        id: 'd',
        text: 'Bodily-Kinesthetic (others) versus Logical-Mathematical (self)',
        isCorrect: false,
        rationale: 'Kinesthetic governs coordinated movement; Logical-Mathematical handles deductive reasoning.'
      }
    ]
  },
  {
    id: 'mcq-3-1-10',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Applied',
    stem: 'Nina pauses mid-chapter, notices her mind wandering, drops passive rereading, and quizzes herself using practice scenarios. Which paired study capability did Nina deploy?',
    conceptAnchor: 'Metacognition & Active Retrieval',
    options: [
      {
        id: 'a',
        text: 'Expressive Suppression paired with Sensory Decay',
        isCorrect: false,
        rationale: 'Suppression hides feelings; Sensory Decay loses raw perceptions.'
      },
      {
        id: 'b',
        text: 'Metacognition paired with Active Encoding/Retrieval',
        isCorrect: true,
        rationale: 'Correct. Monitoring comprehension failures ("thinking about thinking") is Metacognition; self-quizzing strengthens LTM retrieval.'
      },
      {
        id: 'c',
        text: 'Maintenance Rehearsal paired with Passive Highlighting',
        isCorrect: false,
        rationale: 'Nina explicitly abandoned passive rereading for diagnostic self-quizzing.'
      },
      {
        id: 'd',
        text: 'Fixed Intelligence paired with Dorsal Attention Loss',
        isCorrect: false,
        rationale: 'Strategic adjustment demonstrates adaptable learning rather than fixed intelligence.'
      }
    ]
  },
  {
    id: 'mcq-3-1-11',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Foundational',
    stem: 'Which biological sequence accurately traces how one electrochemical learning signal passes from a sending neuron to a receiving neuron?',
    conceptAnchor: 'Synaptic Signal Pathway',
    options: [
      {
        id: 'a',
        text: 'Dendrites to myelin sheath directly into neighboring blood vessels',
        isCorrect: false,
        rationale: 'Signals transmit across synapses onto dendrites, not directly into capillaries.'
      },
      {
        id: 'b',
        text: 'Synapse gap backward through axon terminals toward sensory receptors',
        isCorrect: false,
        rationale: 'Normal impulse conduction travels forward from axon to terminal to synapse to receiving dendrites.'
      },
      {
        id: 'c',
        text: 'Hippocampus directly outward along Default Network skull membranes',
        isCorrect: false,
        rationale: 'Skull membranes do not conduct synaptic neurotransmitters.'
      },
      {
        id: 'd',
        text: 'Axon to axon terminal to synaptic neurotransmitters to dendrites',
        isCorrect: true,
        rationale: 'Correct. Impulses race down the axon, release neurotransmitters at the terminal across the synapse, and bind dendrites.'
      }
    ]
  },
  {
    id: 'mcq-3-1-12',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Foundational',
    stem: 'Which quartet lists the four synaptic neurotransmitters specifically highlighted in Module 3.1’s cellular learning summary?',
    conceptAnchor: 'Four Synaptic Neurotransmitters',
    options: [
      {
        id: 'a',
        text: 'Insulin, cortisol, melatonin, and thyroid hormone',
        isCorrect: false,
        rationale: 'Those function primarily as systemic endocrine hormones rather than the four slide synaptic messengers.'
      },
      {
        id: 'b',
        text: 'Acetylcholine, glutamate, dopamine, and norepinephrine',
        isCorrect: true,
        rationale: 'Correct. Module 3.1 identifies acetylcholine, glutamate, dopamine, and norepinephrine across learning synapses.'
      },
      {
        id: 'c',
        text: 'Clarity, challenge, feedback, and task complexity',
        isCorrect: false,
        rationale: 'Those belong to Locke & Latham’s goal-setting framework in Module 3.2.'
      },
      {
        id: 'd',
        text: 'Epinephrine, oxytocin, prolactin, and hemoglobin',
        isCorrect: false,
        rationale: 'Hemoglobin carries oxygen in red blood cells rather than firing across cortical synapses.'
      }
    ]
  },
  {
    id: 'mcq-3-1-13',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Applied',
    stem: 'You easily recall what witty joke opened lecture without flashcards, yet forget an exact definition when distracted on your phone. Which distinction explains this?',
    conceptAnchor: 'Automatic Processing vs. Selective Attention',
    options: [
      {
        id: 'a',
        text: 'Effortless automatic processing versus deliberate attention encoding',
        isCorrect: true,
        rationale: 'Correct. Vivid social events encode automatically, whereas abstract concepts require focused attention to pass into Long-Term Memory.'
      },
      {
        id: 'b',
        text: 'Naturalistic intelligence versus interpersonal empathy deficits',
        isCorrect: false,
        rationale: 'This memory contrast depends on encoding depth and attention, not intelligence domains.'
      },
      {
        id: 'c',
        text: 'Permanent working memory versus unstable sensory overload limits',
        isCorrect: false,
        rationale: 'Working memory is temporary (~10–15s), whereas Long-Term Memory holds durable records.'
      },
      {
        id: 'd',
        text: 'Complete synaptic pruning versus irreversible myelin breakdown',
        isCorrect: false,
        rationale: 'Phone distractions interrupt initial attention rather than destroying myelin sheaths.'
      }
    ]
  },
  {
    id: 'mcq-3-1-14',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Applied',
    stem: 'An ecology major distinguishes twelve rare reef corals instantly by skeletal texture and habitat zone during field dives. Which Gardner intelligence leads?',
    conceptAnchor: 'Gardner’s 8 Multiple Intelligences',
    options: [
      {
        id: 'a',
        text: 'Intrapersonal Intelligence',
        isCorrect: false,
        rationale: 'Intrapersonal intelligence tracks inward emotions, motives, and self-awareness.'
      },
      {
        id: 'b',
        text: 'Verbal-Linguistic Intelligence',
        isCorrect: false,
        rationale: 'Verbal-Linguistic excels at words, persuasive essays, and storytelling.'
      },
      {
        id: 'c',
        text: 'Interpersonal Intelligence',
        isCorrect: false,
        rationale: 'Interpersonal intelligence reads other humans’ intentions and emotions.'
      },
      {
        id: 'd',
        text: 'Naturalistic Intelligence',
        isCorrect: true,
        rationale: 'Correct. Naturalistic intelligence classifies living organisms, habitats, and ecological patterns accurately.'
      }
    ]
  },
  {
    id: 'mcq-3-1-15',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Exam Trap',
    stem: 'When textbook formulas suddenly fail on a bizarre real-world engineering flaw, which Sternberg Triarchic facet generates novel, divergent breakthroughs?',
    conceptAnchor: 'Sternberg’s Experiential (Creative) Facet',
    options: [
      {
        id: 'a',
        text: 'Componential (Analytical) Intelligence',
        isCorrect: false,
        rationale: 'Componential excels at routine academic logic and standardized test analysis rather than unscripted novelty.'
      },
      {
        id: 'b',
        text: 'Bodily-Kinesthetic Intelligence',
        isCorrect: false,
        rationale: 'Bodily-Kinesthetic is one of Howard Gardner’s 8 intelligences, not Sternberg’s Triarchic triad.'
      },
      {
        id: 'c',
        text: 'Experiential (Creative) Intelligence',
        isCorrect: true,
        rationale: 'Correct. Sternberg’s Experiential branch governs divergent thinking and creative synthesis in novel situations.'
      },
      {
        id: 'd',
        text: 'Maintenance Rehearsal Conditioning',
        isCorrect: false,
        rationale: 'Maintenance rehearsal merely repeats fixed info briefly without inventing novel solutions.'
      }
    ]
  },
  {
    id: 'mcq-3-1-16',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Foundational',
    stem: 'How do Ashcraft and Radavansky (2010) formally define Cognition in Module 3.1?',
    conceptAnchor: 'Cognition Definition (2010)',
    options: [
      {
        id: 'a',
        text: 'Passive storage of sensory pixels inside automatic visual reflexes',
        isCorrect: false,
        rationale: 'Cognition is an active mental array rather than passive pixel storage.'
      },
      {
        id: 'b',
        text: 'Mental processes of remembering, perceiving, thinking, and their use',
        isCorrect: true,
        rationale: 'Correct. Ashcraft & Radavansky emphasize both mental processes (memory, perception, thought) and how individuals deploy them.'
      },
      {
        id: 'c',
        text: 'Innate genetic intelligence fixed before synaptic pruning begins',
        isCorrect: false,
        rationale: 'Module 3.1 highlights neuroplastic adaptation rather than fixed innate limits.'
      },
      {
        id: 'd',
        text: 'Emotional arousal triggered instantly before prefrontal appraisal',
        isCorrect: false,
        rationale: 'Pre-appraisal arousal describes Zajonc/LeDoux in Module 3.3.1.'
      }
    ]
  },
  {
    id: 'mcq-3-1-17',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Foundational',
    stem: 'Approximately how many neurons does a human brain begin with at birth before Synaptic Pruning trims unused connections?',
    conceptAnchor: 'Birth Neuron Baseline',
    options: [
      {
        id: 'a',
        text: 'Approximately 100 thousand neurons',
        isCorrect: false,
        rationale: 'That understates human birth neuron count by six orders of magnitude.'
      },
      {
        id: 'b',
        text: 'Approximately 10 million neurons',
        isCorrect: false,
        rationale: 'Ten million represents only a tiny fraction of baseline cortical neurons.'
      },
      {
        id: 'c',
        text: 'Approximately 100 billion neurons',
        isCorrect: true,
        rationale: 'Correct. Module 3.1 states humans start with roughly 100 billion neurons before pruning unused pathways.'
      },
      {
        id: 'd',
        text: 'Approximately 10 trillion neurons',
        isCorrect: false,
        rationale: 'Trillions describe total synaptic connections rather than individual neurons.'
      }
    ]
  },
  {
    id: 'mcq-3-1-18',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Exam Trap',
    stem: 'Within the Atkinson-Shiffrin Memory Model, how long does raw physical/chemical stimulus info last in Sensory Memory without selective attention?',
    conceptAnchor: 'Sensory Memory Retention Window',
    options: [
      {
        id: 'a',
        text: 'Roughly ten to fifteen full minutes',
        isCorrect: false,
        rationale: 'Sensory echoes vanish almost immediately, far faster than fifteen minutes.'
      },
      {
        id: 'b',
        text: 'Up to twenty-four hours prior to sleep',
        isCorrect: false,
        rationale: 'Multi-hour retention belongs to encoded Long-Term Memory rather than Sensory Memory.'
      },
      {
        id: 'c',
        text: 'Between sixty seconds and five minutes',
        isCorrect: false,
        rationale: 'Even Working Memory typically fades in 10–15 seconds without maintenance rehearsal.'
      },
      {
        id: 'd',
        text: 'Fraction of a second to around two seconds',
        isCorrect: true,
        rationale: 'Correct. Sensory Memory captures fleeting sights and sounds for only a fraction of a second to a couple seconds.'
      }
    ]
  },
  {
    id: 'mcq-3-1-19',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Foundational',
    stem: 'Which contrast separates Metacognition from Flow within Module 3.1’s psychological framework of effective studying?',
    conceptAnchor: 'Metacognition vs. Flow',
    options: [
      {
        id: 'a',
        text: 'Metacognition monitors strategies; Flow is deep immersed enjoyment',
        isCorrect: true,
        rationale: 'Correct. Metacognition is "thinking about thinking" to steer methods; Flow is total engaged absorption in well-matched tasks.'
      },
      {
        id: 'b',
        text: 'Metacognition trims neurons; Flow suppresses all emotional signals',
        isCorrect: false,
        rationale: 'Synaptic pruning is biological, and Flow positively energizes focus rather than suppressing emotion.'
      },
      {
        id: 'c',
        text: 'Metacognition covers 8 intelligences; Flow replaces sleep recovery',
        isCorrect: false,
        rationale: 'Howard Gardner proposed 8 intelligences, and no mental state substitutes for sleep consolidation.'
      },
      {
        id: 'd',
        text: 'Metacognition limits focus to 15 seconds; Flow blocks retrieval',
        isCorrect: false,
        rationale: 'Fifteen seconds describes Working Memory capacity rather than metacognitive planning.'
      }
    ]
  },
  {
    id: 'mcq-3-1-20',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    difficulty: 'Exam Trap',
    stem: 'What exact directional shift occurs across large-scale brain networks once repeated training automates a cognitive skill in Module 3.1?',
    conceptAnchor: 'Training Brain Network Shifts',
    options: [
      {
        id: 'a',
        text: 'Control and dorsal attention networks rise; Default Network drops',
        isCorrect: false,
        rationale: 'Backwards! Effortful control networks become quieter as tasks automate.'
      },
      {
        id: 'b',
        text: 'Control and dorsal attention networks drop; Default Network rises',
        isCorrect: true,
        rationale: 'Correct. Frontoparietal Control and Dorsal Attention activity decreases as mastery frees effort, while Default Network rises.'
      },
      {
        id: 'c',
        text: 'All three cortical networks shut down until reverse sleep firing begins',
        isCorrect: false,
        rationale: 'Waking trained execution shifts network balance rather than shutting down the cortex.'
      },
      {
        id: 'd',
        text: 'Myelin sheaths thin down while amygdala reactivity doubles permanently',
        isCorrect: false,
        rationale: 'Deliberate practice thickens myelin insulation rather than thinning it.'
      }
    ]
  },

  // =========================================================================
  // MODULE 3.2 — SETTING GOALS FOR SUCCESS (20 QUESTIONS)
  // =========================================================================
  {
    id: 'mcq-3-2-1',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Applied',
    stem: 'Which student experience directly illustrates Bandura’s "Social Modeling" source of Self-Efficacy rather than personal mastery or persuasion?',
    conceptAnchor: 'Bandura’s 4 Sources of Self-Efficacy',
    options: [
      {
        id: 'a',
        text: 'Solving five tough statistical proofs independently on the first try',
        isCorrect: false,
        rationale: 'Direct personal success is Mastery Experience—the strongest self-efficacy builder.'
      },
      {
        id: 'b',
        text: 'Hearing an advisor affirm your specific improvement in lab methodology',
        isCorrect: false,
        rationale: 'Credible verbal encouragement from a coach is Social Persuasion.'
      },
      {
        id: 'c',
        text: 'Watching a similar classmate overcome early fails and master lab techniques',
        isCorrect: true,
        rationale: 'Correct. Seeing a relatable peer succeed through effort builds vicarious belief via Social Modeling.'
      },
      {
        id: 'd',
        text: 'Interpreting pre-speech butterflies as energized focus instead of panic',
        isCorrect: false,
        rationale: 'Reinterpreting bodily signals reflects Bandura’s States of Physiology source.'
      }
    ]
  },
  {
    id: 'mcq-3-2-2',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Exam Trap',
    stem: 'Within Carol Dweck’s Mindset framework, how does a Growth Mindset learner respond upon receiving harsh corrective feedback on a graded paper?',
    conceptAnchor: 'Dweck Growth Mindset Feedback Response',
    options: [
      {
        id: 'a',
        text: 'Treats criticism as proof that writing talent is permanently fixed',
        isCorrect: false,
        rationale: 'Seeing setbacks as static proof of limits characterizes Fixed Mindset.'
      },
      {
        id: 'b',
        text: 'Avoids similar courses thereafter so future scores stay visibly high',
        isCorrect: false,
        rationale: 'Dodging challenge to look effortlessly smart is a hallmark Fixed Mindset defense.'
      },
      {
        id: 'c',
        text: 'Dismisses the critique unless paired with generous upfront praise',
        isCorrect: false,
        rationale: 'Needing validation over correction marks Fixed rather than Growth orientation.'
      },
      {
        id: 'd',
        text: 'Uses the critique diagnostically to revise effort and study strategy',
        isCorrect: true,
        rationale: 'Correct. Growth Mindset views abilities as developable and converts feedback into concrete strategy upgrades.'
      }
    ]
  },
  {
    id: 'mcq-3-2-3',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Foundational',
    stem: 'Which set lists all five Goal-Setting Principles formulated by Edwin Locke and Gary Latham?',
    conceptAnchor: 'Locke & Latham’s 5 Principles',
    options: [
      {
        id: 'a',
        text: 'Clarity, Challenge, Commitment, Feedback, and Task Complexity',
        isCorrect: true,
        rationale: 'Correct. Specific challenging goals backed by buy-in, progress checks, and bounded complexity beat vague wishes.'
      },
      {
        id: 'b',
        text: 'Physiological, Safety, Belonging, Esteem, and Self-Actualization',
        isCorrect: false,
        rationale: 'Those five tiers form Abraham Maslow’s Hierarchy of Needs.'
      },
      {
        id: 'c',
        text: 'Action, Goal-Directed, People-Person, Detailed, and Intuition',
        isCorrect: false,
        rationale: 'A-G-P-D names the Work Tendency Inventory profiles from Module 3.3.2.'
      },
      {
        id: 'd',
        text: 'Sensory, Working, Rehearsal, Myelination, and Consolidation',
        isCorrect: false,
        rationale: 'Those elements belong to memory processing in Module 3.1.'
      }
    ]
  },
  {
    id: 'mcq-3-2-4',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Applied',
    stem: 'Which study plan satisfies EVERY criterion in the S.M.A.R.T. framework taught in Module 3.2?',
    conceptAnchor: 'SMART Goal Engineering',
    options: [
      {
        id: 'a',
        text: 'Become an undisputed genius in every psychology course eventually',
        isCorrect: false,
        rationale: 'Lacks specificity, measurability, attainability, and any concrete deadline.'
      },
      {
        id: 'b',
        text: 'Solve 20 Module 3.2 drills Tue/Fri before midterms reaching 85%',
        isCorrect: true,
        rationale: 'Correct. Specific (20 Mod 3.2 drills), Measurable (85% / Tue-Fri), Attainable, Relevant (midterms), Time-bound.'
      },
      {
        id: 'c',
        text: 'Finish reading 150 dense journal articles tonight after midnight shift',
        isCorrect: false,
        rationale: 'Fails Attainable because the workload is physically unrealistic without sleep.'
      },
      {
        id: 'd',
        text: 'Put in extra hours whenever motivation happens to spike next month',
        isCorrect: false,
        rationale: 'Vague "do my best" aim without objective quantity or schedule deadline.'
      }
    ]
  },
  {
    id: 'mcq-3-2-5',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Foundational',
    stem: 'How does Module 3.2 define Motivation and distinguish its "Nature" versus "Nurture" sources?',
    conceptAnchor: 'Motivation: Nature vs. Nurture',
    options: [
      {
        id: 'a',
        text: 'Strict IQ metric separating analytical from creative problem-solvers',
        isCorrect: false,
        rationale: 'That refers to Sternberg’s Triarchic Theory in Module 3.1.'
      },
      {
        id: 'b',
        text: 'Brief startle reflex firing before cognitive threat appraisal occurs',
        isCorrect: false,
        rationale: 'Pre-cognitive startle reflexes belong to Zajonc/LeDoux in Module 3.3.1.'
      },
      {
        id: 'c',
        text: 'Need/desire energizing behavior from biological pushes and learned pulls',
        isCorrect: true,
        rationale: 'Correct. Motivation energizes/directs goal behavior via Nature (biological drives) and Nurture (learned expectations).'
      },
      {
        id: 'd',
        text: 'Facial expression masking employed to conceal frustration in groups',
        isCorrect: false,
        rationale: 'Masking outward emotion defines Expressive Suppression in Module 3.3.2.'
      }
    ]
  },
  {
    id: 'mcq-3-2-6',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Foundational',
    stem: 'In Abraham Maslow’s five-tier Hierarchy of Needs, why do chronic hunger and sleep deprivation repeatedly derail high-level Self-Actualization study goals?',
    conceptAnchor: 'Maslow’s Hierarchy Dynamics',
    options: [
      {
        id: 'a',
        text: 'Self-Actualization sits at the bottom foundational tier below Safety',
        isCorrect: false,
        rationale: 'Inverted—Physiological needs sit at the base while Self-Actualization sits at the top.'
      },
      {
        id: 'b',
        text: 'Esteem needs automatically override breathing and nutrition during finals',
        isCorrect: false,
        rationale: 'Deficit biological survival drives preempt abstract esteem pursuits when starved.'
      },
      {
        id: 'c',
        text: 'Belonging needs forbid independent studying once Safety is satisfied',
        isCorrect: false,
        rationale: 'Social belonging complements rather than forbids independent intellectual growth.'
      },
      {
        id: 'd',
        text: 'Unmet basic Physiological survival needs command priority over growth goals',
        isCorrect: true,
        rationale: 'Correct. Maslow notes that foundational Physiological needs (food, water, sleep) take urgency until minimally met.'
      }
    ]
  },
  {
    id: 'mcq-3-2-7',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Exam Trap',
    stem: 'Two classmates experience identical rapid heartbeats before presenting. One concludes "I’m doomed to choke," while the other thinks "My adrenaline is primed." Which Bandura source differs?',
    conceptAnchor: 'States of Physiology in Self-Efficacy',
    options: [
      {
        id: 'a',
        text: 'States of Physiology (how bodily arousal is interpreted)',
        isCorrect: true,
        rationale: 'Correct. Bandura emphasizes that self-efficacy depends not just on arousal intensity, but how people interpret bodily cues.'
      },
      {
        id: 'b',
        text: 'Social Modeling (comparing grades with peer performers)',
        isCorrect: false,
        rationale: 'No observation of a peer mastering the presentation is occurring here.'
      },
      {
        id: 'c',
        text: 'Social Persuasion (verbal praise from a course instructor)',
        isCorrect: false,
        rationale: 'Both students are interpreting internal physical sensations rather than external coaching.'
      },
      {
        id: 'd',
        text: 'Task Complexity (splitting speeches into shorter slides)',
        isCorrect: false,
        rationale: 'Task Complexity is one of Locke & Latham’s goal principles, not Bandura’s physiological source.'
      }
    ]
  },
  {
    id: 'mcq-3-2-8',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Exam Trap',
    stem: 'How does Albert Bandura’s Self-Efficacy differ technically from general Self-Esteem?',
    conceptAnchor: 'Self-Efficacy vs. Self-Esteem',
    options: [
      {
        id: 'a',
        text: 'Self-Efficacy measures genetic IQ while Self-Esteem tracks grades',
        isCorrect: false,
        rationale: 'Neither construct measures genetic IQ; both are beliefs about capability or worth.'
      },
      {
        id: 'b',
        text: 'Self-Efficacy targets task capability; Self-Esteem evaluates global worth',
        isCorrect: true,
        rationale: 'Correct. Self-Efficacy is task-specific ("Can I solve these calculus problems?"), whereas Self-Esteem reflects broad personal worth.'
      },
      {
        id: 'c',
        text: 'Self-Efficacy remains fixed at birth while Self-Esteem shifts daily',
        isCorrect: false,
        rationale: 'Self-Efficacy is explicitly built and strengthened across Bandura’s four experiences.'
      },
      {
        id: 'd',
        text: 'Self-Efficacy ignores past wins while Self-Esteem relies on mastery',
        isCorrect: false,
        rationale: 'Personal Mastery Experiences are actually the #1 foundation of Self-Efficacy.'
      }
    ]
  },
  {
    id: 'mcq-3-2-9',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Foundational',
    stem: 'In Carol Dweck’s 20-item Mindset Assessment included in Module 3.2, how are Items 1–10 structured relative to Items 11–20?',
    conceptAnchor: 'Dweck 20-Item Mindset Scale',
    options: [
      {
        id: 'a',
        text: 'Items 1–10 assess Sleep Quality; Items 11–20 assess Stress Coping',
        isCorrect: false,
        rationale: 'Sleep symptoms and stress tools belong to Modules 3.1 and 3.3.3.'
      },
      {
        id: 'b',
        text: 'Items 1–10 rate Action Tendencies; Items 11–20 rate Detail Focus',
        isCorrect: false,
        rationale: 'Action and Detailed dimensions belong to the AGPD Work Tendency Inventory.'
      },
      {
        id: 'c',
        text: 'Items 1–10 tap Fixed Mindset; Items 11–20 tap Growth Mindset',
        isCorrect: true,
        rationale: 'Correct. Items 1–10 measure fixed-trait beliefs while Items 11–20 measure malleable growth beliefs.'
      },
      {
        id: 'd',
        text: 'Items 1–10 rank Maslow tiers; Items 11–20 measure Goal Clarity',
        isCorrect: false,
        rationale: 'Dweck’s 20-item scale focuses specifically on Fixed vs. Growth intelligence beliefs.'
      }
    ]
  },
  {
    id: 'mcq-3-2-10',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Foundational',
    stem: 'Which statement combines Bandura’s STRONGEST efficacy builder with Locke & Latham’s empirical warning against vague intentions?',
    conceptAnchor: 'Mastery Experiences & Specific Goals',
    options: [
      {
        id: 'a',
        text: 'Social Persuasion paired with open "do your best" intentions',
        isCorrect: false,
        rationale: 'Locke & Latham explicitly show vague "do your best" goals underperform clear challenging targets.'
      },
      {
        id: 'b',
        text: 'Vicarious observation paired with completely ungraded deadlines',
        isCorrect: false,
        rationale: 'Skipping feedback and deadlines violates Clarity, Feedback, and Time-bound structure.'
      },
      {
        id: 'c',
        text: 'Ignoring physiological strain while aiming for effortless outcomes',
        isCorrect: false,
        rationale: 'High challenge and accurate interpretation of bodily arousal boost goal achievement.'
      },
      {
        id: 'd',
        text: 'Personal Mastery Experiences paired with specific challenging targets',
        isCorrect: true,
        rationale: 'Correct. Succeeding personally builds the strongest Self-Efficacy, and clear challenging goals maximize performance.'
      }
    ]
  },
  {
    id: 'mcq-3-2-11',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Exam Trap',
    stem: 'Why does Carol Dweck warn educators and students against promoting a "false growth mindset" during academic difficulty?',
    conceptAnchor: 'True vs. False Growth Mindset',
    options: [
      {
        id: 'a',
        text: 'Praising raw hours without updating flawed strategies traps learners',
        isCorrect: true,
        rationale: 'Correct. Real Growth Mindset pairs belief in improvement with diagnostic feedback, help-seeking, and refined methods.'
      },
      {
        id: 'b',
        text: 'Items 11–20 on her survey prove intellectual capacity is fixed genetically',
        isCorrect: false,
        rationale: 'Items 11–20 measure endorsement of malleable Growth Mindset beliefs, not genetic immutability.'
      },
      {
        id: 'c',
        text: 'Effort automatically reduces physiological arousal during timed exams',
        isCorrect: false,
        rationale: 'High-challenge goals often elevate focused arousal rather than erasing bodily alertness.'
      },
      {
        id: 'd',
        text: 'Only people scoring highest in Self-Esteem benefit from corrective coaching',
        isCorrect: false,
        rationale: 'Growth-oriented coaching helps struggling students rebuild task capability regardless of starting esteem.'
      }
    ]
  },
  {
    id: 'mcq-3-2-12',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Applied',
    stem: 'Why do Edwin Locke and Gary Latham pair "Challenge" with "Task Complexity" inside their five Goal-Setting Principles?',
    conceptAnchor: 'Balancing Challenge & Task Complexity',
    options: [
      {
        id: 'a',
        text: 'Because complex goals work best when deadlines stay completely undefined',
        isCorrect: false,
        rationale: 'Undefined deadlines weaken clarity and persistence rather than helping complex tasks.'
      },
      {
        id: 'b',
        text: 'Because easy targets always outperform ambitious goals across all tasks',
        isCorrect: false,
        rationale: 'Locke & Latham explicitly show challenging targets outperform easy or vague aims.'
      },
      {
        id: 'c',
        text: 'Because massive goals paralyze execution unless divided into timed steps',
        isCorrect: true,
        rationale: 'Correct. Managing Task Complexity ensures demanding goals stay actionable through structured milestones and reasonable time.'
      },
      {
        id: 'd',
        text: 'Because high complexity replaces any need for regular progress feedback',
        isCorrect: false,
        rationale: 'Complex work actually requires MORE frequent feedback checkpoints to stay on course.'
      }
    ]
  },
  {
    id: 'mcq-3-2-13',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Applied',
    stem: 'A dorm freshman has steady meals, safe housing, and a quiet desk, yet struggles to focus on honors applications due to deep loneliness. Which Maslow tier commands focus?',
    conceptAnchor: 'Maslow’s Middle Deficit Tiers',
    options: [
      {
        id: 'a',
        text: 'Self-Actualization',
        isCorrect: false,
        rationale: 'Self-Actualization sits at the apex once lower belonging and esteem needs stabilize.'
      },
      {
        id: 'b',
        text: 'Physiological Survival',
        isCorrect: false,
        rationale: 'Steady meals and rest already satisfy basic physiological survival.'
      },
      {
        id: 'c',
        text: 'Physical Safety',
        isCorrect: false,
        rationale: 'Safe dorm housing already meets immediate physical security requirements.'
      },
      {
        id: 'd',
        text: 'Love and Belonging',
        isCorrect: true,
        rationale: 'Correct. Once survival and safety hold steady, unmet Love and Belonging pulls motivation strongly.'
      }
    ]
  },
  {
    id: 'mcq-3-2-14',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Foundational',
    stem: 'What primary execution gap does Module 3.2’s "7-Step Plan Your Week" timetable (7:00 AM–8:00 PM blocks) bridge beyond writing SMART aspirations?',
    conceptAnchor: 'Weekly Time Architecture',
    options: [
      {
        id: 'a',
        text: 'Substituting passive maintenance rehearsal for nighttime deep sleep',
        isCorrect: false,
        rationale: 'Healthy schedules preserve sleep blocks rather than replacing them with cramming.'
      },
      {
        id: 'b',
        text: 'Converting abstract targets into recurring, scheduled daily behaviors',
        isCorrect: true,
        rationale: 'Correct. Mapping fixed time slots prevents complex long-term goals from collapsing into vague wishes.'
      },
      {
        id: 'c',
        text: 'Eliminating peer feedback so students never revise initial study targets',
        isCorrect: false,
        rationale: 'Weekly logs actively support Locke & Latham’s feedback principle.'
      },
      {
        id: 'd',
        text: 'Ranking student work tendencies across Action and Detailed traits',
        isCorrect: false,
        rationale: 'AGPD work styles belong to Module 3.3.2 rather than the 7-step weekly planner.'
      }
    ]
  },
  {
    id: 'mcq-3-2-15',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Exam Trap',
    stem: 'Under Bandura’s framework, when does a mentor’s verbal encouragement ("Social Persuasion") build durable Self-Efficacy rather than hollow optimism?',
    conceptAnchor: 'Effective Social Persuasion',
    options: [
      {
        id: 'a',
        text: 'Whenever teachers award identical top grades regardless of mistakes',
        isCorrect: false,
        rationale: 'Empty praise without mastery standards collapses quickly upon harder tests.'
      },
      {
        id: 'b',
        text: 'Whenever feedback compares students harshly against unreachable peers',
        isCorrect: false,
        rationale: 'Discouraging comparisons lower perceived efficacy instead of strengthening it.'
      },
      {
        id: 'c',
        text: 'When credible coaching pairs realistic affirmation with concrete steps',
        isCorrect: true,
        rationale: 'Correct. Believable encouragement works best when paired with workable strategies leading toward real mastery.'
      },
      {
        id: 'd',
        text: 'When mentors promise "just do your best" without numeric milestones',
        isCorrect: false,
        rationale: 'Locke & Latham show vague "do your best" guidance underperforms concrete targets.'
      }
    ]
  },
  {
    id: 'mcq-3-2-16',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Foundational',
    stem: 'How does Module 3.2 formally define a "Goal" at the start of its theoretical overview?',
    conceptAnchor: 'Formal Definition of a Goal',
    options: [
      {
        id: 'a',
        text: 'An unconscious physiological push operating without awareness',
        isCorrect: false,
        rationale: 'Goals are intentional targets rather than unconscious biological reflexes.'
      },
      {
        id: 'b',
        text: 'A broad emotional impression measuring overall self-worth',
        isCorrect: false,
        rationale: 'Global self-worth evaluation defines general Self-Esteem.'
      },
      {
        id: 'c',
        text: 'A target directing behavior toward an outcome within a timeframe',
        isCorrect: true,
        rationale: 'Correct. Module 3.2 defines a goal as a clear target guiding directed action over a defined timeframe.'
      },
      {
        id: 'd',
        text: 'A genetic ceiling determining fixed mathematical aptitude',
        isCorrect: false,
        rationale: 'Viewing capacity as static describes Dweck’s Fixed Mindset belief.'
      }
    ]
  },
  {
    id: 'mcq-3-2-17',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Foundational',
    stem: 'Which formulation states Albert Bandura’s (1994) textbook definition of Self-Efficacy accurately?',
    conceptAnchor: 'Bandura (1994) Self-Efficacy Definition',
    options: [
      {
        id: 'a',
        text: 'Beliefs in capabilities to control functioning and life events',
        isCorrect: true,
        rationale: 'Correct. Bandura (1994) defines Self-Efficacy as people’s beliefs about their capabilities to exercise control over their functioning and events.'
      },
      {
        id: 'b',
        text: 'Vague optimism guaranteeing straight-A grades without study plans',
        isCorrect: false,
        rationale: 'Self-Efficacy fuels effort and strategic persistence rather than magical guarantees.'
      },
      {
        id: 'c',
        text: 'Suppression of anxious facial cues before public presentations',
        isCorrect: false,
        rationale: 'Masking facial expressions is Expressive Suppression in Module 3.3.2.'
      },
      {
        id: 'd',
        text: 'Habitual attribution of every setback to immutable brain traits',
        isCorrect: false,
        rationale: 'Fixed trait attribution describes Fixed Mindset rather than high Self-Efficacy.'
      }
    ]
  },
  {
    id: 'mcq-3-2-18',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Foundational',
    stem: 'Which quartet lists all four Sources of Self-Efficacy specified in Albert Bandura’s theory?',
    conceptAnchor: 'Complete 4 Bandura Sources',
    options: [
      {
        id: 'a',
        text: 'Clarity, Challenge, Commitment, and Regular Feedback',
        isCorrect: false,
        rationale: 'Those four items belong to Locke & Latham’s Goal-Setting Principles.'
      },
      {
        id: 'b',
        text: 'Physiological, Safety, Belonging, and Self-Actualization',
        isCorrect: false,
        rationale: 'Those tiers form Abraham Maslow’s Hierarchy of Needs.'
      },
      {
        id: 'c',
        text: 'Action, Goal-Directed, People-Person, and Detailed Styles',
        isCorrect: false,
        rationale: 'A-G-P-D names the Work Tendency Inventory from Module 3.3.2.'
      },
      {
        id: 'd',
        text: 'Mastery, social modeling, persuasion, and physiological states',
        isCorrect: true,
        rationale: 'Correct. Mastery Experiences, Social Modeling, Social Persuasion, and States of Physiology are Bandura’s 4 sources.'
      }
    ]
  },
  {
    id: 'mcq-3-2-19',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Foundational',
    stem: 'Which exact five-word expansion corresponds to the S.M.A.R.T. goal rubric taught in Module 3.2?',
    conceptAnchor: 'SMART Acronym Expansion',
    options: [
      {
        id: 'a',
        text: 'Simple, Motivating, Ambitious, Rapid, and Theoretical',
        isCorrect: false,
        rationale: 'Theoretical and rapid miss measurable, feasible, and deadline requirements.'
      },
      {
        id: 'b',
        text: 'Specific, Measurable, Attainable, Relevant, and Time-bound',
        isCorrect: true,
        rationale: 'Correct. S.M.A.R.T. stands for Specific, Measurable, Attainable, Relevant, and Time-bound.'
      },
      {
        id: 'c',
        text: 'Strategic, Meaningful, Adaptive, Resilient, and Tested',
        isCorrect: false,
        rationale: 'Those alternate adjectives replace the standard Attainable and Time-bound criteria.'
      },
      {
        id: 'd',
        text: 'Structured, Mental, Autonomous, Realistic, and Timed',
        isCorrect: false,
        rationale: 'Standard coursework uses Specific, Measurable, Attainable, Relevant, and Time-bound.'
      }
    ]
  },
  {
    id: 'mcq-3-2-20',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    difficulty: 'Foundational',
    stem: 'Which progression correctly orders Abraham Maslow’s five Hierarchy of Needs tiers strictly from foundational base to top?',
    conceptAnchor: 'Maslow’s 5-Tier Exact Order',
    options: [
      {
        id: 'a',
        text: 'Safety, Physiological, Esteem, Love & Belonging, Actualization',
        isCorrect: false,
        rationale: 'Physiological survival forms the base below Safety, and Belonging sits below Esteem.'
      },
      {
        id: 'b',
        text: 'Physiological, Love & Belonging, Safety, Actualization, Esteem',
        isCorrect: false,
        rationale: 'Safety follows Physiological, and Self-Actualization sits above Esteem at the apex.'
      },
      {
        id: 'c',
        text: 'Physiological, Safety, Love & Belonging, Esteem, Self-Actualization',
        isCorrect: true,
        rationale: 'Correct. Maslow moves bottom-up from Physiological -> Safety -> Love & Belonging -> Esteem -> Self-Actualization.'
      },
      {
        id: 'd',
        text: 'Esteem, Safety, Physiological, Actualization, Love & Belonging',
        isCorrect: false,
        rationale: 'Deficit survival tiers always anchor the pyramid below growth tiers.'
      }
    ]
  },

  // =========================================================================
  // MODULE 3.3.1 — EMOTIONS: COMPONENTS, THEORIES & FUNCTIONS (20 QUESTIONS)
  // =========================================================================
  {
    id: 'mcq-3-3-1-1',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Foundational',
    stem: 'How do Moods differ fundamentally from Emotions across duration, intensity, and triggering cause?',
    conceptAnchor: 'Emotion vs. Feeling vs. Mood',
    options: [
      {
        id: 'a',
        text: 'Moods are milder, lasting states; emotions are intense, brief surges',
        isCorrect: true,
        rationale: 'Correct. Emotions flare briefly upon specific triggers; Moods color overall disposition over extended hours or days.'
      },
      {
        id: 'b',
        text: 'Moods spike sharply on sudden alarms; emotions drift across weeks',
        isCorrect: false,
        rationale: 'Inverted—Emotions are intense short bursts while Moods linger mildly.'
      },
      {
        id: 'c',
        text: 'Moods involve pure rational thought with zero influence from sleep',
        isCorrect: false,
        rationale: 'Sleep quality, physical health, and environment strongly shape baseline moods.'
      },
      {
        id: 'd',
        text: 'Moods dictate acute shouting while emotions reflect lifelong traits',
        isCorrect: false,
        rationale: 'Acute shouting belongs to Behavioral Expression during intense Emotions, not low-intensity moods.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-2',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Applied',
    stem: 'Onstage with racing pulse and damp palms, you see a cheering audience and conclude "I am thrilled!" Which theory explains how general arousal becomes excitement?',
    conceptAnchor: 'Schachter-Singer Two-Factor Theory',
    options: [
      {
        id: 'a',
        text: 'Cannon-Bard Theory',
        isCorrect: false,
        rationale: 'Cannon-Bard argues simultaneous autonomic arousal and conscious feeling without context re-labeling.'
      },
      {
        id: 'b',
        text: 'Schachter-Singer Two-Factor Theory',
        isCorrect: true,
        rationale: 'Correct. Specific emotion arises from nonspecific physiological arousal (Factor 1) plus a conscious cognitive label (Factor 2).'
      },
      {
        id: 'c',
        text: 'James-Lange Theory',
        isCorrect: false,
        rationale: 'James-Lange ties distinct bodily patterns directly to fixed emotions without interpretive context checks.'
      },
      {
        id: 'd',
        text: 'Zajonc Low-Road Theory',
        isCorrect: false,
        rationale: 'Zajonc emphasizes instantaneous reactions occurring prior to conscious cognitive labeling.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-3',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Exam Trap',
    stem: 'According to Slide 11’s detailed comparison table, how do Zajonc/LeDoux and Richard Lazarus contrast when hearing a sudden snap in a dark forest?',
    conceptAnchor: 'Zajonc/LeDoux vs. Lazarus (Slide 11)',
    options: [
      {
        id: 'a',
        text: 'Zajonc: appraisal precedes fear | Lazarus: body precedes awareness',
        isCorrect: false,
        rationale: 'Body-before-awareness describes James-Lange, and appraisal-first belongs to Lazarus.'
      },
      {
        id: 'b',
        text: 'Zajonc: thalamus splits signals | Lazarus: arousal needs context labels',
        isCorrect: false,
        rationale: 'Those reflect Cannon-Bard and Schachter-Singer rather than Zajonc vs. Lazarus.'
      },
      {
        id: 'c',
        text: 'Zajonc: instant reaction precedes thought | Lazarus: appraisal defines fear',
        isCorrect: true,
        rationale: 'Correct. Slide 11 presents standard psychology: Zajonc/LeDoux = instant pre-appraisal reaction; Lazarus = cognitive appraisal.'
      },
      {
        id: 'd',
        text: 'Zajonc: moods dictate appraisal | Lazarus: suppression stops fear',
        isCorrect: false,
        rationale: 'Suppression belongs to Module 3.3.2 emotion regulation.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-4',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Foundational',
    stem: 'Which four elements together comprise the 4 Components of Emotion taught in Module 3.3.1?',
    conceptAnchor: '4 Components of Emotion',
    options: [
      {
        id: 'a',
        text: 'Alarm Reaction, Sustained Resistance, Immune Exhaustion, and Baseline Recovery',
        isCorrect: false,
        rationale: 'Those describe Selye’s General Adaptation Syndrome in stress biology.'
      },
      {
        id: 'b',
        text: 'Sensory Registration, Working Memory Buffer, Rehearsal Loop, and Long-Term Store',
        isCorrect: false,
        rationale: 'Those belong to Atkinson-Shiffrin memory stages in Module 3.1.'
      },
      {
        id: 'c',
        text: 'Personal Self-Awareness, Self-Management, Social Awareness, and Relationship Skill',
        isCorrect: false,
        rationale: 'Those name Goleman’s Emotional Intelligence pillars in Module 3.3.2.'
      },
      {
        id: 'd',
        text: 'Physiological Arousal, Cognitive Appraisal, Behavioral Expression, Subjective Experience',
        isCorrect: true,
        rationale: 'Correct. Body shifts, meaning interpretation, outward facial/vocal display, and inner felt quality.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-5',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Foundational',
    stem: 'Which component of emotion specifically captures how internal emotion shows outwardly via facial expressions, vocal tone, posture, and actions?',
    conceptAnchor: 'Behavioral Expression Component',
    options: [
      {
        id: 'a',
        text: 'Behavioral Expression',
        isCorrect: true,
        rationale: 'Correct. Behavioral Expression covers observable actions, facial expressions, voice shifts, and body language.'
      },
      {
        id: 'b',
        text: 'Subjective Experience',
        isCorrect: false,
        rationale: 'Subjective Experience is the private, invisible inner quality felt by the person.'
      },
      {
        id: 'c',
        text: 'Cognitive Appraisal',
        isCorrect: false,
        rationale: 'Cognitive Appraisal evaluates what the stimulus means mentally rather than expressing it outwardly.'
      },
      {
        id: 'd',
        text: 'Physiological Arousal',
        isCorrect: false,
        rationale: 'Physiological Arousal refers to internal autonomic shifts like heart rate, sweating, and pupil dilation.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-6',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Exam Trap',
    stem: 'According to the James-Lange Theory of Emotion, what exact causal order happens when you encounter a barking stray dog?',
    conceptAnchor: 'James-Lange Causal Sequence',
    options: [
      {
        id: 'a',
        text: 'Conscious fear appears first, then causes muscles to run away',
        isCorrect: false,
        rationale: 'That reverses James-Lange—common sense assumes feeling comes first, which James-Lange rejects.'
      },
      {
        id: 'b',
        text: 'Bodily arousal occurs first; noticing those changes creates fear',
        isCorrect: true,
        rationale: 'Correct. James-Lange holds that we perceive autonomic/physical changes first ("my heart races -> therefore I am afraid").'
      },
      {
        id: 'c',
        text: 'Thalamus triggers bodily running and conscious fear simultaneously',
        isCorrect: false,
        rationale: 'Simultaneous parallel signaling defines Cannon-Bard Theory.'
      },
      {
        id: 'd',
        text: 'A cognitive context label turns neutral sweating into specific fear',
        isCorrect: false,
        rationale: 'Adding a conscious cognitive label to nonspecific arousal defines Schachter-Singer.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-7',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Applied',
    stem: 'How does the Cannon-Bard Theory directly challenge the causal sequence proposed by James-Lange?',
    conceptAnchor: 'Cannon-Bard Simultaneous Signaling',
    options: [
      {
        id: 'a',
        text: 'By arguing that feelings appear only hours later as background moods',
        isCorrect: false,
        rationale: 'Acute emotional triggers produce rapid reactions rather than delayed low-intensity moods.'
      },
      {
        id: 'b',
        text: 'By proving facial expressions cause autonomic changes in every case',
        isCorrect: false,
        rationale: 'Saying physical feedback causes emotion aligns closer to James-Lange.'
      },
      {
        id: 'c',
        text: 'By proposing that arousal and subjective emotion fire simultaneously',
        isCorrect: true,
        rationale: 'Correct. Cannon-Bard states brain pathways trigger sympathetic arousal and conscious feeling independently at the same time.'
      },
      {
        id: 'd',
        text: 'By insisting all fear disappears without explicit linguistic labeling',
        isCorrect: false,
        rationale: 'Cognitive context labeling is Schachter-Singer’s hallmark.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-8',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Exam Trap',
    stem: 'After tripping onstage, a student feels an immediate flash of heat and embarrassment (State A), then replays the memory all evening nursing bruised pride (State B). Classify both:',
    conceptAnchor: 'Emotion vs. Feeling Distinction',
    options: [
      {
        id: 'a',
        text: 'State A is Mood; State B is Emotion',
        isCorrect: false,
        rationale: 'Moods lack a sharp single trigger; tripping onstage triggered an immediate acute emotion.'
      },
      {
        id: 'b',
        text: 'State A is Feeling; State B is Physiology',
        isCorrect: false,
        rationale: 'Replaying personal interpretations over hours is a Feeling, not raw physiology.'
      },
      {
        id: 'c',
        text: 'State A is Appraisal; State B is Eustress',
        isCorrect: false,
        rationale: 'Eustress refers to positive growth demands in Module 3.3.3.'
      },
      {
        id: 'd',
        text: 'State A is Emotion; State B is Feeling',
        isCorrect: true,
        rationale: 'Correct. Emotions spark sharply upon triggers; Feelings are conscious subjective experiences shaped by lingering personal memories.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-9',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Foundational',
    stem: 'Which option names two of the six adaptive Functions of Emotions emphasized on Slide 13 alongside Survival and Communication?',
    conceptAnchor: '6 Functions of Emotions',
    options: [
      {
        id: 'a',
        text: 'Decision-Making and Adaptation',
        isCorrect: true,
        rationale: 'Correct. The 6 functions are Survival, Decision-Making, Communication, Relationship-Building, Motivation & Action, and Adaptation.'
      },
      {
        id: 'b',
        text: 'Suppression and Rumination',
        isCorrect: false,
        rationale: 'Suppression and Rumination are emotion-regulation strategies (and maladaptive when overused), not core functions.'
      },
      {
        id: 'c',
        text: 'Naturalization and Decentralization',
        isCorrect: false,
        rationale: 'Those belong to political citizenship and governance in Module 2.4.'
      },
      {
        id: 'd',
        text: 'Consolidation and Myelination',
        isCorrect: false,
        rationale: 'Those describe biological memory mechanics in Module 3.1.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-10',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Foundational',
    stem: 'What central perspective summarizes Module 3.3.1’s core attitude toward uncomfortable feelings like anxiety, guilt, or anger?',
    conceptAnchor: 'Emotions as Adaptive Signals',
    options: [
      {
        id: 'a',
        text: 'Unpleasant emotions are cognitive bugs that mature adults eliminate entirely',
        isCorrect: false,
        rationale: 'Trying to erase unpleasant emotions entirely contradicts their adaptive signal role.'
      },
      {
        id: 'b',
        text: 'Emotions are meaningful signals to understand rather than errors to erase',
        isCorrect: true,
        rationale: 'Correct. Matches the core principle: "Emotions are not problems to remove, but signals to understand."'
      },
      {
        id: 'c',
        text: 'Emotions disrupt survival unless completely suppressed prior to decisions',
        isCorrect: false,
        rationale: 'Emotions aid rapid survival and decision-making rather than always harming them.'
      },
      {
        id: 'd',
        text: 'Positive moods require suppressing every mild trace of fear or sadness',
        isCorrect: false,
        rationale: 'Chronic suppression elevates internal stress rather than generating healthy mood.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-11',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Foundational',
    stem: 'During an unexpected grade release, tearing up in the hallway versus feeling a heavy private hollowness inside separates which two emotional components?',
    conceptAnchor: 'Behavioral Expression vs. Subjective Experience',
    options: [
      {
        id: 'a',
        text: 'Cognitive Appraisal versus Sympathetic Arousal',
        isCorrect: false,
        rationale: 'Neither tearing up nor private felt tone measures mental threat interpretation directly.'
      },
      {
        id: 'b',
        text: 'Behavioral Expression versus Subjective Experience',
        isCorrect: true,
        rationale: 'Correct. Crying is outward Behavioral Expression; the inward felt heaviness is private Subjective Experience.'
      },
      {
        id: 'c',
        text: 'James-Lange Sequence versus Cannon-Bard Timing',
        isCorrect: false,
        rationale: 'Those label competing causal theories rather than structural components.'
      },
      {
        id: 'd',
        text: 'Primary Motivation versus Parasympathetic Recovery',
        isCorrect: false,
        rationale: 'Motivation is a functional outcome rather than the crying/inner feeling pairing.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-12',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Applied',
    stem: 'Why can a feeling like lingering embarrassment persist quietly for hours after the initial five-second emotional flush has already faded?',
    conceptAnchor: 'How Feelings Extend Emotions',
    options: [
      {
        id: 'a',
        text: 'Because Feelings fire purely inside autonomic reflexes without cortex input',
        isCorrect: false,
        rationale: 'Autonomic reflexes explain brief rapid reactions rather than extended reflective feelings.'
      },
      {
        id: 'b',
        text: 'Because Moods erase all personal memories tied to specific social triggers',
        isCorrect: false,
        rationale: 'Feelings remain specifically anchored to your interpretation of the event.'
      },
      {
        id: 'c',
        text: 'Because Feelings trigger only after sleeping through reverse hippocampal cycles',
        isCorrect: false,
        rationale: 'Reflective feelings form immediately as conscious appraisal weaves memories around the event.'
      },
      {
        id: 'd',
        text: 'Because Feelings layer personal beliefs and memories onto brief emotions',
        isCorrect: true,
        rationale: 'Correct. Feelings are conscious subjective interpretations colored by memory and values, outlasting initial spikes.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-13',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Applied',
    stem: 'Before signing an unfamiliar lease, Mia feels sudden uneasy tension urging her to inspect fine print—uncovering a hidden penalty. Which emotion function acted?',
    conceptAnchor: '6 Adaptive Functions of Emotions',
    options: [
      {
        id: 'a',
        text: 'Social Display Suppression',
        isCorrect: false,
        rationale: 'Mia listened to an internal warning signal rather than hiding facial feelings.'
      },
      {
        id: 'b',
        text: 'Risk-Guided Decision-Making',
        isCorrect: true,
        rationale: 'Correct. Module 3.3.1 lists Decision-Making among the 6 functions: emotional cues flag risks during practical choices.'
      },
      {
        id: 'c',
        text: 'Covert Mental Rumination',
        isCorrect: false,
        rationale: 'Rumination loops unproductively over past distress instead of solving a concrete check.'
      },
      {
        id: 'd',
        text: 'Passive Conflict Avoidance',
        isCorrect: false,
        rationale: 'Inspecting the contract thoroughly demonstrates proactive judgment rather than avoidance.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-14',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Exam Trap',
    stem: 'What exact causal step separates Cannon-Bard Theory from Schachter-Singer’s Two-Factor Theory when your heart pounds at a noisy intersection?',
    conceptAnchor: 'Cannon-Bard vs. Schachter-Singer',
    options: [
      {
        id: 'a',
        text: 'Cannon-Bard triggers emotion directly; Schachter-Singer adds labeling',
        isCorrect: true,
        rationale: 'Correct. Cannon-Bard sends simultaneous body and feeling signals; Schachter-Singer requires labeling why arousal arose.'
      },
      {
        id: 'b',
        text: 'Cannon-Bard delays bodily reaction; Schachter-Singer skips cortex appraisal',
        isCorrect: false,
        rationale: 'Schachter-Singer specifically requires conscious cognitive labeling to identify the emotion.'
      },
      {
        id: 'c',
        text: 'Cannon-Bard rejects brain involvement; Schachter-Singer ignores heart rate',
        isCorrect: false,
        rationale: 'Both models involve brain pathways and physiological arousal in different causal arrangements.'
      },
      {
        id: 'd',
        text: 'Cannon-Bard applies to positive joy; Schachter-Singer strictly to panic',
        isCorrect: false,
        rationale: 'Both theories explain positive and negative emotional experiences equally.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-15',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Exam Trap',
    stem: 'According to Slide 11’s authoritative two-column comparison in Module 3.3.1, how do Zajonc/LeDoux and Richard Lazarus actually differ?',
    conceptAnchor: 'Reconciling Slide 11 Zajonc/LeDoux vs. Lazarus',
    options: [
      {
        id: 'a',
        text: 'Zajonc/LeDoux require slow written reflection; Lazarus fires subconsciously',
        isCorrect: false,
        rationale: 'That inverts the Slide 11 comparison (matching the Slide 12 typo trap).'
      },
      {
        id: 'b',
        text: 'Both theorists insist emotions appear only after three-second verbal analysis',
        isCorrect: false,
        rationale: 'Zajonc and LeDoux specifically demonstrate instant reactions before conscious thought.'
      },
      {
        id: 'c',
        text: 'Zajonc/LeDoux: instant pre-appraisal; Lazarus: appraisal shapes feeling',
        isCorrect: true,
        rationale: 'Correct. Slide 11 correctly pairs Zajonc/LeDoux with instant pre-appraisal emotion and Lazarus with "is it dangerous?" appraisal.'
      },
      {
        id: 'd',
        text: 'Zajonc/LeDoux reject survival reflexes; Lazarus ignores personal meaning',
        isCorrect: false,
        rationale: 'Zajonc/LeDoux highlight rapid survival shortcuts, while Lazarus centers personal danger/safety meaning.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-16',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Foundational',
    stem: 'Which foundational course maxim captures the core perspective on emotions presented at the opening of Module 3.3.1?',
    conceptAnchor: 'Core Emotion Maxim',
    options: [
      {
        id: 'a',
        text: 'Emotions disrupt logic and must be erased through suppression',
        isCorrect: false,
        rationale: 'Suppression masks outward reactions while undermining physical balance.'
      },
      {
        id: 'b',
        text: 'Emotions arise exclusively after extended slow deliberation',
        isCorrect: false,
        rationale: 'Zajonc and LeDoux demonstrate rapid emotional reactions preceding conscious thought.'
      },
      {
        id: 'c',
        text: 'Emotions and moods share identical duration and causes',
        isCorrect: false,
        rationale: 'Emotions are intense and brief; moods are mild and sustained.'
      },
      {
        id: 'd',
        text: 'Emotions are not problems to remove, but signals to understand',
        isCorrect: true,
        rationale: 'Correct. Emotions act as informative adaptive signals guiding survival, decisions, and social connection.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-17',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Exam Trap',
    stem: 'Which ordering ranks Emotions, Feelings, and Moods strictly from SHORTEST / MOST INTENSE to LONGEST / MILDEST?',
    conceptAnchor: 'Intensity & Duration Spectrum',
    options: [
      {
        id: 'a',
        text: 'Moods, followed by Feelings, followed by Emotions',
        isCorrect: false,
        rationale: 'Backwards: Moods last longest at low intensity while Emotions spike briefest and strongest.'
      },
      {
        id: 'b',
        text: 'Emotions, followed by Feelings, followed by Moods',
        isCorrect: true,
        rationale: 'Correct. Emotions flare briefly and intensely; Feelings linger via interpretation; Moods color hours or days.'
      },
      {
        id: 'c',
        text: 'Feelings, followed by Moods, followed by Emotions',
        isCorrect: false,
        rationale: 'Emotions trigger before reflective Feelings and out-spike diffuse Moods.'
      },
      {
        id: 'd',
        text: 'Emotions, followed by Moods, followed by Feelings',
        isCorrect: false,
        rationale: 'Moods persist longer as background states than discrete event-tied Feelings.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-18',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Foundational',
    stem: 'Which causal sequence accurately represents the classical James-Lange Theory of Emotion?',
    conceptAnchor: 'James-Lange Exact Sequence',
    options: [
      {
        id: 'a',
        text: 'Stimulus to bodily change to awareness of arousal to emotion',
        isCorrect: true,
        rationale: 'Correct. James-Lange proposes bodily changes occur first, and perceiving those changes creates the felt emotion.'
      },
      {
        id: 'b',
        text: 'Stimulus to simultaneous emotional feeling and bodily arousal',
        isCorrect: false,
        rationale: 'Simultaneous parallel output characterizes Cannon-Bard Theory.'
      },
      {
        id: 'c',
        text: 'Stimulus to general arousal plus cognitive context label to emotion',
        isCorrect: false,
        rationale: 'Adding a conscious cognitive label to general arousal defines Schachter-Singer.'
      },
      {
        id: 'd',
        text: 'Stimulus to conscious threat verdict prior to any physical response',
        isCorrect: false,
        rationale: 'Appraisal-first causation describes Richard Lazarus rather than James-Lange.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-19',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Foundational',
    stem: 'Which quartet names all four interacting Components of Emotion detailed in Module 3.3.1?',
    conceptAnchor: 'Four Emotion Components',
    options: [
      {
        id: 'a',
        text: 'Survival, Communication, Adaptation, and Decision-Making',
        isCorrect: false,
        rationale: 'Those four items are Functions of emotions rather than internal structural components.'
      },
      {
        id: 'b',
        text: 'Sensory Input, Rehearsal, Myelination, and Long-Term Recall',
        isCorrect: false,
        rationale: 'Those belong to memory consolidation in Module 3.1.'
      },
      {
        id: 'c',
        text: 'Arousal, appraisal, behavioral expression, and subjective tone',
        isCorrect: true,
        rationale: 'Correct. Every emotional episode involves Physiological Arousal, Cognitive Appraisal, Behavioral Expression, and Subjective Experience.'
      },
      {
        id: 'd',
        text: 'Alarm shock, prolonged resistance, exhaustion, and recovery',
        isCorrect: false,
        rationale: 'Those describe Hans Selye’s General Adaptation Syndrome phases in Module 3.3.3.'
      }
    ]
  },
  {
    id: 'mcq-3-3-1-20',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    difficulty: 'Foundational',
    stem: 'Alongside Survival, Decision-Making, Communication, and Motivation & Action, which pair completes Module 3.3.1’s six Functions of Emotions?',
    conceptAnchor: 'Six Emotion Functions Complete List',
    options: [
      {
        id: 'a',
        text: 'Rumination and Display Suppression',
        isCorrect: false,
        rationale: 'Both are regulation concepts from Module 3.3.2 rather than adaptive functions in 3.3.1.'
      },
      {
        id: 'b',
        text: 'Synaptic Pruning and Naturalization',
        isCorrect: false,
        rationale: 'Those concepts come from neurobiology (3.1) and constitutional law (2.4).'
      },
      {
        id: 'c',
        text: 'Sensory Decay and Fixed Mindset Bias',
        isCorrect: false,
        rationale: 'Sensory decay and fixed mindset belong to Modules 3.1 and 3.2.'
      },
      {
        id: 'd',
        text: 'Relationship-Building and Adaptation',
        isCorrect: true,
        rationale: 'Correct. The 6 functions are Survival, Decision-Making, Communication, Relationship-Building, Motivation & Action, and Adaptation.'
      }
    ]
  },

  // =========================================================================
  // MODULE 3.3.2 — EMOTIONAL INTELLIGENCE & REGULATION (20 QUESTIONS)
  // =========================================================================
  {
    id: 'mcq-3-3-2-1',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Exam Trap',
    stem: 'Which comparison accurately contrasts Cognitive Reappraisal with Expressive Suppression in Module 3.3.2?',
    conceptAnchor: 'Cognitive Reappraisal vs. Suppression',
    options: [
      {
        id: 'a',
        text: 'Reappraisal hides tears late; Suppression reframes triggers early',
        isCorrect: false,
        rationale: 'Backwards: Reappraisal reframes meaning early; Suppression hides outward display late.'
      },
      {
        id: 'b',
        text: 'Reappraisal deletes memories; Suppression accelerates parasympathetic calm',
        isCorrect: false,
        rationale: 'Suppression leaves internal sympathetic strain elevated behind a calm mask.'
      },
      {
        id: 'c',
        text: 'Reappraisal reframes triggers early; Suppression masks display late',
        isCorrect: true,
        rationale: 'Correct. Reappraisal alters emotional meaning before escalation, while Suppression masks outward signs later.'
      },
      {
        id: 'd',
        text: 'Reappraisal avoids reflection; Suppression encourages heated venting',
        isCorrect: false,
        rationale: 'Venting displays anger openly, the opposite of masking expression.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-2',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Applied',
    stem: 'At the start of a capstone project, Carla insists on verifying every rubric weight, margin rule, and citation format before drafting a slide. Which AGPD tendency leads?',
    conceptAnchor: 'AGPD Work Tendency Inventory',
    options: [
      {
        id: 'a',
        text: 'Action (A)',
        isCorrect: false,
        rationale: 'Action types dive straight into production before reviewing comprehensive specifications.'
      },
      {
        id: 'b',
        text: 'People-Person (P)',
        isCorrect: false,
        rationale: 'People-Persons check team mood, rapport, and interpersonal comfort first.'
      },
      {
        id: 'c',
        text: 'Goal-Directed (G)',
        isCorrect: false,
        rationale: 'Goal-Directed types lock onto big-picture targets and deadlines rather than granular formatting rules.'
      },
      {
        id: 'd',
        text: 'Detailed (D)',
        isCorrect: true,
        rationale: 'Correct. Detailed tendencies demand complete facts, structure, and precise guidelines prior to execution.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-3',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Exam Trap',
    stem: 'Which pair lists one ADAPTIVE Covert/Cognitive strategy alongside one ADAPTIVE Overt/Behavioral strategy from Module 3.3.2?',
    conceptAnchor: 'Covert vs. Overt Regulation Matrix',
    options: [
      {
        id: 'a',
        text: 'Covert: Acceptance | Overt: Exercise',
        isCorrect: true,
        rationale: 'Correct. Acceptance regulates inside thought (Covert), and Exercise is an active healthy behavior (Overt).'
      },
      {
        id: 'b',
        text: 'Covert: Rumination | Overt: Substance Abuse',
        isCorrect: false,
        rationale: 'Although categories align, BOTH Rumination and Substance Abuse are unhealthy traps.'
      },
      {
        id: 'c',
        text: 'Covert: Exercise | Overt: Acceptance',
        isCorrect: false,
        rationale: 'Categories are swapped—Exercise is visible behavior (Overt), while Acceptance is cognitive (Covert).'
      },
      {
        id: 'd',
        text: 'Covert: Behavioral Avoidance | Overt: Rumination',
        isCorrect: false,
        rationale: 'Both are maladaptive AND placed in the wrong columns.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-4',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Foundational',
    stem: 'Within Daniel Goleman’s four-quadrant Emotional Intelligence model, which quadrant focuses specifically on sensing others’ unspoken worry via empathy?',
    conceptAnchor: 'Goleman’s 4 EI Components',
    options: [
      {
        id: 'a',
        text: 'Self-Awareness',
        isCorrect: false,
        rationale: 'Self-Awareness reads your own internal emotional triggers and strengths.'
      },
      {
        id: 'b',
        text: 'Social Awareness',
        isCorrect: true,
        rationale: 'Correct. Social Awareness focuses on empathy and reading other people’s perspectives and feelings accurately.'
      },
      {
        id: 'c',
        text: 'Self-Management',
        isCorrect: false,
        rationale: 'Self-Management directs internal self-control, adaptability, and conscientiousness.'
      },
      {
        id: 'd',
        text: 'Relationship Management',
        isCorrect: false,
        rationale: 'Relationship Management applies social insight to steer persuasion, teamwork, and conflict resolution.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-5',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Exam Trap',
    stem: 'Which researcher framed Emotional Intelligence specifically as non-cognitive capabilities and social skills enabling effective coping with environmental demands?',
    conceptAnchor: 'Bar-On vs. Mayer vs. Goleman',
    options: [
      {
        id: 'a',
        text: 'Howard Gardner',
        isCorrect: false,
        rationale: 'Gardner authored the 8 Multiple Intelligences theory in Module 3.1.'
      },
      {
        id: 'b',
        text: 'Hans Selye',
        isCorrect: false,
        rationale: 'Hans Selye developed the 3-stage General Adaptation Syndrome stress model.'
      },
      {
        id: 'c',
        text: 'Reuven Bar-On (1997)',
        isCorrect: true,
        rationale: 'Correct. Bar-On (1997) defines EI as non-cognitive competencies coping with environmental pressures and demands.'
      },
      {
        id: 'd',
        text: 'Russell W. Belk',
        isCorrect: false,
        rationale: 'Belk developed the Extended Self in the Digital World theory in Module 2.5.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-6',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Applied',
    stem: 'When does Module 3.3.2 acknowledge brief Expressive Suppression as tactically practical despite its long-term health costs if chronic?',
    conceptAnchor: 'Tactical Utility of Suppression',
    options: [
      {
        id: 'a',
        text: 'Whenever students prefer ignoring unresolved relationship betrayals forever',
        isCorrect: false,
        rationale: 'Permanent avoidance harms health and relationships rather than solving conflict.'
      },
      {
        id: 'b',
        text: 'During nighttime sleep to accelerate hippocampal consolidation',
        isCorrect: false,
        rationale: 'Suppression involves waking display masking, unrelated to hippocampal sleep firing.'
      },
      {
        id: 'c',
        text: 'When replacing every honest emotion across close family conversations',
        isCorrect: false,
        rationale: 'Chronic suppression erodes emotional intimacy and physiological balance.'
      },
      {
        id: 'd',
        text: 'In high-stakes moments where immediate outbursts would cause harm',
        isCorrect: true,
        rationale: 'Correct. Slide 9 notes brief suppression is practical where open outbursts harm outcomes, if processed later.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-7',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Applied',
    stem: 'After reading a harsh peer critique, Jonas replays every stinging phrase in his head for three straight nights without taking action. How does Module 3.3.2 classify this?',
    conceptAnchor: 'Covert Rumination Trap',
    options: [
      {
        id: 'a',
        text: 'Maladaptive Covert/Cognitive Rumination',
        isCorrect: true,
        rationale: 'Correct. Endless mental replaying is an internal Covert/Cognitive strategy (Rumination) that amplifies distress.'
      },
      {
        id: 'b',
        text: 'Healthy Overt Behavioral Activation',
        isCorrect: false,
        rationale: 'Behavioral activation moves the body constructively instead of brooding silently.'
      },
      {
        id: 'c',
        text: 'Constructive Cognitive Reappraisal',
        isCorrect: false,
        rationale: 'Reappraisal reframes meaning productively rather than looping helplessly over hurt.'
      },
      {
        id: 'd',
        text: 'Adaptive Social Support Validation',
        isCorrect: false,
        rationale: 'Jonas stayed isolated in thought rather than reaching out for peer support.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-8',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Foundational',
    stem: 'Alongside Self-Control, Trustworthiness, Adaptability, and Empathy, which two traits complete Module 3.3.2’s six Qualities of Emotional Maturity?',
    conceptAnchor: '6 Qualities of Emotional Maturity',
    options: [
      {
        id: 'a',
        text: 'Rumination and Avoidance',
        isCorrect: false,
        rationale: 'Those are maladaptive coping tactics rather than traits of emotional maturity.'
      },
      {
        id: 'b',
        text: 'Conscientiousness and Innovation',
        isCorrect: true,
        rationale: 'Correct. The six maturity qualities are Self-Control, Trustworthiness, Conscientiousness, Adaptability, Innovation, and Empathy.'
      },
      {
        id: 'c',
        text: 'Suppression and Passivity',
        isCorrect: false,
        rationale: 'Passivity is a civic weakness and chronic suppression increases emotional strain.'
      },
      {
        id: 'd',
        text: 'Anonymity and Disinhibition',
        isCorrect: false,
        rationale: 'Those belong to online digital dynamics in Module 2.5.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-9',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Applied',
    stem: 'How do Family Emotional Climate and Cultural Display Rules primarily shape a young adult’s emotion-regulation habits according to Module 3.3.2?',
    conceptAnchor: 'Family & Cultural Shapers',
    options: [
      {
        id: 'a',
        text: 'Through unchanging innate genetic codes immune to observational learning',
        isCorrect: false,
        rationale: 'Regulation habits are actively learned via observation rather than fixed genetically.'
      },
      {
        id: 'b',
        text: 'By preventing teens from recognizing emotions outside their own household',
        isCorrect: false,
        rationale: 'Social referencing teaches children how to interpret cues across broader situations.'
      },
      {
        id: 'c',
        text: 'Through social referencing, observational learning, and norm expectations',
        isCorrect: true,
        rationale: 'Correct. Parenting styles, family climate, and cultural norms model which displays feel acceptable or hidden.'
      },
      {
        id: 'd',
        text: 'By eliminating individual differences across work tendency inventories',
        isCorrect: false,
        rationale: 'Individual styles (A-G-P-D) still vary richly within every culture and household.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-10',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Foundational',
    stem: 'Why does Module 3.3.2 link stronger Emotional Intelligence with lower vulnerability to anxiety and depression among university students?',
    conceptAnchor: 'Clinical Protective Buffer of EI',
    options: [
      {
        id: 'a',
        text: 'High-EI students suppress facial pain permanently without noticing stress',
        isCorrect: false,
        rationale: 'Chronic suppression worsens physiological distress rather than protecting mental health.'
      },
      {
        id: 'b',
        text: 'High-EI students encounter zero difficult academic deadlines or conflicts',
        isCorrect: false,
        rationale: 'EI changes how stressors are navigated, not whether life events happen.'
      },
      {
        id: 'c',
        text: 'High-EI students rely solely on avoidance when negative news arrives',
        isCorrect: false,
        rationale: 'Both behavioral and experiential avoidance amplify anxiety long term.'
      },
      {
        id: 'd',
        text: 'High-EI fosters adaptive reappraisal instead of chronic rumination',
        isCorrect: true,
        rationale: 'Correct. Recognizing emotions accurately and regulating via healthy reappraisal buffers against depressive spirals.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-11',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Foundational',
    stem: 'Which Emotional Intelligence definition corresponds accurately to Mayer, Salovey, and Caruso (2004) rather than Bar-On or Goleman?',
    conceptAnchor: 'Mayer, Salovey & Caruso (2004)',
    options: [
      {
        id: 'a',
        text: 'Hiding outward distress smoothly so workplace observers see calm compliance',
        isCorrect: false,
        rationale: 'Hiding facial display describes Expressive Suppression rather than Mayer’s EI definition.'
      },
      {
        id: 'b',
        text: 'Four work-habit styles separating Action starters from Detailed planners',
        isCorrect: false,
        rationale: 'Action, Goal-Directed, People-Person, and Detailed belong to the AGPD inventory.'
      },
      {
        id: 'c',
        text: 'Automatic amygdala startle firing before conscious thought labels threat',
        isCorrect: false,
        rationale: 'Pre-appraisal startle describes Zajonc & LeDoux in Module 3.3.1.'
      },
      {
        id: 'd',
        text: 'Perceiving and understanding emotions to guide thought and mental growth',
        isCorrect: true,
        rationale: 'Correct. Mayer et al. (2004) define EI as reasoning with and understanding emotions to aid perception and intellectual growth.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-12',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Applied',
    stem: 'You pause calmly instead of snapping at a sharp group message, then schedule a constructive talk resolving two teammates’ deadlock. Which Goleman pair operates?',
    conceptAnchor: 'Self-Management vs. Relationship Management',
    options: [
      {
        id: 'a',
        text: 'Fixed Mindset followed by Task Complexity',
        isCorrect: false,
        rationale: 'Those constructs belong to Dweck and Locke & Latham in Module 3.2.'
      },
      {
        id: 'b',
        text: 'Self-Management first, followed by Relationship Management',
        isCorrect: true,
        rationale: 'Correct. Controlling your own impulse is Self-Management; guiding teammates through conflict is Relationship Management.'
      },
      {
        id: 'c',
        text: 'Behavioral Avoidance followed by Experiential Denial',
        isCorrect: false,
        rationale: 'Scheduling a constructive talk engages directly rather than avoiding conflict.'
      },
      {
        id: 'd',
        text: 'Passive Social Modeling followed by Expressive Suppression',
        isCorrect: false,
        rationale: 'Proactively mediating team conflict demonstrates active EI competencies.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-13',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Applied',
    stem: 'Before anyone finishes reading the prompt, Paolo starts building slides immediately while Mia asks what final learning goal matters most. Which AGPD pair leads?',
    conceptAnchor: 'AGPD Action vs. Goal-Directed',
    options: [
      {
        id: 'a',
        text: 'Action (Paolo) alongside Goal-Directed (Mia)',
        isCorrect: true,
        rationale: 'Correct. Action types plunge straight into hands-on doing, while Goal-Directed types lock onto big-picture purpose first.'
      },
      {
        id: 'b',
        text: 'Detailed (Paolo) alongside People-Person (Mia)',
        isCorrect: false,
        rationale: 'Detailed members check rules carefully first, and People-Persons prioritize group harmony first.'
      },
      {
        id: 'c',
        text: 'Goal-Directed (Paolo) alongside Detailed (Mia)',
        isCorrect: false,
        rationale: 'Paolo jumped directly into production without clarifying overarching targets.'
      },
      {
        id: 'd',
        text: 'People-Person (Paolo) alongside Action (Mia)',
        isCorrect: false,
        rationale: 'Mia focused on the target objective rather than immediately executing tasks.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-14',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Applied',
    stem: 'In Module 3.3.2’s fifth student dilemma—scoring 100% alone on an exam where close friends failed—what response shows Emotional Maturity?',
    conceptAnchor: 'Social Sensitivity & Emotional Maturity',
    options: [
      {
        id: 'a',
        text: 'Posting your score sheet loudly online so peers work harder',
        isCorrect: false,
        rationale: 'Boasting ignites resentment and ignores empathy for friends’ distress.'
      },
      {
        id: 'b',
        text: 'Lying about failing too just to avoid any awkwardness forever',
        isCorrect: false,
        rationale: 'Dishonesty sacrifices Trustworthiness, one of the 6 qualities of Emotional Maturity.'
      },
      {
        id: 'c',
        text: 'Cutting ties with struggling friends so their low mood fades out',
        isCorrect: false,
        rationale: 'Abandoning peers reflects cold detachment rather than Relationship Management.'
      },
      {
        id: 'd',
        text: 'Quiet gratitude paired with humble empathy for struggling classmates',
        isCorrect: true,
        rationale: 'Correct. Balancing honest pride with Social Awareness and Empathy honors both integrity and friendships.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-15',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Exam Trap',
    stem: 'Which principle accurately evaluates the Covert/Cognitive versus Overt/Behavioral emotion-regulation lists taught in Module 3.3.2?',
    conceptAnchor: 'Nuance Inside Covert & Overt Lists',
    options: [
      {
        id: 'a',
        text: 'All mental Covert tactics heal distress, whereas Overt habits fail',
        isCorrect: false,
        rationale: 'Covert Rumination and Experiential Avoidance worsen distress, while Overt Exercise heals.'
      },
      {
        id: 'b',
        text: 'Both Covert and Overt categories mix helpful and harmful options',
        isCorrect: true,
        rationale: 'Correct. Mental (Acceptance vs Rumination) and behavioral (Exercise vs Substance Abuse) lists each hold adaptive and maladaptive choices.'
      },
      {
        id: 'c',
        text: 'All Overt actions signal unhealthy avoidance when stressors intensify',
        isCorrect: false,
        rationale: 'Exercise and supportive Social Activities are core healthy behavioral tools.'
      },
      {
        id: 'd',
        text: 'Distraction and Exercise belong strictly outside emotion regulation',
        isCorrect: false,
        rationale: 'Both appear explicitly inside Module 3.3.2’s Covert and Overt inventories.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-16',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Foundational',
    stem: 'How does Daniel Goleman (1998) formally define Emotional Intelligence as cited in Module 3.3.2?',
    conceptAnchor: 'Goleman (1998) EI Definition',
    options: [
      {
        id: 'a',
        text: 'Recognizing own/others’ feelings, motivating, and managing emotions',
        isCorrect: true,
        rationale: 'Correct. Goleman (1998) defines EI as recognizing our own and others’ feelings, motivating ourselves, and managing emotions well.'
      },
      {
        id: 'b',
        text: 'Eliminating physiological stress arousal through passive avoidance',
        isCorrect: false,
        rationale: 'Avoidance deepens distress and runs counter to emotional awareness and self-management.'
      },
      {
        id: 'c',
        text: 'Memorizing textbook facts faster than peers during short-term drills',
        isCorrect: false,
        rationale: 'Cognitive recall speed measures academic memory rather than Emotional Intelligence.'
      },
      {
        id: 'd',
        text: 'Scoring equally across Action, Goal, People, and Detailed scales',
        isCorrect: false,
        rationale: 'The AGPD inventory profiles dominant work styles rather than defining Goleman’s EI.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-17',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Foundational',
    stem: 'What is the core textbook definition of "Emotional Regulation" presented in Module 3.3.2?',
    conceptAnchor: 'Definition of Emotional Regulation',
    options: [
      {
        id: 'a',
        text: 'Permanent suppression of sadness across family and school settings',
        isCorrect: false,
        rationale: 'Suppression is only one late-stage display tactic, not the whole meaning of regulation.'
      },
      {
        id: 'b',
        text: 'Automatic brain network shifts turning off frontal control paths',
        isCorrect: false,
        rationale: 'Skill automation network shifts belong to motor/cognitive learning in Module 3.1.'
      },
      {
        id: 'c',
        text: 'Intentional efforts shaping which emotions arise, when, and expression',
        isCorrect: true,
        rationale: 'Correct. Emotional regulation attempts to influence which emotions occur, their timing, and how they are experienced or expressed.'
      },
      {
        id: 'd',
        text: 'Unconscious pre-appraisal startles reacting faster than vision',
        isCorrect: false,
        rationale: 'Pre-appraisal startles describe raw Zajonc/LeDoux emotion rather than deliberate regulation.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-18',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Foundational',
    stem: 'Which quartet lists all four components of Daniel Goleman’s Emotional Intelligence model covered in Module 3.3.2?',
    conceptAnchor: 'Goleman’s 4 Quadrants Exact List',
    options: [
      {
        id: 'a',
        text: 'Self-Esteem, Self-Efficacy, Growth Mindset, and Goal Clarity',
        isCorrect: false,
        rationale: 'Those belong to Bandura, Dweck, and Locke & Latham in Module 3.2.'
      },
      {
        id: 'b',
        text: 'Self-Awareness, Self-Management, Social Awareness, Relationship Care',
        isCorrect: true,
        rationale: 'Correct. Goleman structures EI around Self-Awareness, Self-Management, Social Awareness, and Relationship Management.'
      },
      {
        id: 'c',
        text: 'Arousal, Cognitive Label, Facial Expression, and Subjective Mood',
        isCorrect: false,
        rationale: 'Those map onto the 4 Components of Emotion in Module 3.3.1.'
      },
      {
        id: 'd',
        text: 'Action Focus, Goal Direction, People Warmth, and Detailed Rules',
        isCorrect: false,
        rationale: 'Those form the 4 scales of the AGPD Work Tendency Inventory.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-19',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Foundational',
    stem: 'What four distinct work tendencies are abbreviated by the letters A-G-P-D in Module 3.3.2’s Work Tendency Inventory?',
    conceptAnchor: 'AGPD Complete Expansion',
    options: [
      {
        id: 'a',
        text: 'Analytical, Generous, Passive, and Decisive',
        isCorrect: false,
        rationale: 'Module 3.3.2 specifically labels G as Goal-Directed and P as People-Person.'
      },
      {
        id: 'b',
        text: 'Adaptable, Grateful, Persistent, and Disciplined',
        isCorrect: false,
        rationale: 'Those adjectives overlap emotional maturity traits rather than AGPD categories.'
      },
      {
        id: 'c',
        text: 'Avoidant, Guarded, Reactive, and Detached',
        isCorrect: false,
        rationale: 'Those describe distressed withdrawal rather than team work orientations.'
      },
      {
        id: 'd',
        text: 'Action, Goal-Directed, People-Person, and Detailed',
        isCorrect: true,
        rationale: 'Correct. The 20-item AGPD inventory profiles Action, Goal-Directed, People-Person, and Detailed orientations.'
      }
    ]
  },
  {
    id: 'mcq-3-3-2-20',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    difficulty: 'Exam Trap',
    stem: 'Which quartet names the four external shapers of emotion regulation development listed in Module 3.3.2?',
    conceptAnchor: 'Family & Cultural Shapers List',
    options: [
      {
        id: 'a',
        text: 'Family climate, parenting styles, cultural rules, family wellness',
        isCorrect: true,
        rationale: 'Correct. Family Emotional Climate, Parenting Styles, Cultural Display Rules, and Family Mental Health shape regulation habits.'
      },
      {
        id: 'b',
        text: 'Catastrophes, daily commutes, heart rate spikes, and exhaustion',
        isCorrect: false,
        rationale: 'Those categorize stressors and GAS outcomes in Module 3.3.3.'
      },
      {
        id: 'c',
        text: 'Acetylcholine, glutamate, dopamine, and norepinephrine levels',
        isCorrect: false,
        rationale: 'Those four are synaptic neurotransmitters studied in Module 3.1.'
      },
      {
        id: 'd',
        text: 'Clarity, challenge, commitment, and weekly timetable schedules',
        isCorrect: false,
        rationale: 'Those belong to Locke & Latham goal principles in Module 3.2.'
      }
    ]
  },

  // =========================================================================
  // MODULE 3.3.3 — STRESS MANAGEMENT (20 QUESTIONS)
  // =========================================================================
  {
    id: 'mcq-3-3-3-1',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Exam Trap',
    stem: 'Which distinction between Eustress and Distress is scientifically accurate according to Hans Selye and Module 3.3.3?',
    conceptAnchor: 'Eustress vs. Distress',
    options: [
      {
        id: 'a',
        text: 'Eustress comes from positive growth events; Distress from overload',
        isCorrect: true,
        rationale: 'Correct. Both activate sympathetic arousal and demand adjustment; they differ in positive challenge vs. negative threat.'
      },
      {
        id: 'b',
        text: 'Eustress produces zero heart-rate shift; Distress elevates pulse',
        isCorrect: false,
        rationale: 'Exciting milestones (graduating, starting a dream role) still elevate pulse and demand real adaptation.'
      },
      {
        id: 'c',
        text: 'Eustress stems solely from catastrophes; Distress from daily hassles',
        isCorrect: false,
        rationale: 'Catastrophes, life changes, and daily hassles are the three general stressor sources.'
      },
      {
        id: 'd',
        text: 'Eustress skips Alarm Reaction; Distress stops at Phase 2 forever',
        isCorrect: false,
        rationale: 'Unbuffered chronic distress progresses past Resistance into Phase 3 Exhaustion.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-2',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Applied',
    stem: 'For three weeks, Mika hits every deadline on iced coffee despite rising neck stiffness and headaches. On Day 22, she develops a fever and breaks down. Trace her GAS phases:',
    conceptAnchor: 'Selye’s General Adaptation Syndrome',
    options: [
      {
        id: 'a',
        text: 'Weeks 1–3 = Phase 3 Exhaustion | Day 22 = Phase 1 Alarm',
        isCorrect: false,
        rationale: 'GAS progresses forward from Alarm -> Resistance -> Exhaustion, never backward.'
      },
      {
        id: 'b',
        text: 'Weeks 1–3 = Phase 2 Resistance | Day 22 = Phase 3 Exhaustion',
        isCorrect: true,
        rationale: 'Correct. Sustained coping masking creeping aches marks Resistance; immune illness and collapse mark Exhaustion.'
      },
      {
        id: 'c',
        text: 'Weeks 1–3 = Phase 1 Alarm | Day 22 = Phase 2 Resistance',
        isCorrect: false,
        rationale: 'Fever and emotional breakdown indicate depleted reserves (Exhaustion), not elevated coping.'
      },
      {
        id: 'd',
        text: 'Weeks 1–3 = Eustress Adaptation | Day 22 = Flow Recovery',
        isCorrect: false,
        rationale: 'Flow brings healthy immersion without physical collapse or immune breakdown.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-3',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Foundational',
    stem: 'What do the S.T.O.P. mindfulness steps and 4-7-8 breathing cadence specifically stand for in Module 3.3.3?',
    conceptAnchor: 'S.T.O.P. & 4-7-8 Protocols',
    options: [
      {
        id: 'a',
        text: 'Stop, Think fast, Overcome, Push | 4s Exhale, 7s Inhale, 8s Hold',
        isCorrect: false,
        rationale: 'Both the acronym steps and the breath timing order are scrambled.'
      },
      {
        id: 'b',
        text: 'Suppress, Tolerate, Oppose, Pretend | 4s Hold, 7s Exhale, 8s Inhale',
        isCorrect: false,
        rationale: 'Mindful coping observes sensations kindly instead of suppressing or pretending.'
      },
      {
        id: 'c',
        text: 'Stop, Take 5 breaths, Observe, Proceed | 4s Inhale, 7s Hold, 8s Exhale',
        isCorrect: true,
        rationale: 'Correct. S.T.O.P. interrupts impulsive panic while the extended 8-second exhale activates vagal calming.'
      },
      {
        id: 'd',
        text: 'Study, Test, Organize, Plan | 4h Morning, 7h Class, 8h Rest',
        isCorrect: false,
        rationale: 'Time-block scheduling belongs to Module 3.2 rather than acute stress calming.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-4',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Applied',
    stem: 'Why does Module 3.3.3 highlight "non-problem-focused companionship" (such as grabbing lunch without problem talk) among the 5 Forms of Social Support?',
    conceptAnchor: '5 Forms of Social Support',
    options: [
      {
        id: 'a',
        text: 'Friends are advised against offering practical help or validation',
        isCorrect: false,
        rationale: 'Instrumental practical help and emotional validation remain distinct vital support forms.'
      },
      {
        id: 'b',
        text: 'Cognitive Reframing prohibits discussing facts or objective evidence',
        isCorrect: false,
        rationale: 'Cognitive Reframing actively examines Accuracy, Evidence, and Facts.'
      },
      {
        id: 'c',
        text: 'Casual lunches eliminate physical stress symptoms without regular sleep',
        isCorrect: false,
        rationale: 'Social companionship aids recovery alongside sleep, never replacing restorative rest.'
      },
      {
        id: 'd',
        text: 'Light shared moments break isolation without forcing endless rumination',
        isCorrect: true,
        rationale: 'Correct. Normal companionship interrupts the Inactivity Cycle without requiring constant problem analysis.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-5',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Foundational',
    stem: 'How does the World Health Organization (WHO) define Stress, and how does Module 3.3.3 separate a Stressor from a Stress Response?',
    conceptAnchor: 'WHO Definition & Stressor vs. Response',
    options: [
      {
        id: 'a',
        text: 'Worry/tension from difficulty; stressor = trigger, response = reaction',
        isCorrect: true,
        rationale: 'Correct. WHO defines stress as worry/mental tension from hard situations; stressors are external events while responses are internal reactions.'
      },
      {
        id: 'b',
        text: 'Permanent burnout disorder; stressor = heartbeat, response = deadline',
        isCorrect: false,
        rationale: 'Deadlines are external stressors, while pounding pulse is part of the internal stress response.'
      },
      {
        id: 'c',
        text: 'Unavoidable panic attack; stressor = hormone, response = typhoon',
        isCorrect: false,
        rationale: 'Typhoons are external catastrophic stressors; stress hormones form part of the response.'
      },
      {
        id: 'd',
        text: 'Positive thrill exclusively; stressor = sleep, response = nutrition',
        isCorrect: false,
        rationale: 'Sleep and nutrition help regulate stress rather than defining the stress trigger.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-6',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Exam Trap',
    stem: 'Among the three Sources of Stressors (Catastrophes, Significant Life Changes, and Daily Hassles), which finding surprises many students regarding long-term health?',
    conceptAnchor: '3 Sources of Stressors',
    options: [
      {
        id: 'a',
        text: 'Catastrophes happen monthly and cause zero trauma once news coverage ends',
        isCorrect: false,
        rationale: 'Catastrophes are rare large-scale events carrying severe immediate impact.'
      },
      {
        id: 'b',
        text: 'Chronic unbuffered Daily Hassles quietly erode health faster than expected',
        isCorrect: true,
        rationale: 'Correct. Relentless minor irritations (commutes, slow Wi-Fi, dorm noise) accumulate daily physiological wear and tear.'
      },
      {
        id: 'c',
        text: 'Positive Significant Life Changes produce zero bodily stress adjustments',
        isCorrect: false,
        rationale: 'Even welcome transitions like moving for college require major adjustment (Eustress).'
      },
      {
        id: 'd',
        text: 'Daily Hassles trigger Phase 3 Exhaustion immediately on the first commute',
        isCorrect: false,
        rationale: 'Exhaustion builds gradually when chronic demands go unrecovered.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-7',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Exam Trap',
    stem: 'Look closely at Selye’s Phase 1 (Alarm Reaction) curve: what brief dip occurs at impact before resistance climbs above normal baseline?',
    conceptAnchor: 'GAS Phase 1 Alarm Mechanics',
    options: [
      {
        id: 'a',
        text: 'Permanent immune failure preceding recovery sleep',
        isCorrect: false,
        rationale: 'Reserve depletion and immune breakdown occur at the far end in Phase 3 Exhaustion.'
      },
      {
        id: 'b',
        text: 'Complete parasympathetic calm lowering blood pressure permanently',
        isCorrect: false,
        rationale: 'Alarm mobilizes sympathetic fight-or-flight arousal rather than calming it.'
      },
      {
        id: 'c',
        text: 'Brief initial shock dip followed by sympathetic adrenaline surge',
        isCorrect: true,
        rationale: 'Correct. GAS diagrams show resistance briefly dips during initial shock before surging upward to mobilize defenses.'
      },
      {
        id: 'd',
        text: 'Gradual flat plateau matching normal baseline rest levels',
        isCorrect: false,
        rationale: 'Phase 2 Resistance maintains an elevated plateau, whereas Phase 1 has the initial shock drop and mobilization spike.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-8',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Applied',
    stem: 'Why is Phase 2 (Resistance) in Selye’s GAS model uniquely deceptive for high-achieving students during midterms and finals?',
    conceptAnchor: 'Why Phase 2 Resistance Deceives Students',
    options: [
      {
        id: 'a',
        text: 'All academic memory automatically erases until grades drop visibly',
        isCorrect: false,
        rationale: 'Forgetfulness is one early warning sign, not complete erasure.'
      },
      {
        id: 'b',
        text: 'Zero physical warning symptoms appear until after graduation',
        isCorrect: false,
        rationale: 'Subtle 8-symptom signs (headaches, tight muscles, sleep shifts) already accumulate during Resistance.'
      },
      {
        id: 'c',
        text: 'Sympathetic stress turns permanently off once deadlines begin',
        isCorrect: false,
        rationale: 'Sympathetic reserves stay actively engaged overtime during Resistance.'
      },
      {
        id: 'd',
        text: 'Adrenalized output looks normal externally while reserves quietly drain',
        isCorrect: true,
        rationale: 'Correct. Meeting deadlines makes students feel invincible even as shrinking sleep and aches push them toward Exhaustion.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-9',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Applied',
    stem: 'After failing one practice quiz, Ben thinks "My entire degree is over." Which three checks guide Cognitive Thought Reframing in Module 3.3.3?',
    conceptAnchor: 'Cognitive Reframing Checks',
    options: [
      {
        id: 'a',
        text: 'Accuracy, Evidence, and Objective Facts',
        isCorrect: true,
        rationale: 'Correct. Reframing tests catastrophic thoughts against Accuracy, Evidence, and Facts to craft balanced alternatives.'
      },
      {
        id: 'b',
        text: 'Suppression, Distraction, and Denial',
        isCorrect: false,
        rationale: 'Suppression and denial avoid examining thoughts instead of reframing them realistically.'
      },
      {
        id: 'c',
        text: 'Altruism, Humor, and Sublimation',
        isCorrect: false,
        rationale: 'Those names are not the 3-step Cognitive Reframing check taught in Module 3.3.3.'
      },
      {
        id: 'd',
        text: 'Clarity, Complexity, and Commitment',
        isCorrect: false,
        rationale: 'Those belong to Locke & Latham’s Goal-Setting Theory in Module 3.2.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-10',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Applied',
    stem: 'When trapped in the Inactivity Cycle (Low Mood <-> Withdrawal & Inactivity), what sequencing insight unlocks recovery in Module 3.3.3?',
    conceptAnchor: 'Breaking the Inactivity Cycle',
    options: [
      {
        id: 'a',
        text: 'Wait passively in bed until full enthusiasm returns before moving',
        isCorrect: false,
        rationale: 'Waiting for motivation first deepens withdrawal and keeps Low Mood locked in place.'
      },
      {
        id: 'b',
        text: 'Take small physical action first so movement lifts mood upward',
        isCorrect: true,
        rationale: 'Correct. Deliberate gentle movement (like a brief walk) breaks the feedback loop directly rather than waiting on mood.'
      },
      {
        id: 'c',
        text: 'Eliminate all social outings until every exam score hits ninety',
        isCorrect: false,
        rationale: 'Total isolation intensifies withdrawal and removes buffering social support.'
      },
      {
        id: 'd',
        text: 'Double nighttime caffeine intake to extend Phase 2 Resistance',
        isCorrect: false,
        rationale: 'Sacrificing sleep accelerates transition into Phase 3 Exhaustion.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-11',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Foundational',
    stem: 'In stress psychology, how does a Stressor differ cleanly from a Stress Response during finals week?',
    conceptAnchor: 'Stressor vs. Stress Response',
    options: [
      {
        id: 'a',
        text: 'A stressor is the external demand; the response is bodily reaction',
        isCorrect: true,
        rationale: 'Correct. Stressors are external events or triggers; the Stress Response is your mind and body reacting to them.'
      },
      {
        id: 'b',
        text: 'A stressor always brings eustress; a response only brings distress',
        isCorrect: false,
        rationale: 'Either positive challenges or negative threats act as stressors provoking physiological mobilization.'
      },
      {
        id: 'c',
        text: 'A stressor is purely genetic; a response changes only via medication',
        isCorrect: false,
        rationale: 'Stressors include external events, and coping tools like S.T.O.P. and reframing reshape responses directly.'
      },
      {
        id: 'd',
        text: 'A stressor hits during Phase 3 only; a response starts in Phase 1',
        isCorrect: false,
        rationale: 'A stressor initiates Phase 1 Alarm Reaction immediately when perceived.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-12',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Applied',
    stem: 'Why do Daily Hassles—slow campus Wi-Fi, crowded commutes, misplaced keys—frequently harm long-term student health more than rare dramatic catastrophes?',
    conceptAnchor: 'Three Stressor Sources',
    options: [
      {
        id: 'a',
        text: 'Because catastrophes trigger zero Alarm Reaction on Selye’s GAS curve',
        isCorrect: false,
        rationale: 'Catastrophes provoke huge immediate Alarm shocks; they simply occur less frequently.'
      },
      {
        id: 'b',
        text: 'Because Daily Hassles instantly skip Phase 2 Resistance altogether',
        isCorrect: false,
        rationale: 'Cumulative daily irritations keep the body locked inside prolonged Phase 2 Resistance.'
      },
      {
        id: 'c',
        text: 'Because repeated everyday triggers keep stress responses chronically active',
        isCorrect: true,
        rationale: 'Correct. Constant small irritations wear down physiological recovery day after day when left unmanaged.'
      },
      {
        id: 'd',
        text: 'Because Significant Life Changes affect sleep quality less than Wi-Fi lag',
        isCorrect: false,
        rationale: 'Major transitions carry heavy load too, yet daily frequency makes hassles a stealthy chronic drain.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-13',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Foundational',
    stem: 'Which quartet contains ONLY classic signs and symptoms on Module 3.3.3’s 8-symptom checklist rather than coping techniques?',
    conceptAnchor: '8 Signs & Symptoms of Stress',
    options: [
      {
        id: 'a',
        text: 'Reframing, 4-7-8 breathing, walking, and social support',
        isCorrect: false,
        rationale: 'Those four items are proactive stress-recovery tools rather than distress symptoms.'
      },
      {
        id: 'b',
        text: 'Appetite shifts, body pains, headaches, and forgetfulness',
        isCorrect: true,
        rationale: 'Correct. Appetite shifts, body aches, headaches, and forgetfulness sit squarely among the 8 warning signs alongside anxiety, concentration trouble, irritability, and sleep changes.'
      },
      {
        id: 'c',
        text: 'Eustress, social modeling, commitment, and clarity',
        isCorrect: false,
        rationale: 'Those name positive challenge and Bandura/Locke-Latham motivational concepts.'
      },
      {
        id: 'd',
        text: 'Alarm shock, acceptance, flow immersion, and reframing',
        isCorrect: false,
        rationale: 'Acceptance, flow, and reframing describe healthy regulation rather than symptom alerts.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-14',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Applied',
    stem: 'What primary personal purpose does the "Strengths Wheel" reflection exercise serve inside Module 3.3.3’s six-tool stress toolkit?',
    conceptAnchor: 'Find Your Strengths Wheel',
    options: [
      {
        id: 'a',
        text: 'Eliminating all stressors permanently by quitting challenging subjects',
        isCorrect: false,
        rationale: 'Avoidance deepens low self-efficacy rather than mobilizing inner strengths.'
      },
      {
        id: 'b',
        text: 'Diagnosing childhood attachment styles through Myers-Briggs codes',
        isCorrect: false,
        rationale: 'The Strengths Wheel maps coping strengths and ratings, not MBTI personality codes.'
      },
      {
        id: 'c',
        text: 'Measuring working memory span across fifteen-second distraction bursts',
        isCorrect: false,
        rationale: 'Working memory retention belongs to Atkinson-Shiffrin in Module 3.1.'
      },
      {
        id: 'd',
        text: 'Mapping five personal resilience strengths to deploy under pressure',
        isCorrect: true,
        rationale: 'Correct. Naming five proven strengths, rating 1–5 use, and reflecting helps students mobilize personal assets intentionally.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-15',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Exam Trap',
    stem: 'Inviting an overwhelmed friend out for quiet ramen and light laughs—deliberately NOT dissecting their thesis failure—illustrates which Social Support form?',
    conceptAnchor: '5 Forms of Social Support',
    options: [
      {
        id: 'a',
        text: 'Behavioral Avoidance disguising chronic depressive rumination',
        isCorrect: false,
        rationale: 'Warm shared social rest buffers stress rather than driving isolated rumination.'
      },
      {
        id: 'b',
        text: 'Clinical psychiatric therapy inside formal hospital referrals',
        isCorrect: false,
        rationale: 'Clinical agencies represent Form 5 professional care rather than peer companionship.'
      },
      {
        id: 'c',
        text: 'Non-problem-focused companionship offering restorative breather warmth',
        isCorrect: true,
        rationale: 'Correct. Form 4 explicitly values pleasant non-problem companionship—sharing normal joyful moments away from constant crisis talk.'
      },
      {
        id: 'd',
        text: 'Instrumental crisis troubleshooting drafting an urgent appeal letter',
        isCorrect: false,
        rationale: 'Form 3 instrumental support solves logistical problems directly rather than offering lighthearted rest.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-16',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Foundational',
    stem: 'How does the World Health Organization (2026) formally define Stress as cited in Module 3.3.3?',
    conceptAnchor: 'WHO (2026) Stress Definition',
    options: [
      {
        id: 'a',
        text: 'Pathological immune collapse occurring exclusively during final exams',
        isCorrect: false,
        rationale: 'Immune collapse appears only in extreme Phase 3 Exhaustion, whereas stress itself is a natural response.'
      },
      {
        id: 'b',
        text: 'State of worry or tension prompting responses to life threats',
        isCorrect: true,
        rationale: 'Correct. WHO (2026) defines stress as a natural human state of worry or mental tension prompting response to challenges and threats.'
      },
      {
        id: 'c',
        text: 'Deliberate rumination amplifying negative thoughts after peer critiques',
        isCorrect: false,
        rationale: 'Rumination is a maladaptive cognitive coping habit in Module 3.3.2.'
      },
      {
        id: 'd',
        text: 'Temporary disruption of 15-second Working Memory by cell phones',
        isCorrect: false,
        rationale: 'Working memory interference is a cognitive memory bottleneck from Module 3.1.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-17',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Foundational',
    stem: 'Which trio names the three overarching Sources of Stressors classified in Module 3.3.3?',
    conceptAnchor: '3 Sources of Stressors',
    options: [
      {
        id: 'a',
        text: 'Eustress, Distress, and Chronic Rumination',
        isCorrect: false,
        rationale: 'Eustress and Distress classify stress valence rather than the three external stressor categories.'
      },
      {
        id: 'b',
        text: 'Alarm Shock, Sustained Resistance, and Burnout',
        isCorrect: false,
        rationale: 'Those label the three biological phases of Hans Selye’s GAS response.'
      },
      {
        id: 'c',
        text: 'Sensory Overload, Suppression, and Isolation',
        isCorrect: false,
        rationale: 'Those concepts come from memory encoding and behavioral withdrawal.'
      },
      {
        id: 'd',
        text: 'Catastrophes, Significant Life Changes, and Daily Hassles',
        isCorrect: true,
        rationale: 'Correct. Module 3.3.3 groups stressors into large Catastrophes, Significant Life Changes, and everyday Daily Hassles.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-18',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Foundational',
    stem: 'What is the strict chronological sequence of phases in Hans Selye’s (1976) General Adaptation Syndrome (GAS)?',
    conceptAnchor: 'Selye (1976) GAS Sequence',
    options: [
      {
        id: 'a',
        text: 'Resistance first, then Alarm Shock, then Exhaustion',
        isCorrect: false,
        rationale: 'Alarm Reaction always strikes first upon sudden threat before sustained Resistance begins.'
      },
      {
        id: 'b',
        text: 'Alarm Reaction first, then Exhaustion, then Resistance',
        isCorrect: false,
        rationale: 'Exhaustion happens last only after prolonged Resistance depletes bodily energy.'
      },
      {
        id: 'c',
        text: 'Alarm Reaction first, then Resistance, then Exhaustion',
        isCorrect: true,
        rationale: 'Correct. GAS proceeds strictly through Phase 1 Alarm Reaction -> Phase 2 Resistance -> Phase 3 Exhaustion.'
      },
      {
        id: 'd',
        text: 'Exhaustion first, then Recovery, then Alarm Reaction',
        isCorrect: false,
        rationale: 'Exhaustion represents late-stage reserve depletion rather than the opening shock.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-19',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Exam Trap',
    stem: 'Which pairing accurately states the meaning of "O" in the S.T.O.P. protocol alongside the exact 4-7-8 breathing cadence?',
    conceptAnchor: 'S.T.O.P. & 4-7-8 Exact Mechanics',
    options: [
      {
        id: 'a',
        text: 'Observe kindly; 4s inhale, 7s hold, 8s exhale',
        isCorrect: true,
        rationale: 'Correct. In S.T.O.P., O = Observe thoughts/body kindly; 4-7-8 uses 4s inhale, 7s hold, and 8s slow exhale.'
      },
      {
        id: 'b',
        text: 'Overcome stress; 4s hold, 7s exhale, 8s inhale',
        isCorrect: false,
        rationale: 'Both the letter meaning (Observe, not Overcome) and breathing timings are incorrect.'
      },
      {
        id: 'c',
        text: 'Oppose urges; 4s exhale, 7s inhale, 8s hold',
        isCorrect: false,
        rationale: 'Extended exhalation (8 seconds) triggers parasympathetic calming, not holding 8 seconds.'
      },
      {
        id: 'd',
        text: 'Observe kindly; 4s inhale, 7s exhale, 8s hold',
        isCorrect: false,
        rationale: 'The hold and exhale durations are reversed; exhale must be the longest 8-second phase.'
      }
    ]
  },
  {
    id: 'mcq-3-3-3-20',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    difficulty: 'Foundational',
    stem: 'Which three empirical verification criteria guide Cognitive Thought Reframing inside Module 3.3.3’s coping toolkit?',
    conceptAnchor: 'Cognitive Reframing 3 Checks',
    options: [
      {
        id: 'a',
        text: 'Clarity, Commitment, and Task Complexity',
        isCorrect: false,
        rationale: 'Those belong to Locke & Latham’s goal-setting framework in Module 3.2.'
      },
      {
        id: 'b',
        text: 'Accuracy, Evidence, and Objective Facts',
        isCorrect: true,
        rationale: 'Correct. Reframing tests anxious distortions against Accuracy, Evidence, and Facts to craft balanced thoughts.'
      },
      {
        id: 'c',
        text: 'Suppression, Distraction, and Avoidance',
        isCorrect: false,
        rationale: 'Suppression and avoidance dodge reality checks rather than reframing thoughts empirically.'
      },
      {
        id: 'd',
        text: 'Shock, Resistance, and Physiological Drain',
        isCorrect: false,
        rationale: 'Those describe Selye’s biological stress stages rather than cognitive restructuring steps.'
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
  },
  {
    id: 'drill-filipino-values-reform',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    category: 'Civic Values & Democracy Audit',
    title: 'Diagnosing Kin Favoritism, Ningas Cogon & Civic Virtue in Campus Politics',
    prompt:
      'A newly elected university council launches a loud anti-litter campaign on Monday, abandons sorting bins by Thursday, awards stipends solely to the treasurer’s cousins, and ignores classmates’ questions as "crab mentality." Which trio of weaknesses and democratic fix applies?',
    choices: [
      { id: 'f1', label: 'Jus Soli + Colonial Mentality + Passive Acceptance' },
      { id: 'f2', label: 'Ningas Cogon + Extreme Family Centeredness + Participatory Discourse' },
      { id: 'f3', label: 'Bayanihan + Pamamagitan + Judicial Naturalization' },
      { id: 'f4', label: 'Pakikisama + Amor Propio + Heartless Bureaucracy' }
    ],
    correctChoiceId: 'f2',
    stepByStepSolution: [
      {
        label: 'Step 1: Spot the Monday-to-Thursday Collapse',
        detail: 'Loud launch followed by rapid abandonment matches Ningas Cogon and Lack of Discipline.'
      },
      {
        label: 'Step 2: Spot Nepotism & Dismissive Defensiveness',
        detail: 'Giving public stipends to cousins reflects Extreme Family Centeredness; dismissing oversight suppresses respectful political discourse.'
      },
      {
        label: 'Step 3: Apply Democratic Remedy',
        detail: 'Participatory attitude, open transparent criteria, and genuine civic accountability sustain democratic governance.'
      }
    ]
  },
  {
    id: 'drill-digital-disinhibition-screening',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    category: 'Digital Identity & Screening Clinic',
    title: 'Separating Benign Disinhibition from Pathologic Internet Use',
    prompt:
      'Tessa posts respectful anonymous mental-health questions in a campus forum (behavior X), while her brother Gabe plays ranked matches until 4:00 AM, snaps when interrupted, lies about hours online, and quits track team (behavior Y). How do X and Y classify?',
    choices: [
      { id: 'd1', label: 'X: Toxic Disinhibition | Y: Healthy Belk Avatar Play' },
      { id: 'd2', label: 'X: Benign Disinhibition | Y: Pathologic Internet Use' },
      { id: 'd3', label: 'X: Pathologic Displacement | Y: Selective Presentation' },
      { id: 'd4', label: 'X: Effortless Privacy | Y: Collective Memory Archiving' }
    ],
    correctChoiceId: 'd2',
    stepByStepSolution: [
      {
        label: 'Step 1: Evaluate Behavior X (Tessa)',
        detail: 'Using screen anonymity to seek support vulnerably without harming others exemplifies Benign (positive) Online Disinhibition.'
      },
      {
        label: 'Step 2: Screen Behavior Y Against the 13 Warning Signs',
        detail: 'Gabe shows sleep deprivation (4:00 AM), anger when interrupted, deception about screen time, and abandoning track—classic Pathologic Internet Use markers.'
      }
    ]
  },
  {
    id: 'drill-ei-reappraisal-dilemma',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    category: 'EI & Regulation Strategy Chooser',
    title: 'Handling Anonymous Criticism Inside an AGPD Thesis Group',
    prompt:
      'After an anonymous viewer leaves a cruel comment under your thesis video, you want to brood in silence for days (Option 1), mask tears forever (Option 2), or inspect what is useful, calm down, and refocus with your Detailed and Action partners (Option 3). What matches Option 3?',
    choices: [
      { id: 'r1', label: 'Covert Rumination + Chronic Expressive Suppression' },
      { id: 'r2', label: 'Cognitive Reappraisal + Goleman Relationship Management' },
      { id: 'r3', label: 'Experiential Avoidance + Fixed Mindset Defense' },
      { id: 'r4', label: 'Behavioral Avoidance + Phase 3 Exhaustion' }
    ],
    correctChoiceId: 'r2',
    stepByStepSolution: [
      {
        label: 'Step 1: Rule Out Unhealthy Covert & Chronic Suppression Traps',
        detail: 'Brooding silently for days = Covert Rumination; never processing pain = chronic Suppression.'
      },
      {
        label: 'Step 2: Apply Early Reappraisal + EI Coordination',
        detail: 'Sorting fair critique from trolling before distress spirals = Cognitive Reappraisal; syncing calm next steps across teammates = Relationship Management.'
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
