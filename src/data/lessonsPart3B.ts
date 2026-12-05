import { LessonModule } from '../types/course';

export const lessonsPart3B: LessonModule[] = [
  {
    id: '3-3-1',
    code: 'Module 3.3.1',
    partTitle: 'Part III · Taking Charge of One’s Health',
    title: 'Emotions: Components, Theories & Functions',
    subtitle: 'Emotions vs. feelings vs. moods, the 4 emotional components, 5 classical & appraisal theories, and 6 survival-to-social functions',
    readingTime: '19 min read',
    pdfLabel: '3-3.1 Taking Charge of the Self (Emotions)',
    overview:
      'Why does your heart pound before you even consciously name fear, and why does lingering gloom color an entire Tuesday even without an obvious trigger? This module rigorously separates Emotions, Feelings, and Moods; dissects the 4 interacting components of every emotional episode; traces the 5 major psychological theories of emotion (including resolving a critical instructor slide discrepancy between Zajonc/LeDoux and Lazarus); and explains the 6 adaptive functions of emotion.',
    sections: [
      {
        id: '3-3-1-intuition',
        title: 'Why Emotions Exist: Biological Signals Rather Than Bugs',
        kind: 'intuition',
        paragraphs: [
          'Students often treat uncomfortable emotions—test anxiety, anger, embarrassment, grief—like mechanical flaws that need erasing. Modern psychology insists on the opposite truth: "Emotions are not problems to remove, but they are signals to understand."',
          'Without immediate fear, our ancestors would have stood around analyzing whether a rustle in tall grass was a harmless breeze or a predator until it was too late. Without guilt or empathy, human tribes could never sustain trust or repair broken friendships. Without joy and hope, nobody would endure difficult multi-year pursuits.',
          'To manage emotional life intelligently, you first need clean conceptual precision: distinguishing fast, body-mobilizing Emotions from story-shaped Feelings and longer-lasting Moods, then understanding how body arousal and brain appraisal collaborate in real time.'
        ],
        callout: {
          title: 'Core Course Maxim',
          body: 'Emotions are not problems to remove, but they are signals to understand.',
          variant: 'quote'
        }
      },
      {
        id: '3-3-1-mechanics',
        title: 'Formal Mechanics: Emotion vs. Feeling vs. Mood, 4 Components & 5 Theories',
        kind: 'mechanics',
        paragraphs: [
          'First, separate three words people casually treat as synonyms. Emotions are intense, short-lived, stimulus-triggered reactions accompanied by measurable physiological shifts (joy, anger, fear, surprise). Feelings are the conscious, subjective internal experiences that grow out of emotions once colored by your personal interpretations, memories, and beliefs—lastingly longer than the initial spark (warmth, lingering embarrassment, resentment). Moods are low-intensity, sustained background affective states shaping your overall disposition for hours or days, influenced broadly by sleep, physical health, environment, and life circumstances rather than one sharp stimulus.',
          'Second, every full emotional episode recruits 4 coordinated Components: (1) Physiological Arousal (sweating palms, dilated pupils, accelerated heartbeat, rapid breathing), (2) Cognitive Appraisal (your mental assessment/labeling of what the event means for your well-being), (3) Behavioral Expression (observable facial, vocal, and bodily actions—shouting, crying, smiling, laughing, slumping), and (4) Subjective Experience (the private felt quality—feeling disappointed, lonely, happy, or hopeful).',
          'Third, psychologists debate the exact sequence connecting Physiological Arousal, Cognitive Appraisal, and Conscious Emotion across 5 landmark Theories. James-Lange argues the bodily response happens first ("I tremble/heart races -> therefore I feel afraid"). Cannon-Bard argues the brain triggers bodily arousal and subjective emotion simultaneously as parallel outputs. Schachter-Singer (Two-Factor Theory) states emotion equals general physiological arousal PLUS a conscious cognitive label explaining why you are aroused. Zajonc & LeDoux demonstrate an instant "low-road" emotional reaction that can fire directly before conscious appraisal (jumping at a dark shape in the woods prior to thinking). Richard Lazarus argues Cognitive Appraisal ("Is this dangerous or harmless?") defines and shapes the emotion—even rapidly and outside full awareness (e.g., deciding "the rustling sound is just wind" cancels fear).'
        ],
        formalRules: [
          {
            label: '4 Components of Emotion',
            detail: 'Physiological Arousal · Cognitive Appraisal · Behavioral Expression · Subjective Experience.'
          },
          {
            label: 'James-Lange Sequence',
            detail: 'Stimulus -> Bodily Arousal -> Awareness of Bodily Change -> Subjective Emotion.'
          },
          {
            label: 'Cannon-Bard Sequence',
            detail: 'Stimulus -> Simultaneous Bodily Arousal AND Subjective Emotion.'
          },
          {
            label: 'Schachter-Singer (Two-Factor)',
            detail: 'Stimulus -> General Physiological Arousal + Conscious Cognitive Label -> Specific Emotion.'
          },
          {
            label: 'Zajonc / LeDoux vs. Lazarus',
            detail: 'Zajonc & LeDoux: Instant emotional response BEFORE conscious thinking. Lazarus: Cognitive appraisal ("dangerous or benign?") precedes/defines the emotional experience.'
          },
          {
            label: '6 Functions of Emotions',
            detail: '1. Survival | 2. Decision-Making | 3. Communication | 4. Relationship-Building | 5. Motivation & Action | 6. Adaptation.'
          }
        ]
      },
      {
        id: '3-3-1-edge-cases',
        title: 'Critical Exam Clarification: Reconciling Slide 11 vs. Slide 12 (Zajonc/LeDoux vs. Lazarus)',
        kind: 'edge-cases',
        paragraphs: [
          'Pay very sharp attention to a subtle discrepancy inside the Module 3.3.1 slide deck! On Slide 11 (the detailed two-column comparison table), the authoritative textbook psychology mapping is presented accurately: Zajonc & LeDoux describe "Some emotional reactions happen instantly before we even appraise them" (illustrated by instantly flinching at a noise in a dark forest), while Lazarus explains "Cognitive appraisal is always involved in emotions, sometimes unconsciously—is it dangerous or not?" (illustrated by appraising "the sound is just the wind").',
          'However, on Slide 12 (the quick bullet summary table at the bottom), the instructor accidentally swapped those two short phrases—labeling Zajonc/LeDoux as "Thinking first" and Lazarus as "Emotion can happen before thinking"! In standard psychology—and on Slide 11 of the same deck—Robert Zajonc and Joseph LeDoux are famous specifically for proving pre-cognitive/amygdala-first emotion ("emotion before thinking"), whereas Richard Lazarus is the champion of Cognitive Appraisal Theory ("thinking/appraisal defines emotion").',
          'How should you answer on exams? Know the authentic psychological truth (Slide 11: Zajonc/LeDoux = instant reaction before appraisal; Lazarus = cognitive appraisal defines emotion), AND stay alert to whether your instructor grades from Slide 11 or Slide 12 if an ambiguous short-phrase item appears!'
        ],
        callout: {
          title: 'High-Yield Slide Audit Alert',
          body: 'True Psychology (Slide 11): Zajonc/LeDoux = instant pre-appraisal emotion; Lazarus = cognitive appraisal ("is it dangerous?") drives emotion. Watch carefully if Slide 12’s swapped labels ever appear on a recall quiz.',
          variant: 'warning'
        }
      },
      {
        id: '3-3-1-traps',
        title: 'Common Exam Traps in Emotions',
        kind: 'exam-traps',
        paragraphs: [
          'Trap 1 — Confusing Feeling vs. Mood: A Feeling traces back to an identifiable emotion/stimulus and reflects your personal interpretation ("feeling humiliated after tripping in class"), whereas a Mood is diffuse, lower-intensity, and lingers across hours or days ("feeling vaguely irritable all Wednesday after poor sleep").',
          'Trap 2 — Misreading Schachter-Singer’s "Two Factors": Both factors MUST be present: (1) nonspecific physiological arousal AND (2) cognitive labeling of that arousal. Same fast heartbeat + coffee-shop crush label = excitement; same fast heartbeat + dark alley label = fear.',
          'Trap 3 — Overlooking Non-Dramatic Emotion Functions: Students remember Survival and Communication, yet forget Decision-Making (gut warning cues help weigh risks) and Adaptation (adjusting behavior dynamically to changing environments).'
        ]
      }
    ],
    definitions: [
      {
        id: 'def-emotion-feeling-mood',
        term: 'Emotions vs. Feelings vs. Moods',
        source: 'Module 3.3.1 Taxonomy',
        definition: 'Emotions: intense, short-lived, stimulus-driven with strong bodily arousal. Feelings: subjective conscious interpretations of emotions lasting longer. Moods: sustained, lower-intensity background states shaped by health/environment.',
        examNote: 'Ranked shortest/most intense to longest/mildest: Emotion -> Feeling -> Mood.'
      },
      {
        id: 'def-james-lange',
        term: 'James-Lange Theory',
        source: 'Classical Emotion Theory',
        definition: 'States that perception of a stimulus triggers autonomic/bodily responses first, and our awareness of those physiological changes generates the subjective emotion.',
        examNote: 'Body reacts BEFORE emotion is felt ("I run, therefore I am afraid").'
      },
      {
        id: 'def-cannon-bard',
        term: 'Cannon-Bard Theory',
        source: 'Classical Emotion Theory',
        definition: 'States that emotion-arousing stimuli simultaneously trigger both physiological arousal (sympathetic nervous system) and conscious emotional experience independently.',
        examNote: 'Keyword: SIMULTANEOUS (neither causes the other).'
      },
      {
        id: 'def-schachter-singer',
        term: 'Schachter-Singer Two-Factor Theory',
        source: 'Cognitive-Arousal Theory',
        definition: 'Requires two components to produce a specific emotion: physical arousal and a conscious cognitive label interpreting the cause of that arousal.',
        examNote: 'Same arousal + different context label = different emotion.'
      },
      {
        id: 'def-zajonc-lazarus',
        term: 'Zajonc/LeDoux vs. Lazarus',
        source: 'Appraisal Debate (Slide 11)',
        definition: 'Zajonc & LeDoux show rapid, neural-shortcut ("low road") emotional reactions occurring before conscious cognitive appraisal; Lazarus holds that cognitive appraisal ("dangerous or benign?") precedes and defines emotion.',
        examNote: 'Memorize Slide 11’s true definitions and note Slide 12’s accidental swap.'
      }
    ],
    walkthroughs: [
      {
        id: 'wt-3-3-1-1',
        moduleId: '3-3-1',
        title: 'Case 1: Walking Alone Past Midnight — 5 Theories Applied to One Event',
        problemType: 'Emotion Theory Sequence Analysis',
        setup: 'While walking through an unlit campus alley at 11:30 PM, a trash bin clatters loudly right beside your shoes. Your pupils dilate, your heart hammers at 135 bpm, you gasp, and a moment later you recognize a stray cat scurrying away.',
        question: 'Trace how James-Lange, Cannon-Bard, Schachter-Singer, Zajonc/LeDoux, and Lazarus each explain this single moment differently.',
        steps: [
          {
            stepNumber: 1,
            title: 'Apply James-Lange & Cannon-Bard (Timing of Body vs. Fear)',
            whatHappens: 'James-Lange: You jump and heart races first -> noticing your racing heart makes you feel afraid. Cannon-Bard: The bang makes your heart hammer AND makes you feel fear at the exact same instant.',
            whyItWorks: 'James-Lange insists body change causes emotion; Cannon-Bard insists brain sends both signals in parallel.'
          },
          {
            stepNumber: 2,
            title: 'Apply Schachter-Singer (Two Factors)',
            whatHappens: 'Your heart hammers (Factor 1: nonspecific arousal) + your brain checks the dark alley context and labels it "threat/attack" (Factor 2) -> Fear (whereas at a surprise birthday party, identical arousal gets labeled Joy).',
            whyItWorks: 'Arousal provides fuel, while cognitive labeling steers which emotion appears.'
          },
          {
            stepNumber: 3,
            title: 'Apply Zajonc/LeDoux vs. Lazarus (Pre-Appraisal vs. Appraisal)',
            whatHappens: 'Zajonc/LeDoux: Your amygdala fires a blink-fast startle/fear reflex BEFORE you consciously analyze what made the sound. Lazarus: Once your cortex runs appraisal—"Wait, it’s just a stray cat, not dangerous"—that benign cognitive appraisal transforms fear into relief.',
            whyItWorks: 'Captures the dual architecture of fast survival shortcuts (Zajonc/LeDoux) alongside meaning-based re-evaluation (Lazarus).'
          }
        ],
        finalTakeaway: 'Five theories disagree not on whether arousal/feelings exist, but on whether bodily arousal, parallel signaling, cognitive labeling, or instant vs. appraised meaning fires first.'
      },
      {
        id: 'wt-3-3-1-2',
        moduleId: '3-3-1',
        title: 'Case 2: Separating Emotion, Feeling, Mood & the 4 Components',
        problemType: 'Affective Granularity & Components Audit',
        setup: 'After sleeping only 3 hours for two straight nights, Leo feels chronically heavy and irritable all morning (State X). At noon, a classmate drops coffee near Leo’s notes; Leo snaps loudly with clenched fists and flushed cheeks (State Y). Two hours later, Leo replays the scene and sits quietly carrying heavy guilt and regret (State Z).',
        question: 'Identify States X, Y, and Z, and map the 4 Components of Emotion during the noon coffee incident.',
        steps: [
          {
            stepNumber: 1,
            title: 'Classify Mood (X), Emotion (Y), and Feeling (Z)',
            whatHappens: 'State X (morning-long baseline irritability from sleep debt) = Mood. State Y (sharp, brief burst triggered by spilled coffee) = Emotion (anger). State Z (prolonged reflective guilt shaped by personal values) = Feeling.',
            whyItWorks: 'Moods lack a sharp single trigger and endure longest; Emotions spike briefly upon a trigger; Feelings reflect conscious meaning after an emotion.'
          },
          {
            stepNumber: 2,
            title: 'Decompose Noon Incident into the 4 Components',
            whatHappens: 'Physiological Arousal: flushed cheeks, pounding pulse. Cognitive Appraisal: "They ruined my notes carelessly." Behavioral Expression: snapping loudly, clenched fists. Subjective Experience: hot anger followed by guilt.',
            whyItWorks: 'Seeing all four parts lets Leo intervene early (e.g., softening cognitive appraisal before snapping).'
          }
        ],
        finalTakeaway: 'Chronically tired baseline = Mood; sudden spike = Emotion; interpreted moral aftermath = Feeling.'
      }
    ],
    slideBreakdown: [
      { slideRange: 'Slides 1–4', title: 'Emotions vs. Feelings vs. Moods', summary: 'Contrasts trigger specificity, intensity, duration, and biological vs. interpretative drivers.' },
      { slideRange: 'Slides 5–6', title: 'The 4 Components of Emotion', summary: 'Breaks down Physiological Arousal, Cognitive Appraisal, Behavioral Expression, and Subjective Experience.' },
      { slideRange: 'Slides 7–12', title: '5 Theories of Emotion', summary: 'Covers James-Lange, Cannon-Bard, Schachter-Singer, Zajonc/LeDoux, and Lazarus (highlighting Slide 11 vs. 12 alignment).' },
      { slideRange: 'Slides 13–15', title: '6 Adaptive Functions of Emotions', summary: 'Illustrates Survival, Decision-Making, Communication, Relationship-Building, Motivation/Action, and Adaptation.' }
    ],
    relatedComparisonIds: ['comp-emotion-feeling-mood', 'comp-emotion-theories']
  },
  {
    id: '3-3-2',
    code: 'Module 3.3.2',
    partTitle: 'Part III · Taking Charge of One’s Health',
    title: 'Emotional Intelligence & Regulation',
    subtitle: 'Bar-On, Mayer & Goleman EI models, AGPD work styles, Cognitive Reappraisal vs. Suppression, covert/overt strategies, and emotional maturity',
    readingTime: '20 min read',
    pdfLabel: '3-3.2 Taking Charge of the Self (Emotion Intelligence and Regulation)',
    overview:
      'Knowing what an emotion is only solves half the exam—taking charge requires Emotional Intelligence (EI) and deliberate Emotion Regulation. This module compares Bar-On, Mayer, and Goleman’s 4-quadrant EI model, unpacks the 20-item AGPD Work Tendency Inventory, contrasts healthy Cognitive Reappraisal against costly Expressive Suppression, catalogs Covert vs. Overt regulation tactics, and analyzes family/cultural socialization across 5 real student dilemmas.',
    sections: [
      {
        id: '3-3-2-intuition',
        title: 'Why Emotional Intelligence Matters More Under Pressure Than Raw IQ',
        kind: 'intuition',
        paragraphs: [
          'Two students can score identically on a university entrance test, yet thrive or unravel completely during group thesis defense. The differentiator is Emotional Intelligence (EI)—your skill at spotting what you and others feel, reading the social meaning of those feelings, and steering your reactions without sabotaging goals or relationships.',
          'Psychologists define EI from complementary angles: Bar-On (1997) treats EI as non-cognitive capabilities and social competencies needed to cope with environmental demands; Mayer, Salovey, & Caruso (2004) emphasize understanding emotions accurately to guide perception and promote emotional and intellectual growth; and Daniel Goleman (1998) defines EI as recognizing our own and others’ feelings, motivating ourselves, and managing emotions smoothly inside ourselves and our relationships.',
          'Notice why adolescence and college are pivotal training grounds: young adults face intense academic stakes, peer status pressures, and family expectations while self-regulation circuits are still maturing. Strong EI lowers vulnerability to anxiety and depression by upgrading impulsive reaction into thoughtful Emotional Regulation.'
        ],
        callout: {
          title: 'Key Clinical Link',
          body: 'High Emotional Intelligence acts as a protective buffer against depression and anxiety because individuals employ adaptive cognitive regulation instead of chronic suppression or impulsive blowups.',
          variant: 'info'
        }
      },
      {
        id: '3-3-2-mechanics',
        title: 'Formal Models: Goleman’s 4 EI Pillars, AGPD Work Styles & Regulation Pathways',
        kind: 'mechanics',
        paragraphs: [
          'Daniel Goleman organizes Emotional Intelligence into 4 interlinked competencies: (1) Self-Awareness (noticing your live emotions and triggers accurately), (2) Self-Management (regulating impulses, trustworthiness, adaptability), (3) Social Awareness (reading others’ perspectives and emotional cues via empathy), and (4) Relationship Management (handling conflict, collaborating, and inspiring trust). Complementing EI, the 20-item AGPD Work Tendency Inventory profiles how people initiate tasks under group pressure: A = Action ("dive in and try immediately"), G = Goal-Directed ("clarify big-picture purpose first"), P = People-Person ("check group feelings and harmony first"), and D = Detailed ("gather all facts, structure, and specifics first").',
          'Emotional Regulation refers to intentional attempts to influence which emotions you or others feel, when you feel them, and how they are expressed—especially modulating painful emotions. The syllabus highlights two primary mechanisms: Cognitive Reappraisal (consciously reframing or re-evaluating a triggering situation with reason BEFORE emotional escalation spikes) vs. Suppression (trying to push feelings down, mask facial expressions, or deny distress AFTER an emotion is already surging).',
          'Beneath those two umbrella forms sit Covert/Cognitive Strategies (inside the mind: Experiential Avoidance, Rumination, Acceptance, and Distraction) and Overt/Behavioral Strategies (visible actions: Behavioral Avoidance, Substance Abuse, Exercise, Eating, and Social Activities). Notice not every strategy is healthy! Rumination (replaying anger/regret endlessly) and Substance Abuse amplify distress over time, whereas Cognitive Reappraisal, Acceptance, Exercise, and supportive Social Activities build long-term Emotional Maturity.'
        ],
        formalRules: [
          {
            label: 'Goleman’s 4 EI Components',
            detail: 'Self-Awareness · Self-Management · Social Awareness · Relationship Management.'
          },
          {
            label: 'AGPD Work Tendencies',
            detail: 'A = Action (plunge right in) | G = Goal-Directed (purpose/outcome first) | P = People-Person (team harmony first) | D = Detailed (specific data/rules first).'
          },
          {
            label: 'Cognitive Reappraisal vs. Suppression',
            detail: 'Reappraisal alters meaning EARLY (healthy, lowers internal stress & clarifies judgment). Suppression hides outward expression LATE (exhausting, leaves physiology elevated; useful only in narrow tactical moments).'
          },
          {
            label: '6 Qualities of Emotional Maturity',
            detail: 'Self-Control · Trustworthiness · Conscientiousness · Adaptability · Innovation · Empathy.'
          },
          {
            label: 'Family & Cultural Shapers',
            detail: 'Social referencing & observational learning shaped by Family Emotional Climate, Parenting Styles, Cultural Display Rules, and Family Mental Health.'
          }
        ]
      },
      {
        id: '3-3-2-edge-cases',
        title: 'Nuances: When Suppression Is Tactically Practical & Covert Traps',
        kind: 'edge-cases',
        paragraphs: [
          'Does the textbook claim Suppression is ALWAYS wrong in 100% of situations? Careful—read the nuance! Habitual suppression harms physical health, strains memory, and distances friendships because internal physiological tension keeps boiling behind a poker face. However, brief expressive suppression can be pragmatically useful in select situations where an immediate outburst would cause irreversible harm—for example, keeping a calm face during a strict clinical interview or pausing before snapping at a visibly distressed patient, provided you process or reappraise the emotion constructively afterward.',
          'Similarly, look critically at the Covert/Cognitive vs. Overt/Behavioral lists. Students sometimes assume "Cognitive = Good, Behavioral = Bad." Wrong! Inside the Cognitive list sit helpful tools like Acceptance and deliberate Distraction alongside toxic traps like Rumination (brooding over a mean comment for 3 days) and Experiential Avoidance. Inside the Behavioral list sit restorative habits like Exercise and Social Activities alongside destructive pitfalls like Substance Abuse, Behavioral Avoidance, or emotional binge Eating.',
          'Module 3.3.2 closes with 5 everyday regulation dilemmas testing cultural display rules and maturity: (1) receiving a harsh anonymous comment on social media, (2) discovering your classmates pulled an embarrassing prank on you, (3) learning a trusted friend leaked your private secret, (4) hearing painfully blunt honesty from someone you respect, and (5) being the ONLY person in class to score 100% on a brutal exam (managing pride with humility and empathy for struggling peers).'
        ]
      },
      {
        id: '3-3-2-traps',
        title: 'Common Exam Traps in Emotional Intelligence & Regulation',
        kind: 'exam-traps',
        paragraphs: [
          'Trap 1 — Confusing Timing of Reappraisal vs. Suppression: Reappraisal intervenes EARLY (changing how you interpret the trigger so intense distress never builds); Suppression intervenes LATE (holding back visible tears or jaw clenching while internal stress remains high).',
          'Trap 2 — Misclassifying Covert vs. Overt Strategies: Rumination and Acceptance happen purely inside thought (Covert/Cognitive); Exercise and Substance Abuse involve physical actions in the world (Overt/Behavioral). Do not categorize Rumination as Behavioral simply because it feels exhausting!',
          'Trap 3 — Mixing up the 3 EI Theorists: Bar-On (1997) = non-cognitive competencies for coping with environmental demands; Mayer et al. (2004) = understanding emotions to guide perception and intellectual growth; Goleman (1998) = 4-part workplace/life framework (Self/Social Awareness + Self/Relationship Management).'
        ]
      }
    ],
    definitions: [
      {
        id: 'def-ei-theorists',
        term: 'Emotional Intelligence (Bar-On, Mayer, Goleman)',
        source: '1997 / 1998 / 2004 Frameworks',
        definition: 'Ability to perceive, understand, motivate, and regulate emotions in oneself and others; encompasses Goleman’s Self-Awareness, Self-Management, Social Awareness, and Relationship Management.',
        examNote: 'Know both Goleman’s 4 quadrants and the core emphasis of Bar-On vs. Mayer.'
      },
      {
        id: 'def-reappraisal-suppression',
        term: 'Cognitive Reappraisal vs. Suppression',
        source: 'Emotion Regulation Theory',
        definition: 'Reappraisal uses reason early to alter the emotional meaning of an event before full escalation; Suppression masks or denies outward emotional expression after the feeling triggers.',
        examNote: 'Reappraisal lowers internal physiological cost; Suppression is reserved only for narrow high-stakes display control.'
      },
      {
        id: 'def-covert-overt',
        term: 'Covert/Cognitive vs. Overt/Behavioral Regulation',
        source: 'Module 3.3.2 Coping Strategies',
        definition: 'Covert strategies occur mentally (experiential avoidance, rumination, acceptance, distraction); Overt strategies involve visible actions (behavioral avoidance, substance abuse, exercise, eating, social activities).',
        examNote: 'Both categories contain healthy (acceptance, exercise) AND unhealthy (rumination, substance abuse) choices.'
      },
      {
        id: 'def-emotional-maturity',
        term: '6 Qualities of Emotional Maturity',
        source: 'Module 3.3.2',
        definition: 'Self-control, Trustworthiness, Conscientiousness, Adaptability, Innovation, and Empathy.',
        examNote: 'Notice Conscientiousness and Innovation appear alongside Empathy and Self-control!'
      }
    ],
    walkthroughs: [
      {
        id: 'wt-3-3-2-1',
        moduleId: '3-3-2',
        title: 'Case 1: Surviving a Leaked Secret — Reappraisal vs. Suppression Walkthrough',
        problemType: 'Situational Emotion Regulation',
        setup: 'Five minutes before your oral thesis defense, you learn your close friend casually shared an embarrassing personal family struggle of yours in a group chat. Your throat tightens with betrayal and fury.',
        question: 'Contrast a pure Suppression approach, a Covert Rumination trap, and a combined Tactical Pause + Cognitive Reappraisal + Goleman Relationship Management response.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluate Pure Suppression vs. Covert Rumination',
            whatHappens: 'If you merely clench your jaw and pretend nothing happened forever (chronic Suppression) or silently obsess over betrayal mid-presentation (Rumination), your heart stays racing and defense performance collapses.',
            whyItWorks: 'Suppression only masks your face without reducing sympathetic stress, while Rumination hijacks working memory.'
          },
          {
            stepNumber: 2,
            title: 'Deploy Short-Term Boundary + Cognitive Reappraisal',
            whatHappens: 'Temporarily bracket the conflict ("This betrayal matters, and I will address it at 4:00 PM after my defense—right now my priority is graduating") to prevent immediate emotional escalation.',
            whyItWorks: 'Reappraising the immediate timeline protects thesis focus without denying that the hurt is real.'
          },
          {
            stepNumber: 3,
            title: 'Apply Goleman’s 4 EI Pillars After Class',
            whatHappens: 'Use Self-Awareness ("I felt humiliated and betrayed"), Self-Management (avoid public flaming), and Relationship Management (request a calm private conversation setting firm confidentiality boundaries).',
            whyItWorks: 'Combines emotional maturity (Self-control + Empathy/Trustworthiness) with constructive conflict resolution.'
          }
        ],
        finalTakeaway: 'Use tactical composure briefly during the 30-minute defense, then apply Cognitive Reappraisal + Relationship Management to resolve the trust breach directly.'
      },
      {
        id: 'wt-3-3-2-2',
        moduleId: '3-3-2',
        title: 'Case 2: Navigating Conflict Inside an AGPD Thesis Team',
        problemType: 'AGPD Tendency & Social Awareness',
        setup: 'Four thesis partners stall on Day 1: Partner 1 insists on formatting every table margin before writing word one; Partner 2 already opened Canva and started filming mockups; Partner 3 worries everyone sounds tense and suggests grabbing milk tea first; Partner 4 keeps asking what grade rubric the professor wants by Friday.',
        question: 'Map Partners 1–4 to the AGPD Work Tendency Inventory and propose a balanced EI coordination sequence.',
        steps: [
          {
            stepNumber: 1,
            title: 'Identify All Four AGPD Profiles',
            whatHappens: 'Partner 1 = Detailed (D, specs first); Partner 2 = Action (A, plunge straight in); Partner 3 = People-Person (P, team climate first); Partner 4 = Goal-Directed (G, end target/deadline first).',
            whyItWorks: 'Each member is acting from their default problem-solving tendency, not intentional stubbornness.'
          },
          {
            stepNumber: 2,
            title: 'Sequence Strengths Using Social Awareness',
            whatHappens: 'Start briefly with P (5-min check-in) + G (lock Friday rubric goals), unleash A (draft rapid prototype), then pass to D (verify formatting & accuracy).',
            whyItWorks: 'Sequencing honors every teammate’s contribution instead of letting Action and Detailed styles clash.'
          }
        ],
        finalTakeaway: 'D = specs, A = immediate start, P = harmony, G = big-picture target; Social Awareness turns style friction into division of labor.'
      }
    ],
    slideBreakdown: [
      { slideRange: 'Slides 1–5', title: 'Emotional Intelligence Theorists & Goleman’s 4 Pillars', summary: 'Compares Bar-On, Mayer et al., and Goleman (Self/Social Awareness, Self/Relationship Management) + depression/anxiety link.' },
      { slideRange: 'Slides 6–8', title: 'AGPD Work Tendency Inventory (20 Items)', summary: 'Self-scores Action, Goal-Directed, People-Person, and Detailed working orientations.' },
      { slideRange: 'Slides 9–13', title: 'Emotion Regulation, Reappraisal vs. Suppression & Covert/Overt Tools', summary: 'Defines emotional regulation, contrasts Reappraisal vs. Suppression, and categorizes Cognitive vs. Behavioral coping tactics.' },
      { slideRange: 'Slides 14–17', title: 'Emotional Maturity, Family/Cultural Shapers & 5 Case Scenarios', summary: 'Lists the 6 maturity qualities, family/cultural socialization factors, and 5 applied student regulation dilemmas.' }
    ],
    relatedComparisonIds: ['comp-reappraisal-suppression', 'comp-covert-overt']
  },
  {
    id: '3-3-3',
    code: 'Module 3.3.3',
    partTitle: 'Part III · Taking Charge of One’s Health',
    title: 'Stress Management',
    subtitle: 'Eustress vs. distress, stressor sources, Selye’s 3-Phase General Adaptation Syndrome, 8 symptom markers, and 6 evidence-based coping tools',
    readingTime: '21 min read',
    pdfLabel: '3-3.3 Taking Charge of the Self (Stress Management)',
    overview:
      'Stress is not merely "feeling busy"—it is a measurable biological adaptation system designed to mobilize energy against challenges. This final module distinguishes Stressors from Stress Responses, contrasts Eustress against Distress, tracks Hans Selye’s 3-phase General Adaptation Syndrome (GAS) curve, catalogs the 8 common signs and symptoms, and puts 6 concrete psychological and physiological regulation tools in your hands: S.T.O.P., 4-7-8 Breathing, Cognitive Reframing, Breaking the Inactivity Cycle, 5-Form Social Support, and the Strengths Wheel.',
    sections: [
      {
        id: '3-3-3-intuition',
        title: 'Why Stress Exists: Mobilizing Survival Energy—And Why Chronic Load Breaks It',
        kind: 'intuition',
        paragraphs: [
          'The World Health Organization (2026) defines Stress as a state of worry or mental tension caused by a difficult situation—a natural human response prompting us to address challenges and threats in our lives. Critically, stress is not automatically harmful: getting accepted to your dream university, planning a wedding, or competing in varsity finals generates physiological arousal just as intense as failing a class.',
          'To analyze stress cleanly, separate the Stressor (the external event or demand—like three exams in two days) from the Stress Response (your internal physiological, cognitive, and behavioral reaction—pounding heart, tense shoulders, worrying). Better yet, separate Eustress (positive events or growth challenges requiring adaptation, like learning a new instrument or starting a promotion) from Distress (negative, overwhelming events exceeding perceived coping capacity, like financial loss or bereavement).',
          'Trouble strikes when acute alarm never turns off. Physiologist Hans Selye (1976) discovered that whether facing cold exposure, surgery, or relentless academic overload, the body passes through a predictable three-act biological trajectory called the General Adaptation Syndrome (GAS).'
        ],
        callout: {
          title: 'Key Distinction: Stressor vs. Stress Response',
          body: 'Stressors are external events or triggers; the Stress Response is how your mind and body react. You cannot always remove every stressor immediately, but you can reshape your stress response.',
          variant: 'info'
        }
      },
      {
        id: '3-3-3-mechanics',
        title: 'Formal Mechanics: GAS Curve, 3 Stressor Sources, 8 Symptoms & 6 Coping Protocols',
        kind: 'mechanics',
        paragraphs: [
          'Stressors cluster into 3 Sources: Catastrophes (unpredictable large-scale disasters like typhoons, earthquakes, or war), Significant Life Changes (major personal transitions—moving away for college, bereavement, job change, marriage), and Daily Hassles (accumulated minor irritations like heavy traffic, slow campus Wi-Fi, misplaced keys, or noisy dorms—which research finds surprisingly wear down health fastest when left unmanaged). Prolonged load expresses through 8 classic Signs & Symptoms: feeling Anxious, Body pains, Difficulty concentrating, Appetite changes (eating noticeably more or less), Irritability, Headaches, Forgetfulness, and Sleep changes.',
          'Hans Selye’s General Adaptation Syndrome (1976) traces resistance to stress across 3 distinct phases: Phase 1 — Alarm Reaction: initial brief shock dips resistance slightly below baseline before sympathetic mobilization floods adrenaline/cortisol ("fight or flight"), raising resistance upward. Phase 2 — Resistance: your body settles into sustained high-alert coping; outward functioning looks relatively normal while internal physiological reserves work overtime. Phase 3 — Exhaustion: if stressors persist without recovery, physical and emotional reserves deplete and the resistance curve collapses below baseline, spiking burnout, immune vulnerability, and depression.',
          'To interrupt Exhaustion early, Module 3.3.3 prescribes 6 evidence-based Coping Tools: (1) Acknowledge & Accept via S.T.O.P. (Stop -> Take 5 slow breaths -> Observe thoughts/emotions/body kindly -> Proceed mindfully); (2) Deep Breathing via 4-7-8 Cadence (Inhale 4s, Hold 7s, Exhale 8s to stimulate vagal calming); (3) Cognitive Thought Reframing (cross-examining catastrophic thoughts against Accuracy, Evidence, and Objective Facts); (4) Being Active to shatter the Inactivity Cycle (Low Mood -> Withdrawal & Inactivity -> worsened Low Mood); (5) 5-Form Social Support (emotional validation, supporting others while caring for self, instrumental practical help, non-problem-focused companionship like sharing a coffee/meal, and professional/support agencies); and (6) Find Your Strengths / Strengths Wheel (mapping 5 coping strengths, personal meaning, 1–5 current ratings, and 4 action reflections).'
        ],
        formalRules: [
          {
            label: 'Selye’s GAS Phases (1976)',
            detail: 'Phase 1: Alarm Reaction (shock dip + mobilize) -> Phase 2: Resistance (sustained elevated coping) -> Phase 3: Exhaustion (reserves depleted, resistance collapses).'
          },
          {
            label: 'S.T.O.P. Protocol',
            detail: 'S = Stop | T = Take a breath (5 slow breaths) | O = Observe thoughts, feelings, bodily sensations kindly | P = Proceed mindfully.'
          },
          {
            label: '4-7-8 Breathing Ratio',
            detail: '4 seconds Inhale · 7 seconds Hold · 8 seconds slow Exhale (activates parasympathetic recovery).'
          },
          {
            label: 'Cognitive Reframing Filter',
            detail: 'Ask 3 empirical checks: Accuracy? Evidence? Facts? — then draft a balanced alternative thought.'
          },
          {
            label: 'Inactivity Cycle Break',
            detail: 'Low Mood <-> Withdrawal & Inactivity form a self-reinforcing loop; small physical activity breaks the feedback directly.'
          }
        ]
      },
      {
        id: '3-3-3-edge-cases',
        title: 'Nuances: Why Phase 2 ("Resistance") Fools Students & Non-Problem Social Support',
        kind: 'edge-cases',
        paragraphs: [
          'The most deceptive trap in Selye’s GAS model is Phase 2 (Resistance). During Resistance, a student juggling 18 units, part-time work, and family obligations often tells friends, "I’m fine—look, I’m still hitting every deadline!" Because body coping output sits artificially above normal baseline, the student mistakes high adrenaline compensation for infinite stamina. Behind the scenes, sleep shrinks, headaches creep in, and forgetfulness rises until one trivial final-week hassle plunges them straight into Phase 3 (Exhaustion).',
          'Also note how rich the 5 Forms of Social Support are compared to cliché advice ("just vent to a friend"). Crucially, Form 4 explicitly values non-problem-focused companionship—sharing a quiet meal, watching a comedy, or walking with a friend WITHOUT constantly dissecting the trauma. Meanwhile, Form 2 balances helping others with self-care so altruism never becomes a secondary burnout vector.',
          'Finally, notice why 4-7-8 breathing puts 8 seconds on the EXHALE (double the 4-second inhale): slow, extended exhalation engages vagus-nerve parasympathetic deceleration, directly telling the brainstem that physical danger has passed.'
        ]
      },
      {
        id: '3-3-3-traps',
        title: 'Common Exam Traps in Stress Management',
        kind: 'exam-traps',
        paragraphs: [
          'Trap 1 — Assuming Eustress Feels Relaxing Without Effort: Eustress still triggers physiological arousal and requires adjustment (e.g., winning a scholarship, moving into an exciting first apartment). Positive valence does NOT mean zero stress response!',
          'Trap 2 — Misordering Selye’s GAS Phases or Skipping the Alarm Shock Dip: Order is strictly Alarm Reaction -> Resistance -> Exhaustion. Notice Alarm begins with a brief initial drop ("shock") before surging upward into mobilization.',
          'Trap 3 — Reversing 4-7-8 Counts or S.T.O.P. Letters: 4 = Inhale, 7 = Hold, 8 = Exhale. And in S.T.O.P., "T" stands for Take a breath (5 breaths), "O" stands for Observe (not Overcome/Oppose), and "P" stands for Proceed.'
        ]
      }
    ],
    definitions: [
      {
        id: 'def-eustress-distress',
        term: 'Eustress vs. Distress',
        source: 'Stress Psychology',
        definition: 'Eustress is stress arising from positive events or growth challenges requiring adaptation; Distress is stress caused by negative, threatening, or overwhelming events.',
        examNote: 'Both provoke sympathetic arousal; they differ in valence and constructive growth potential.'
      },
      {
        id: 'def-gas-selye',
        term: 'General Adaptation Syndrome (GAS)',
        source: 'Hans Selye (1976)',
        definition: 'Three-stage physiological stress trajectory: (1) Alarm Reaction (initial shock + mobilization), (2) Resistance (sustained high coping), and (3) Exhaustion (depleted reserves and collapse).',
        examNote: 'Chronically ignoring Phase 2 symptoms pushes the body into Phase 3 breakdown.'
      },
      {
        id: 'def-stop-478',
        term: 'S.T.O.P. & 4-7-8 Coping Protocols',
        source: 'Module 3.3.3 Toolkit',
        definition: 'S.T.O.P. (Stop, Take 5 breaths, Observe with kindness, Proceed) halts reactive spirals; 4-7-8 (4s inhale, 7s hold, 8s exhale) physiologically slows heart rate and nervous tension.',
        examNote: 'Direct behavioral-physiological entry points before Cognitive Reframing.'
      },
      {
        id: 'def-inactivity-cycle',
        term: 'The Inactivity Cycle',
        source: 'Behavioral Activation (Module 3.3.3)',
        definition: 'Self-perpetuating loop where Low Mood leads to Withdrawal & Inactivity, which further deepens exhaustion and lowers mood; broken via small, deliberate physical activity.',
        examNote: 'Do not wait to "feel motivated" before moving—movement precedes mood lift.'
      }
    ],
    walkthroughs: [
      {
        id: 'wt-3-3-3-1',
        moduleId: '3-3-3',
        title: 'Case 1: Mapping Finals Burnout Across Selye’s GAS Curve',
        problemType: 'GAS Diagnosis & Intervention Plan',
        setup: 'Week 1 of thesis crunch, Dana shocks her group when her advisor rejects her draft (her stomach drops, sleep vanishes). Weeks 2–4, she runs on iced coffee, skipping exercise and ignoring stiff neck pains and headaches while bragging she can survive on 4 hours of sleep. Week 5, she catches a bad flu, forgets an easy exam date, and breaks down crying over a lost pen.',
        question: 'Map Dana’s timeline onto Selye’s 3 GAS Phases, identify her 8-Symptom signs, and deploy 3 Module 3.3.3 tools.',
        steps: [
          {
            stepNumber: 1,
            title: 'Identify Phase 1 (Week 1) and Phase 2 (Weeks 2–4)',
            whatHappens: 'Week 1 draft rejection stomach drop = Alarm Reaction. Weeks 2–4 running on coffee while outward productivity hides rising neck pain/headaches = Phase 2 (Resistance).',
            whyItWorks: 'Resistance disguises depleting biological reserves beneath temporary adrenalized output.'
          },
          {
            stepNumber: 2,
            title: 'Identify Phase 3 (Week 5) & Symptom Markers',
            whatHappens: 'Flu, forgetfulness, and breakdown over a lost pen mark Phase 3 (Exhaustion), exhibiting 5 of the 8 symptom signs: body pains, headaches, sleep changes, forgetfulness, and anxiety/irritability.',
            whyItWorks: 'Sustained stress without recovery exhausts immune and cognitive capacity, turning a daily hassle (lost pen) into an emotional collapse.'
          },
          {
            stepNumber: 3,
            title: 'Apply Immediate Intervention Stack',
            whatHappens: '1) Run S.T.O.P. + two rounds of 4-7-8 breathing; 2) Reframe "If I miss one day I fail" using Facts/Evidence; 3) Break Withdrawal/Inactivity via a 15-minute walk and share a non-academic meal with a friend (Social Support Form 4).',
            whyItWorks: 'Lowers sympathetic overload first, corrects distorted thinking, and replenishes energy via low-friction movement + rest.'
          }
        ],
        finalTakeaway: 'Week 1 = Alarm; Weeks 2–4 = Resistance; Week 5 = Exhaustion; break the cycle with S.T.O.P., 4-7-8, Cognitive Reframing, and Form 4 companionship.'
      },
      {
        id: 'wt-3-3-3-2',
        moduleId: '3-3-3',
        title: 'Case 2: Cognitive Reframing + Breaking the Inactivity Cycle',
        problemType: 'Cognitive & Behavioral Recovery',
        setup: 'After failing a practice quiz, Ben thinks, "This proves I’m going to fail the entire semester and lose my scholarship." He cancels gym time, orders fast food in bed, and ignores friends’ texts for four days.',
        question: 'Use the Module 3.3.3 Cognitive Reframing filter and Inactivity Cycle model to reverse Ben’s downward spiral.',
        steps: [
          {
            stepNumber: 1,
            title: 'Apply the Accuracy / Evidence / Facts Reframing Audit',
            whatHappens: 'Accuracy check: Does 1 practice quiz equal losing a semester scholarship? Evidence: Past grades show Ben passed Modules 2.4–3.1. Fact: This single low-stakes practice quiz is worth 0%–2% of the final grade and pinpointed weak topics.',
            whyItWorks: 'Testing catastrophic assumptions against cold facts replaces helplessness with concrete repair targets.'
          },
          {
            stepNumber: 2,
            title: 'Interrupt the Inactivity Cycle',
            whatHappens: 'Instead of waiting until he feels energetic, Ben commits to a 10-minute outdoor walk and texts one friend to share dinner without studying talk (Social Support Form 4).',
            whyItWorks: 'Small action reverses Withdrawal -> Low Mood momentum physically before motivation returns.'
          }
        ],
        finalTakeaway: 'Audit catastrophic thoughts with Facts/Evidence and insert a tiny physical/social step to flip the Inactivity Cycle.'
      }
    ],
    slideBreakdown: [
      { slideRange: 'Slides 1–6', title: 'Stress Definitions, Eustress vs. Distress & 3 Sources', summary: 'Covers WHO (2026) definition, Stressor vs. Response, Eustress vs. Distress, and Catastrophes / Life Changes / Daily Hassles.' },
      { slideRange: 'Slides 7–9', title: 'Selye’s General Adaptation Syndrome & 8 Signs', summary: 'Visualizes Alarm, Resistance, and Exhaustion resistance curve plus the 8 bodily/cognitive/sleep symptom markers.' },
      { slideRange: 'Slides 10–19', title: '6 Coping Tools & Strengths Wheel Workshop', summary: 'Details S.T.O.P., 4-7-8 Breathing, Cognitive Reframing, Inactivity Cycle, 5 Social Support forms, and the 5-Axis Strengths Wheel.' }
    ],
    relatedComparisonIds: ['comp-eustress-distress', 'comp-gas-phases']
  }
];
