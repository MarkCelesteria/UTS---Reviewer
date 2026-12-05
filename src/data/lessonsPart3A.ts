import { LessonModule } from '../types/course';

export const lessonsPart3A: LessonModule[] = [
  {
    id: '3-1',
    code: 'Module 3.1',
    partTitle: 'Part III · Managing & Caring for the Self',
    title: 'Learning to Be a Better Student',
    subtitle: 'Cognition, Atkinson-Shiffrin memory, Gardner & Sternberg intelligences, neuroplasticity, sleep consolidation, and metacognition',
    readingTime: '22 min read',
    pdfLabel: '3-1 Learning to be a better student (2026)',
    overview:
      'Studying harder without understanding how your brain encodes, trims, myelinated, and consolidates memory wastes hours. This module demystifies cognition (Ashcraft & Radavansky, 2010), traces the 3-stage Atkinson-Shiffrin memory pipeline, contrasts Howard Gardner’s 8 Multiple Intelligences with Robert Sternberg’s Triarchic Theory, unpacks physical brain changes via neuroplasticity and sleep reverse-firing, and builds metacognitive study mastery.',
    sections: [
      {
        id: '3-1-intuition',
        title: 'Why Cognition & Memory Mechanics Matter: Replacing Passive Cramming',
        kind: 'intuition',
        paragraphs: [
          'Most college students confuse re-reading highlighted slides with learning. They assume information flows into the brain like copying files onto a USB flash drive. In reality, Ashcraft & Radavansky (2010) define Cognition as a complex, active array of mental processes involved in remembering, perceiving, thinking, and deciding how to employ those processes.',
          'Your brain starts life with roughly 100 billion neurons at birth, then spends childhood through adulthood aggressively running Synaptic Pruning—trimming unused connections so energy flows only to pathways you repeatedly use. Think of walking through a dense forest: the first time you cut a new path through thick vines, progress feels slow, exhausting, and disorienting. Walk that same route fifty times, and weeds flatten into a clear, effortless trail.',
          'Physically, learning is not invisible willpower—it leaves measurable structural signatures. Repeated practice thickens the insulating Myelin Sheath wrapped around axons, boosts electrochemical firing efficiency across synapses, shifts brain network activity, and even triggers the hippocampus to fire in reverse while you sleep.'
        ],
        callout: {
          title: 'Dense Forest & Myelin Principle',
          body: 'Continuous deliberate practice physically thickens the myelin sheath around neural pathways, turning slow, effortful cognitive bushwhacking into rapid, automatic skill execution.',
          variant: 'info'
        }
      },
      {
        id: '3-1-mechanics',
        title: 'Formal Mechanics: 3-Stage Memory, Intelligence Theories & Neurobiology',
        kind: 'mechanics',
        paragraphs: [
          'The Atkinson-Shiffrin Memory Model maps how fleeting sensory data becomes durable exam recall across three distinct systems. (1) Sensory Memory registers raw physical and chemical stimuli from the environment for a fraction of a second to a couple of seconds. Only stimuli you select via Attention & Encoding pass forward into (2) Short-Term / Working Memory—a temporary workspace lasting roughly 10 to 15 seconds (up to 1 minute without interference). You keep items alive inside working memory through Maintenance Rehearsal (repeating a formula aloud), while deeper Encoding—or effortless automatic processing of vivid experiences—transfers knowledge into (3) Long-Term Memory, a virtually permanent archive accessed later via Retrieval back into working memory.',
          'At the cellular level, signals travel as electrochemical impulses down an Axon to the Axon Terminal, cross the microscopic Synapse gap via Neurotransmitters (especially acetylcholine, glutamate, dopamine, and norepinephrine), and bind to neighboring Dendrites toward the Cell Body. Neuroplasticity refers to the brain’s lifelong capacity to adapt by adding new neurons, building fresh interconnections, and reorganizing processing zones. Notably, training alters large-scale brain networks: activity decreases in the Frontoparietal Control Network and Dorsal Attention Network (fewer effortful control bottlenecks needed once mastered) while activity increases in the Default Network.',
          'Restorative Sleep acts as the hidden engine of consolidation: transferring fragile Short-Term Memory traces into durable Long-Term Memory. Remarkably, neuroscientists observe the Hippocampus firing in reverse during sleep—receiving fewer incoming sensory signals from neighboring regions so it can recharge and dramatically boost neural connection and firing power. Psychological mastery is then sustained by Flow (full immersion, deep focus, and intrinsic enjoyment) and Metacognition ("thinking about thinking"—actively monitoring which study strategies work and adjusting when comprehension stalls).'
        ],
        formalRules: [
          {
            label: 'Atkinson-Shiffrin Pipeline',
            detail: 'External Stimulus -> Sensory Memory -> [Attention / Encoding] -> Working Memory (10–15s, max ~1 min; sustained by Maintenance Rehearsal) <-> [Encoding / Retrieval] <-> Long-Term Memory.'
          },
          {
            label: 'Synaptic Neurotransmitters',
            detail: '4 key chemical messengers across the synapse: Acetylcholine, Glutamate, Dopamine, and Norepinephrine.'
          },
          {
            label: 'Gardner’s 8 Multiple Intelligences',
            detail: 'Verbal-Linguistic, Logical-Mathematical, Visual-Spatial, Musical, Naturalistic, Bodily-Kinesthetic, Interpersonal, and Intrapersonal.'
          },
          {
            label: 'Sternberg’s Triarchic Theory',
            detail: '1) Componential (Analytical: abstract/logical, verbal & math), 2) Experiential (Creative: divergent thinking in novel situations), 3) Contextual (Practical: "street smart" adaptation, shaping, or choosing real-world environments).'
          },
          {
            label: 'Training Network Shift',
            detail: 'After deliberate learning: Frontoparietal Control Network ↓ & Dorsal Attention Network ↓ (automation); Default Network ↑.'
          }
        ]
      },
      {
        id: '3-1-edge-cases',
        title: 'Nuances: Why Maintenance Rehearsal Fails Alone & Sleep Reverse-Firing',
        kind: 'edge-cases',
        paragraphs: [
          'Notice a critical limitation in the Atkinson-Shiffrin model: Maintenance Rehearsal keeps information circulating inside Working Memory (for instance, repeating an OTP code until you type it), but shallow repetition barely builds meaningful hooks in Long-Term Memory. As soon as an exam proctor asks a twisted application question or distracts you for 30 seconds, un-encoded facts evaporate. True Encoding links new concepts to prior schemas via examples, self-testing, and visual analogies.',
          'Why does pulling an all-nighter sabotage exam performance even when you "covered all slides"? Because consolidation from Short-Term Memory into Long-Term Memory depends heavily on sleep cycles where the hippocampus disconnects from busy waking neighbor signals and fires in reverse. Skipping sleep robs your synapses of both recharge recovery and reverse-firing consolidation, leaving memories stuck in volatile, interference-prone buffers.',
          'Finally, compare Howard Gardner’s pluralistic model (8 distinct intelligences ranging from Bodily-Kinesthetic to Intrapersonal/self-insight) against Robert Sternberg’s 3-part functional model. Sternberg emphasizes that a high IQ score mainly measures Componential (Analytical) intelligence—yet career and academic resilience equally rely on Experiential (Creative) problem-solving for unfamiliar tasks and Contextual (Practical) intelligence for navigating real environments, choosing supportive study groups, or reshaping bad habits.'
        ]
      },
      {
        id: '3-1-traps',
        title: 'Common Exam Traps in Learning & Cognition',
        kind: 'exam-traps',
        paragraphs: [
          'Trap 1 — Confusing Working Memory Duration: Exam questions test the standard window: ~10–15 seconds without rehearsal (up to ~1 minute). Never pick "several hours" or "milliseconds" (milliseconds belongs to Sensory Memory!).',
          'Trap 2 — Reversing Training Network Activity Changes: After skill training, Frontoparietal Control Network and Dorsal Attention Network activity DECREASE (because the task demands less strained executive policing), while Default Network activity INCREASES.',
          'Trap 3 — Mixing Up Interpersonal vs. Intrapersonal (Gardner) or Componential vs. Contextual (Sternberg): Interpersonal = understanding OTHER people; Intrapersonal = deep insight into ONESELF. Contextual (Practical) = street-smart adaptation/shaping environments; Componential (Analytical) = textbook logic/math analysis.'
        ]
      }
    ],
    definitions: [
      {
        id: 'def-cognition',
        term: 'Cognition',
        source: 'Ashcraft & Radavansky (2010)',
        definition: 'The complex array of mental processes involved in remembering, perceiving, and thinking, plus the active ways individuals employ those processes.',
        examNote: 'Includes both the mental processes AND how you deploy them.'
      },
      {
        id: 'def-neuroplasticity',
        term: 'Neuroplasticity & Synaptic Pruning',
        source: 'Module 3.1 Neurobiology',
        definition: 'Neuroplasticity is the brain’s physical adaptation via new neurons, interconnections, and reorganization after learning; synaptic pruning trims unused birth-era connections (~100B neurons) through adulthood.',
        examNote: 'Proof that intelligence and study capacity physically remodel brain wiring.'
      },
      {
        id: 'def-myelin',
        term: 'Myelin Sheath & Reverse Firing',
        source: 'Module 3.1 Sleep & Practice Mechanics',
        definition: 'Myelin sheath insulates axons and thickens with continuous practice to speed neural signaling; during sleep, the hippocampus fires in reverse with reduced neighbor input to recharge and consolidate STM into LTM.',
        examNote: 'Core biological justification against all-nighter cramming.'
      },
      {
        id: 'def-sternberg',
        term: 'Sternberg’s Triarchic Theory',
        source: 'Robert Sternberg',
        definition: 'Threefold model of intelligence: Componential (Analytical: logic/verbal/math), Experiential (Creative: divergent novel solutions), and Contextual (Practical: street-smart adaptation/shaping environments).',
        examNote: 'Contrast with Gardner’s 8 independent Multiple Intelligences.'
      },
      {
        id: 'def-metacognition-flow',
        term: 'Metacognition & Flow',
        source: 'Module 3.1 Study Psychology',
        definition: 'Metacognition is "thinking about thinking"—monitoring and steering your own learning strategies. Flow is a state of total immersion, deep focus, engagement, and enjoyment during a well-matched challenge.',
        examNote: 'Metacognition selects the study method; Flow sustains effortless concentration.'
      }
    ],
    walkthroughs: [
      {
        id: 'wt-3-1-1',
        moduleId: '3-1',
        title: 'Case 1: Fixing the "Read-It-5-Times-But-Blanked-Out" Exam Failure',
        problemType: 'Memory Pipeline & Sleep Diagnostics',
        setup: 'Paolo reads his psychology PDF five times between 11:00 PM and 4:00 AM, highlighting definitions while watching TikTok clips beside his laptop. He walks into an 8:00 AM quiz feeling confident, sees an applied question, and completely blanks out.',
        question: 'Trace every failure point in Paolo’s study session using Atkinson-Shiffrin Memory, Neuroplasticity/Sleep, and Metacognition.',
        steps: [
          {
            stepNumber: 1,
            title: 'Audit Sensory -> Working Memory Attention Bottleneck',
            whatHappens: 'Splitting attention with TikTok clips interrupted selective attention and deep encoding between Sensory Memory and Working Memory.',
            whyItWorks: 'Information entering Working Memory decays in 10–15 seconds unless deliberately attended and meaningfully encoded.'
          },
          {
            stepNumber: 2,
            title: 'Diagnose Shallow Rehearsal vs. True Encoding',
            whatHappens: 'Passive highlighting relied on temporary visual familiarity (maintenance-level processing) rather than semantic encoding into Long-Term Memory for flexible retrieval.',
            whyItWorks: 'Applied exam items require retrieving structured concepts from LTM back into Working Memory—not recognizing highlighted colors.'
          },
          {
            stepNumber: 3,
            title: 'Identify Sleep Deprivation Sabotage',
            whatHappens: 'Sleeping under 4 hours blocked hippocampal reverse firing and STM-to-LTM consolidation.',
            whyItWorks: 'Without deep sleep, the hippocampus cannot disconnect from waking interference to recharge and strengthen synaptic connections.'
          }
        ],
        finalTakeaway: 'Replace late-night passive highlighting with phone-free spaced retrieval practice, thick myelination via active recall over multiple days, and full 7–8 hour sleep consolidation.'
      },
      {
        id: 'wt-3-1-2',
        moduleId: '3-1',
        title: 'Case 2: Matching Learners to Gardner & Sternberg Profiles',
        problemType: 'Intelligence Theory Classification',
        setup: 'Student A scores moderately on calculus exams yet effortlessly negotiates noisy dorm rules, picks quiet library corners, and lands internships through practical street smarts. Student B struggles on textbook formulas until she turns memory steps into rhythmic lyrics and color-coded spatial flowcharts.',
        question: 'Classify Student A under Sternberg’s Triarchic Theory and Student B under Gardner’s Multiple Intelligences.',
        steps: [
          {
            stepNumber: 1,
            title: 'Classify Student A (Sternberg)',
            whatHappens: 'Student A demonstrates strong Contextual (Practical) Intelligence rather than purely Componential (Analytical) test-taking.',
            whyItWorks: 'Contextual intelligence governs adapting to, shaping, and selecting real-world environments ("street smarts").'
          },
          {
            stepNumber: 2,
            title: 'Classify Student B (Gardner)',
            whatHappens: 'Student B leverages Musical intelligence (rhythmic lyrics) and Visual-Spatial intelligence (color-coded flowcharts) alongside Intrapersonal metacognition to bypass weak pure verbal/logical presentation.',
            whyItWorks: 'Gardner’s 8 intelligences operate independently—translating dry text into spatial diagrams and rhythm unlocks parallel encoding pathways.'
          }
        ],
        finalTakeaway: 'Student A exemplifies Sternberg’s Contextual (Practical) Intelligence; Student B activates Gardner’s Musical and Visual-Spatial intelligences.'
      }
    ],
    slideBreakdown: [
      { slideRange: 'Slides 1–5', title: 'Cognition & Atkinson-Shiffrin Memory Stages', summary: 'Defines Cognition (Ashcraft & Radavansky, 2010) and details Sensory, Working (10–15s/1min), and Long-Term Memory loops.' },
      { slideRange: 'Slides 6–12', title: 'Gardner’s 8 Intelligences & Sternberg’s Triarchic Theory', summary: 'Compares 8 distinct Multiple Intelligences with Componential, Experiential, and Contextual intelligences.' },
      { slideRange: 'Slides 13–17', title: 'Neurobiology of Learning: Neurons, Networks, Sleep & Myelin', summary: 'Explains synaptic pruning (~100B neurons), 4 key neurotransmitters, FPN/DAN vs. Default Network shifts, reverse hippocampal firing in sleep, and myelin thickening.' },
      { slideRange: 'Slides 18–20', title: 'Flow, Metacognition & Dense Forest Analogy', summary: 'Integrates effortless Flow immersion, Metacognitive self-monitoring, and trail-clearing repetition.' }
    ],
    relatedComparisonIds: ['comp-memory-stages', 'comp-intelligences']
  },
  {
    id: '3-2',
    code: 'Module 3.2',
    partTitle: 'Part III · Managing & Caring for the Self',
    title: 'Setting Goals for Success',
    subtitle: 'Motivation & Maslow, Bandura’s Self-Efficacy, Dweck’s Growth Mindset, Locke & Latham’s Goal-Setting, and SMART planning',
    readingTime: '20 min read',
    pdfLabel: '3-2 Setting Goals for Success',
    overview:
      'Setting goals changes nothing if your underlying beliefs collapse at the first bad grade. This chapter unites four foundational psychological pillars: Motivation & Maslow’s Hierarchy, Albert Bandura’s Self-Efficacy Theory (with its 4 sources), Carol Dweck’s Growth vs. Fixed Mindset framework (including the 20-item Mindset Assessment), and Locke & Latham’s Goal-Setting Theory paired with the SMART system and weekly time architecture.',
    sections: [
      {
        id: '3-2-intuition',
        title: 'Why Goals Fail Without Psychological Architecture: Nature, Nurture & Belief',
        kind: 'intuition',
        paragraphs: [
          'Every semester starts with identical resolutions ("I will get straight As"), yet half of those resolutions vanish before midterms. Why? Because a Goal—defined as a target directing behavior within a defined timeframe—can energize satisfaction when achieved, yet trigger crippling frustration when poorly structured or paired with fragile beliefs.',
          'Behind every sustained effort sits Motivation: a need or desire that energizes and directs behavior toward a goal, emerging from both Nature (biological bodily pushes like hunger, fatigue, and arousal) and Nurture (learned cognitive expectations and cultural pulls). Maslow’s Hierarchy of Needs shows that higher Self-Actualization goals struggle to dominate attention if foundational Physiological, Safety, Love/Belonging, or Esteem needs sit completely unmet.',
          'Even when needs are met, three psychological engines determine whether you persist after a setback: (1) Albert Bandura’s Self-Efficacy ("Can I influence this outcome?"), (2) Carol Dweck’s Mindset ("Can my intelligence grow through training, or is it carved in stone?"), and (3) Locke & Latham’s Goal Structure ("Is my target crystal clear, challenging, and feedback-driven—or vague fluff?").'
        ],
        callout: {
          title: 'Core Locke & Latham Finding',
          body: 'Specific, measurable, challenging goals consistently outperform vague instructions like "just do your best."',
          variant: 'info'
        }
      },
      {
        id: '3-2-mechanics',
        title: 'Formal Theories: Maslow, Bandura (4 Sources), Dweck & Locke-Latham (SMART + 5 Principles)',
        kind: 'mechanics',
        paragraphs: [
          'Albert Bandura (1994) defines Self-Efficacy as people’s beliefs about their capabilities to exercise control over their own level of functioning and over events that affect their lives. Students high in self-efficacy treat difficult tasks as challenges to master rather than threats to avoid, fueling intrinsic motivation. Crucially, Bandura specifies 4 concrete Sources of Self-Efficacy: (1) Mastery Experiences (the strongest source: successfully overcoming real obstacles yourself), (2) Social Modeling / Vicarious Experiences (seeing peers similar to you succeed through sustained effort), (3) Social Persuasion (credible mentors or peers affirming your capability while coaching real strategies), and (4) States of Physiology (interpreting racing heartbeats or exam nerves accurately—reading arousal as readiness rather than catastrophic inadequacy).',
          'Carol Dweck’s Mindset Theory separates learners into Fixed Mindset vs. Growth Mindset. A Fixed Mindset assumes intelligence and talent are static traits ("you either have math brains or you don’t"); consequently, struggle feels like humiliating proof of low ability, effort looks useless past a perceived ceiling, and negative feedback is avoided or treated as an attack. A Growth Mindset treats intelligence as variable and malleable—expandable through deliberate effort, coaching, and strategy tweaks—so negative feedback becomes diagnostic fuel.',
          'Finally, Edwin Locke & Gary Latham’s Goal-Setting Theory proves that goal quality directly regulates effort and persistence through 5 Principles: Clarity (unambiguous targets), Challenge (high enough to spark engagement without impossible despair), Commitment (personal buy-in), Feedback (regular checkpoints showing progress), and Task Complexity (breaking intricate projects into manageable time blocks so overload doesn’t paralyze action). Practically, students operationalize clarity using the SMART rubric—Specific, Measurable, Attainable, Relevant, Time-bound—and anchor execution in structured weekly schedules (like the 7-step "Plan Your Week" framework across daily 7:00 AM–8:00 PM blocks).'
        ],
        formalRules: [
          {
            label: 'Maslow’s Hierarchy (Bottom -> Top)',
            detail: 'Physiological -> Safety -> Love & Belonging -> Esteem -> Self-Actualization.'
          },
          {
            label: 'Bandura’s 4 Efficacy Sources',
            detail: '1. Mastery Experiences | 2. Social Modeling | 3. Social Persuasion | 4. States of Physiology.'
          },
          {
            label: 'Dweck’s 20-Item Mindset Scale',
            detail: 'Scored 0–3 (Strongly Disagree to Strongly Agree): Items 1–10 measure Fixed Mindset beliefs (reverse-interpretable); Items 11–20 measure Growth Mindset beliefs.'
          },
          {
            label: 'Locke & Latham’s 5 Principles',
            detail: 'Clarity · Challenge · Commitment · Feedback · Task Complexity.'
          },
          {
            label: 'SMART Framework',
            detail: 'Specific · Measurable · Attainable · Relevant · Time-bound.'
          }
        ]
      },
      {
        id: '3-2-edge-cases',
        title: 'Nuances: Self-Efficacy vs. Self-Esteem & Empty "Growth" Slogans',
        kind: 'edge-cases',
        paragraphs: [
          'Students frequently confuse Self-Efficacy (Bandura) with general Self-Esteem. Self-Esteem is a broad emotional appraisal of overall self-worth ("I like myself"), whereas Self-Efficacy is a task-specific capability judgment ("I can solve three constitutional citizenship problems under a 10-minute timer"). You can hold warm general self-esteem yet possess low self-efficacy in statistics—and vice versa.',
          'Similarly, Carol Dweck warns against "false growth mindset"—merely telling students "try harder!" when their study strategy is broken. True Growth Mindset combines belief in malleability with smarter feedback-driven strategies, help-seeking, and realistic step progression (Locke & Latham’s Task Complexity principle).',
          'Look closely at Bandura’s 4th source, States of Physiology: why does physiology affect efficacy? Imagine standing before a class presentation with sweaty palms. Two students feel identical sympathetic arousal, yet one thinks "My shaking means I am incompetent and going to fail" (plummeting self-efficacy), while the other recognizes "My body is mobilizing adrenaline to keep me sharp" (protecting efficacy). Reinterpreting bodily stress cues transforms physiology from a saboteur into an ally.'
        ]
      },
      {
        id: '3-2-traps',
        title: 'Common Exam Traps in Goal-Setting & Motivation',
        kind: 'exam-traps',
        paragraphs: [
          'Trap 1 — Misidentifying Bandura’s 4 Sources in Scenarios: Watching a classmate with similar background master coding = Social Modeling (vicarious). Getting an encouraging coach feedback = Social Persuasion. Actually solving a tough problem yourself = Mastery Experience (most powerful!). Calming breathing/reframing exam butterflies = States of Physiology.',
          'Trap 2 — Accepting "Do Your Best" as a Good Locke-Latham Goal: Locke & Latham explicitly demonstrated that vague "do my best" intentions produce weaker performance than clear, measurable, challenging targets.',
          'Trap 3 — Confusing SMART Letters: Remember "A" stands for Attainable (achievable/realistic), "R" for Relevant (aligned with your broader values/course aims), and "T" for Time-bound (explicit deadline)—do not confuse with random synonyms when grading goal statements.'
        ]
      }
    ],
    definitions: [
      {
        id: 'def-self-efficacy',
        term: 'Self-Efficacy',
        source: 'Albert Bandura (1994)',
        definition: 'A person’s belief in their capability to produce designated levels of performance and influence events affecting their life; built via mastery experiences, social modeling, social persuasion, and physiological states.',
        examNote: 'Mastery experiences are the single strongest builder of lasting efficacy.'
      },
      {
        id: 'def-growth-fixed-mindset',
        term: 'Growth vs. Fixed Mindset',
        source: 'Carol Dweck',
        definition: 'Fixed Mindset views intelligence as static and feedback as threatening; Growth Mindset views ability as developable through training, effort, and feedback.',
        examNote: 'Examines how students react to failure, effort, and critical feedback.'
      },
      {
        id: 'def-goal-setting-theory',
        term: 'Goal-Setting Theory (5 Principles)',
        source: 'Edwin Locke & Gary Latham',
        definition: 'Theory establishing that performance peaks when goals satisfy Clarity, Challenge, Commitment, Feedback, and manageable Task Complexity—far beating vague "do my best" aims.',
        examNote: 'Watch for all 5 principles plus SMART translation.'
      },
      {
        id: 'def-maslow-hierarchy',
        term: 'Maslow’s Hierarchy of Needs',
        source: 'Abraham Maslow',
        definition: 'Five-tier motivational progression from Physiological survival, Safety, Love/Belonging, and Esteem up to Self-Actualization.',
        examNote: 'Higher growth pursuits compete poorly when lower physiological/safety tiers are threatened.'
      }
    ],
    walkthroughs: [
      {
        id: 'wt-3-2-1',
        moduleId: '3-2',
        title: 'Case 1: Rebuilding a Failing Student’s Self-Efficacy Using All 4 Bandura Sources',
        problemType: 'Bandura Intervention Design',
        setup: 'After failing her first quantitative reasoning midterm, Nadine whispers, "I’m just not a numbers person; my heart pounds the second I see equations," and stops attending tutorials.',
        question: 'Diagnose Nadine’s mindset, then design a step-by-step recovery intervention activating every one of Bandura’s 4 Self-Efficacy sources.',
        steps: [
          {
            stepNumber: 1,
            title: 'Identify Dweck Fixed Mindset & Physiological Misreading',
            whatHappens: 'Saying "not a numbers person" reflects Fixed Mindset; equating a pounding heart with inevitable failure misreads Physiological State.',
            whyItWorks: 'Reframing math skill as trainable (Growth Mindset) and viewing heartbeat arousal as focus readiness lowers threat avoidance.'
          },
          {
            stepNumber: 2,
            title: 'Deploy Social Modeling & Social Persuasion',
            whatHappens: 'Pair Nadine with a sophomore peer tutor who also bombed Quiz 1 before passing (Social Modeling) and provides honest, strategy-focused encouragement (Social Persuasion).',
            whyItWorks: 'Seeing a relatable peer succeed proves improvement is feasible, while credible feedback sustains initial re-entry.'
          },
          {
            stepNumber: 3,
            title: 'Engineer an Early Mastery Experience',
            whatHappens: 'Assign 5 scaffolded Tier-1 practice problems Nadine solves independently before moving to exam-level complexity.',
            whyItWorks: 'Personal Mastery Experience delivers undeniable proof of capability—the strongest driver of enduring Self-Efficacy.'
          }
        ],
        finalTakeaway: 'Shift Fixed -> Growth Mindset, reframe physiological arousal, add peer modeling + coaching persuasion, and lock in graded Mastery Experiences.'
      },
      {
        id: 'wt-3-2-2',
        moduleId: '3-2',
        title: 'Case 2: Converting a Vague Wish into a Locke-Latham SMART Action Plan',
        problemType: 'SMART & 5-Principle Goal Engineering',
        setup: 'Carlo writes on his planner: "I want to do better in Understanding the Self and feel less stressed before finals."',
        question: 'Audit why Carlo’s statement fails Locke & Latham’s criteria and transform it step-by-step into a valid SMART goal with Feedback & Task Complexity.',
        steps: [
          {
            stepNumber: 1,
            title: 'Diagnose Missing Clarity & Measurability',
            whatHappens: '"Do better" has zero numeric benchmark, zero deadline, and no concrete weekly behavior.',
            whyItWorks: 'Locke & Latham show vague "do better" wishes fail to direct sustained attention or trigger self-correction.'
          },
          {
            stepNumber: 2,
            title: 'Rewrite Using All 5 SMART Criteria',
            whatHappens: '"By Sunday at 6:00 PM for the next 4 weeks, complete 25 practice MCQs across Modules 2.4–3.3.3 every Wednesday and Saturday (4:00–5:00 PM block), scoring at least 85% before the June 12 final exam."',
            whyItWorks: 'Specific (25 MCQs/modules), Measurable (85% score + 2x/wk), Attainable (2 hours/wk), Relevant (prepares directly for finals), Time-bound (4 weeks / June 12).'
          },
          {
            stepNumber: 3,
            title: 'Add Feedback & Task Complexity Controls',
            whatHappens: 'Log missed question rationales after every session (Feedback) and study 1 module per week instead of cramming all 7 at once (Task Complexity).',
            whyItWorks: 'Feedback corrects weak mental models early, while chunking prevents cognitive overwhelm.'
          }
        ],
        finalTakeaway: 'Vague ambition becomes high-reliability performance once locked to Specific/Measurable/Attainable/Relevant/Time-bound metrics plus weekly feedback.'
      }
    ],
    slideBreakdown: [
      { slideRange: 'Slides 1–4', title: 'Goals, Motivation (Nature/Nurture) & Maslow’s Hierarchy', summary: 'Defines goal failure vs. satisfaction, nature/nurture pulls, and the 5-tier Maslow pyramid.' },
      { slideRange: 'Slides 5–9', title: 'Bandura’s Self-Efficacy & Dweck’s Mindset Theory', summary: 'Covers Bandura (1994) + 4 sources and Dweck’s Growth vs. Fixed Mindset + 20-item Mindset Assessment.' },
      { slideRange: 'Slides 10–15', title: 'Locke & Latham, SMART Goals & Weekly Planning', summary: 'Details the 5 Goal-Setting Principles, SMART formula, 7-step Plan Your Week tool, 7am–8pm timetable, and Short/Long-term worksheet.' }
    ],
    relatedComparisonIds: ['comp-mindset', 'comp-efficacy-sources']
  }
];
