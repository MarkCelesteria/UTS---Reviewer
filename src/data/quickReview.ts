import { ModuleId } from '../types/course';

export interface QuickReviewItem {
  label: string;
  note?: string; // Omit when self-explanatory; keep to a short, direct phrase otherwise
}

export interface QuickReviewGroup {
  heading: string;
  items: QuickReviewItem[];
  compactTags?: boolean; // Render short self-explanatory lists as tight inline blocks
}

export interface QuickReviewModule {
  moduleId: ModuleId;
  moduleCode: string;
  title: string;
  coreLine: string;
  groups: QuickReviewGroup[];
}

export const QUICK_REVIEW_MODULES: QuickReviewModule[] = [
  {
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    title: 'The Political Self & Being a Filipino',
    coreLine: 'Citizenship = 1987 Constitution Art. IV Sec. 1 (Blood Right) + Democratic Virtue from the Heart.',
    groups: [
      {
        heading: '1987 Constitution · Art. IV, Sec. 1 (Citizens)',
        items: [
          { label: 'Sec. 1(1)', note: 'Citizens at adoption of 1987 Constitution' },
          { label: 'Sec. 1(2)', note: 'Father or mother is Filipino (Jus Sanguinis at birth)' },
          { label: 'Sec. 1(3)', note: 'Born BEFORE Jan 17, 1973 to Filipino mother + elected at majority' },
          { label: 'Sec. 1(4)', note: 'Naturalized under Philippine law' }
        ]
      },
      {
        heading: 'Core Legal & Political Rules',
        items: [
          { label: 'Jus Sanguinis', note: 'Right of blood (Philippine rule)' },
          { label: 'Jus Soli', note: 'Right of soil/birthplace (NOT Philippine rule)' },
          { label: 'Naturalization', note: 'Judicial adoption of foreigner -> renounces prior nationality + new allegiance' },
          { label: 'Democracy (Demos + Kratos)', note: 'People rule · majority rule + individual human rights + decentralization' },
          { label: 'Civic Duty Maxim', note: 'Committed citizenship comes from the heart, not just the head' }
        ]
      },
      {
        heading: '7 Filipino Strengths',
        compactTags: true,
        items: [
          { label: 'Pakikisama (Smooth relations)' },
          { label: 'Family Orientation' },
          { label: 'Joy and Humor' },
          { label: 'Flexibility, Adaptability & Creativity' },
          { label: 'Hard Work and Industry' },
          { label: 'Faith and Religiosity' },
          { label: 'Ability to Survive' }
        ]
      },
      {
        heading: '7 Filipino Weaknesses',
        compactTags: true,
        items: [
          { label: 'Extreme Personalism' },
          { label: 'Extreme Family Centeredness' },
          { label: 'Lack of Discipline' },
          { label: 'Passivity & Lack of Initiative' },
          { label: 'Colonial Mentality' },
          { label: 'Kanya-Kanya Syndrome' },
          { label: 'Lack of Self-Analysis & Reflection' }
        ]
      },
      {
        heading: 'Filipino Values Lexicon',
        items: [
          { label: 'Bayanihan', note: 'Communal unity & mutual aid' },
          { label: 'Hiya', note: 'Social shame / propriety' },
          { label: 'Utang na Loob', note: 'Debt of gratitude' },
          { label: 'Bahala Na', note: 'Fatalistic trust or courageous resolve' },
          { label: 'Amor Propio', note: 'Self-esteem / personal pride' },
          { label: 'Ningas Cogon', note: 'Strong excited start, rapid quitting' },
          { label: 'Mañana Habit', note: 'Procrastination ("mamaya na")' },
          { label: 'Pamamagitan', note: 'Third-party mediation' }
        ]
      }
    ]
  },
  {
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    title: 'The Digital Self',
    coreLine: 'Online identity spans Selective Self-Presentation, Belk’s Extended Self, Public-by-default feeds & 13 PIU signs.',
    groups: [
      {
        heading: 'Key Theories & Identity Shifts',
        items: [
          { label: 'Selective Self-Presentation', note: 'Carefully choosing digital photos, words & traits to show' },
          { label: 'Extended Self (Russell Belk)', note: 'Avatars, virtual items & archives absorb into sense of "me"' },
          { label: 'Avatar Embodiment (Bartle, 2004)', note: 'Virtual worlds let you test idealized selfhood' },
          { label: 'Private vs. Public Wall Shift', note: 'Past: Private = default | Now: Public ("on the wall") = default, Privacy takes effort' },
          { label: 'Online Disinhibition', note: 'Anonymity loosens brakes -> Benign (candor/support) OR Toxic (hostility/oversharing)' }
        ]
      },
      {
        heading: '13 Warning Signs of Pathologic Internet Use (Behavioral, Not Hours Alone)',
        compactTags: true,
        items: [
          { label: 'Sleep loss to stay online' },
          { label: 'Compulsive checking' },
          { label: 'Lying about hours' },
          { label: 'Anger when denied access' },
          { label: 'Lost track of time' },
          { label: 'Neglecting study / responsibilities' },
          { label: 'Dropping offline friends' },
          { label: 'Preferring web over family' },
          { label: 'Irritation when interrupted' },
          { label: 'Failed time limits' },
          { label: 'Moody when offline' },
          { label: 'Craving to reconnect' },
          { label: 'Quitting pre-internet hobbies' }
        ]
      }
    ]
  },
  {
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    title: 'Learning to Be a Better Student',
    coreLine: 'Cognition + 3-stage Memory + Sleep reverse-firing + Myelin thickening + Gardner (8) vs. Sternberg (3).',
    groups: [
      {
        heading: 'Cognition & Atkinson-Shiffrin Memory',
        items: [
          { label: 'Cognition (Ashcraft & Radavansky)', note: 'Mental processes in remembering, perceiving, thinking & how they are employed' },
          { label: 'Sensory Memory', note: '< 2 seconds raw trace · requires Attention to enter Working Memory' },
          { label: 'Short-Term / Working Memory', note: '10–15 sec (max ~1 min) · kept alive briefly by Maintenance Rehearsal' },
          { label: 'Long-Term Memory', note: 'Durable archive · filled by Encoding & restorative sleep · accessed via Retrieval' }
        ]
      },
      {
        heading: 'Neurobiology & Brain Remodeling',
        items: [
          { label: 'Neuroplasticity', note: 'Lifelong brain rewiring via new neurons & connections' },
          { label: 'Synaptic Pruning', note: 'Trims unused connections from ~100B birth neurons' },
          { label: '4 Synaptic Neurotransmitters', note: 'Acetylcholine · Glutamate · Dopamine · Norepinephrine' },
          { label: 'Myelin Sheath', note: 'Insulates axons; thickens with spaced repetition ("clearing dense forest trail")' },
          { label: 'Sleep Reverse Firing', note: 'Hippocampus disconnects from waking noise, fires in reverse -> STM to LTM' },
          { label: 'Trained Brain Network Shift', note: 'Frontoparietal Control ↓ · Dorsal Attention ↓ · Default Network ↑' },
          { label: 'Metacognition & Flow', note: 'Metacognition = thinking about thinking · Flow = deep optimal immersion' }
        ]
      },
      {
        heading: 'Gardner’s 8 Multiple Intelligences',
        compactTags: true,
        items: [
          { label: 'Verbal-Linguistic' },
          { label: 'Logical-Mathematical' },
          { label: 'Visual-Spatial' },
          { label: 'Musical' },
          { label: 'Naturalistic' },
          { label: 'Bodily-Kinesthetic' },
          { label: 'Interpersonal (Reading others)' },
          { label: 'Intrapersonal (Self-insight)' }
        ]
      },
      {
        heading: 'Sternberg’s Triarchic Theory (3 Facets)',
        items: [
          { label: 'Componential (Analytical)', note: 'Abstract logic, math & academic problem solving' },
          { label: 'Experiential (Creative)', note: 'Divergent thinking in novel unfamiliar situations' },
          { label: 'Contextual (Practical)', note: '"Street smarts": adapting, shaping, or choosing real environments' }
        ]
      }
    ]
  },
  {
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    title: 'Setting Goals for Success',
    coreLine: 'Motivation & Maslow + Bandura Efficacy (4) + Dweck Mindset (1–10 Fixed / 11–20 Growth) + SMART Goals.',
    groups: [
      {
        heading: 'Motivation & Maslow’s Hierarchy (Bottom -> Top)',
        items: [
          { label: 'Motivation', note: 'Need or desire (Nature + Nurture) that energizes and directs behavior' },
          { label: 'Tier 1 · Physiological', note: 'Most basic: food, water, air, sleep' },
          { label: 'Tier 2 · Safety', note: 'Security, shelter, stability' },
          { label: 'Tier 3 · Love & Belonging' },
          { label: 'Tier 4 · Esteem' },
          { label: 'Tier 5 · Self-Actualization' }
        ]
      },
      {
        heading: 'Bandura’s Self-Efficacy (vs. Self-Esteem)',
        items: [
          { label: 'Self-Efficacy vs. Self-Esteem', note: 'Efficacy = task capability judgment · Esteem = overall self-worth' },
          { label: '1. Mastery Experiences', note: 'Strongest source: your own wins over real obstacles' },
          { label: '2. Social Modeling', note: 'Seeing similar peers succeed via effort' },
          { label: '3. Social Persuasion', note: 'Credible encouragement + strategy coaching' },
          { label: '4. States of Physiology', note: 'Reading heart rate/nerves as readiness, not failure' }
        ]
      },
      {
        heading: 'Dweck’s Mindset & Locke-Latham SMART Goals',
        items: [
          { label: 'Fixed vs. Growth Mindset', note: 'Fixed = static ability, avoids feedback · Growth = trainable via effort & feedback' },
          { label: 'Dweck 20-Item Scale', note: 'Items 1–10 = Fixed Mindset · Items 11–20 = Growth Mindset' },
          { label: 'Locke & Latham 5 Principles', note: 'Clarity · Challenge · Commitment · Feedback · Task Complexity (beats "do your best")' },
          { label: 'S.M.A.R.T.', note: 'Specific · Measurable · Attainable · Relevant · Time-bound' },
          { label: '7-Step Plan Your Week', note: 'Daily 7:00 AM–8:00 PM execution blocks' }
        ]
      }
    ]
  },
  {
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    title: 'Emotions: Components, Theories & Functions',
    coreLine: 'Emotions are signals (not bugs) · Emotion -> Feeling -> Mood · 4 Components · 5 Theories · 6 Functions.',
    groups: [
      {
        heading: 'Emotion vs. Feeling vs. Mood (Shortest -> Longest)',
        items: [
          { label: 'Emotions', note: 'Brief, intense, trigger-driven + strong body arousal' },
          { label: 'Feelings', note: 'Longer conscious interpretation after personal meaning' },
          { label: 'Moods', note: 'Sustained, mild background state (hours/days) · no sharp trigger' }
        ]
      },
      {
        heading: '4 Components of Emotion',
        items: [
          { label: 'Physiological Arousal', note: 'Heart rate, sweating, pupils, breathing' },
          { label: 'Cognitive Appraisal', note: 'Mental assessment of personal meaning' },
          { label: 'Behavioral Expression', note: 'Visible facial, vocal & body actions' },
          { label: 'Subjective Experience', note: 'Private inner feeling' }
        ]
      },
      {
        heading: '5 Theories of Emotion',
        items: [
          { label: 'James-Lange', note: 'Stimulus -> Body arousal FIRST -> Felt emotion' },
          { label: 'Cannon-Bard', note: 'Stimulus -> Body arousal + Felt emotion SIMULTANEOUSLY' },
          { label: 'Schachter-Singer (Two-Factor)', note: 'Arousal + Conscious Context Label -> Specific emotion' },
          { label: 'Zajonc & LeDoux (Slide 11)', note: 'Instant pre-cognitive "low road" reaction BEFORE appraisal' },
          { label: 'Lazarus (Slide 11)', note: 'Cognitive appraisal ("dangerous or wind?") defines emotion · (Watch Slide 12 swap trap!)' }
        ]
      },
      {
        heading: '6 Functions of Emotions',
        compactTags: true,
        items: [
          { label: 'Survival' },
          { label: 'Decision-Making' },
          { label: 'Communication' },
          { label: 'Relationship-Building' },
          { label: 'Motivation & Action' },
          { label: 'Adaptation' }
        ]
      }
    ]
  },
  {
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    title: 'Emotional Intelligence & Regulation',
    coreLine: 'Goleman (4) + AGPD styles + Early Reappraisal beats Late Suppression + Healthy Covert & Overt tactics.',
    groups: [
      {
        heading: 'EI Theorists & Goleman’s 4 Quadrants',
        items: [
          { label: 'Bar-On (1997)', note: 'Non-cognitive capabilities for coping with environmental demands' },
          { label: 'Mayer et al. (2004)', note: 'Understanding emotions to guide perception & growth' },
          { label: 'Goleman (1998)', note: 'Recognizing own & others’ feelings, motivating self & managing emotions' },
          { label: 'Goleman 4 Quadrants', note: 'Self-Awareness · Self-Management · Social Awareness · Relationship Management' }
        ]
      },
      {
        heading: 'AGPD Work Tendencies (20-Item Inventory)',
        items: [
          { label: 'A · Action', note: 'Dives straight into action' },
          { label: 'G · Goal-Directed', note: 'Sets big-picture purpose/outcome first' },
          { label: 'P · People-Person', note: 'Prioritizes team harmony & morale' },
          { label: 'D · Detailed', note: 'Checks facts, structure & specs first' }
        ]
      },
      {
        heading: 'Regulation Mechanisms & Strategies',
        items: [
          { label: 'Cognitive Reappraisal', note: 'Reframes meaning EARLY before spike (healthy, lowers stress)' },
          { label: 'Suppression', note: 'Masks face/denies feeling LATE (high body cost; tactical use only)' },
          { label: 'Covert / Cognitive Tactics', note: 'Healthy: Acceptance, Distraction · Unhealthy: Rumination, Experiential Avoidance' },
          { label: 'Overt / Behavioral Tactics', note: 'Healthy: Exercise, Social Activities · Unhealthy: Behavioral Avoidance, Substance Abuse, Emotional Eating' }
        ]
      },
      {
        heading: '6 Qualities of Emotional Maturity',
        compactTags: true,
        items: [
          { label: 'Self-Control' },
          { label: 'Trustworthiness' },
          { label: 'Conscientiousness' },
          { label: 'Adaptability' },
          { label: 'Innovation' },
          { label: 'Empathy' }
        ]
      }
    ]
  },
  {
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    title: 'Stress Management & Healthy Coping',
    coreLine: 'WHO Stress + Eustress vs. Distress + Selye GAS (Alarm -> Resistance -> Exhaustion) + 6 Coping Protocols.',
    groups: [
      {
        heading: 'Definitions & Stressor Sources',
        items: [
          { label: 'Stress (WHO)', note: 'State of worry or mental tension caused by a difficult situation' },
          { label: 'Stressor vs. Response', note: 'Stressor = external demand · Response = internal body/mind reaction' },
          { label: 'Eustress vs. Distress', note: 'Eustress = positive growth events · Distress = negative overwhelming load' },
          { label: '3 Stressor Sources', note: 'Catastrophes · Significant Life Changes · Daily Hassles (highest cumulative wear)' }
        ]
      },
      {
        heading: '8 Classic Stress Signs & Symptoms',
        compactTags: true,
        items: [
          { label: 'Feeling Anxious' },
          { label: 'Body Pains' },
          { label: 'Difficulty Concentrating' },
          { label: 'Appetite Changes' },
          { label: 'Irritability' },
          { label: 'Headaches' },
          { label: 'Forgetfulness' },
          { label: 'Sleep Changes' }
        ]
      },
      {
        heading: 'Selye (1976) General Adaptation Syndrome (GAS)',
        items: [
          { label: '1. Alarm Reaction', note: 'Brief shock dip, then adrenaline mobilization ("fight or flight")' },
          { label: '2. Resistance', note: 'High sustained coping; outward normalcy masks draining reserves' },
          { label: '3. Exhaustion', note: 'Reserves empty -> crash below baseline (illness & burnout)' }
        ]
      },
      {
        heading: '6 Evidence-Based Coping Tools',
        items: [
          { label: 'S.T.O.P.', note: 'Stop · Take 5 breaths · Observe kindly · Proceed mindfully' },
          { label: '4-7-8 Breathing', note: '4s Inhale · 7s Hold · 8s slow Exhale' },
          { label: 'Cognitive Reframing', note: 'Test thoughts for Accuracy, Evidence & Facts' },
          { label: 'Break Inactivity Cycle', note: 'Low Mood <-> Withdrawal · Small physical movement breaks the loop first' },
          { label: '5-Form Social Support', note: 'Validation · Mutual care · Practical help · Non-problem companionship · Agencies' },
          { label: 'Strengths Wheel', note: 'Map 5 personal coping strengths (1–5) + reflection' }
        ]
      }
    ]
  }
];
