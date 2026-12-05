import { ComparisonMatrix } from '../types/course';

export const COMPARISONS: ComparisonMatrix[] = [
  {
    id: 'comp-citizenship',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    title: 'Citizenship Acquisition Rules',
    pairLabel: 'Jus Sanguinis vs. Jus Soli vs. Naturalization',
    literalDifference:
      'Jus Sanguinis grants citizenship via parent bloodlines; Jus Soli grants citizenship via geographic birthplace; Naturalization is a formal judicial act adopting a foreign national.',
    examWatchOut:
      'The 1987 Philippine Constitution follows Jus Sanguinis (Art. IV, Sec. 1(2))—NOT Jus Soli. Also remember pre-Jan 17, 1973 maternal-line election rules under Sec. 1(3).',
    columns: ['Jus Sanguinis', 'Jus Soli', 'Naturalization'],
    rows: [
      {
        id: 'cit-basis',
        criterion: 'Legal Trigger',
        cells: [
          {
            id: 'cit-basis-1',
            text: 'Parent’s citizenship ("Right of Blood") at time of birth.',
            example: {
              title: 'Baby Born in Tokyo to Filipino Nurse',
              scenario: 'A newborn delivered at a Tokyo hospital whose mother holds a Philippine passport is automatically Filipino under Jus Sanguinis.',
              whyItFits: 'Citizenship follows the mother’s blood tie regardless of foreign soil.'
            }
          },
          {
            id: 'cit-basis-2',
            text: 'Geographic territory of birth ("Right of Soil").',
            example: {
              title: 'Tourist Child Born in Manila vs. California',
              scenario: 'If Canadian tourists give birth during a layover in Manila, the baby does NOT become Filipino; if they land in Los Angeles, US Jus Soli grants US citizenship.',
              whyItFits: 'Soil determines citizenship under Jus Soli, which the Philippines rejects.'
            }
          },
          {
            id: 'cit-basis-3',
            text: 'Judicial adoption of a foreigner meeting statutory requirements.',
            example: {
              title: 'Long-Time Coach Adopting Filipino Allegiance',
              scenario: 'A foreign basketball coach living and teaching in Quezon City for over a decade petitions a court, swears allegiance, and becomes naturalized.',
              whyItFits: 'Not automatic at birth—requires court decree, privileges of native-born citizen, and former nationality renunciation.'
            }
          }
        ]
      },
      {
        id: 'cit-ph-rule',
        criterion: '1987 PH Constitution Rule',
        cells: [
          {
            id: 'cit-ph-1',
            text: 'Art. IV, Sec. 1(2) for citizen father or mother; Sec. 1(3) if born pre-Jan 17, 1973 of Filipino mother & elected at majority.',
            example: {
              title: '1970 vs. 2002 Siblings',
              scenario: 'An aunt born in 1970 to a Filipino mother and British father had to elect citizenship at majority; her niece born in 2002 to the same family line was automatically Filipino at birth.',
              whyItFits: 'Demonstrates the exact January 17, 1973 constitutional divide.'
            }
          },
          {
            id: 'cit-ph-2',
            text: 'Not recognized as a citizenship acquisition rule in the Philippines.',
            example: {
              title: 'Hospital Birth Certificate Trap',
              scenario: 'Two German exchange professors have a baby at St. Luke’s Manila. A Philippine hospital birth certificate proves birth location, not Filipino citizenship.',
              whyItFits: 'Physical location alone confers zero Philippine nationality.'
            }
          },
          {
            id: 'cit-ph-3',
            text: 'Art. IV, Sec. 1(4): "Those who are naturalized in accordance with law."',
            example: {
              title: 'Renouncing Old Passport Upon Oath',
              scenario: 'During naturalization oath-taking, the applicant formally enters allegiance to the Philippine body politic and renounces former political allegiance.',
              whyItFits: 'Reflects 2 Am. Jur. 651: adopting a foreigner entails renouncing prior nationality.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'comp-filipino-values',
    moduleId: '2-4',
    moduleCode: 'Module 2.4',
    title: 'Filipino Cultural Values Polarity',
    pairLabel: 'Constructive Strengths vs. Civic Weaknesses',
    literalDifference:
      'Constructive values channel loyalty and adaptability toward community resilience, whereas unchecked extremes turn warmth into exclusion, procrastination, or dependency.',
    examWatchOut:
      'Exam questions often pair a positive value with its distorted shadow (e.g., Family Orientation -> Extreme Family Centeredness; Pakikisama -> Submissiveness/Sipsip).',
    columns: ['Constructive Strength (7 Pillars)', 'Civic Weakness Distortion (7 Traps)'],
    rows: [
      {
        id: 'val-kinship',
        criterion: 'Family & Group Loyalty',
        cells: [
          {
            id: 'val-kin-1',
            text: 'Family Orientation & Pakikisama: mutual safety net, elder respect, bayanihan.',
            example: {
              title: 'Typhoon Roof-Repair Brigade',
              scenario: 'Neighbors carry tin sheets together after a storm while cousins pool tuition cash so the youngest sibling finishes senior high.',
              whyItFits: 'Channeling warmth and group unity toward genuine survival and uplift.'
            }
          },
          {
            id: 'val-kin-2',
            text: 'Extreme Family Centeredness & Kanya-Kanya Syndrome: nepotism, political dynasties, crab-mentality envy.',
            example: {
              title: 'Awarding Class Funds to Untrained Cousins',
              scenario: 'A student officer skips a qualified auditor to hand budget control to her cousin, while losing candidates quietly hope the project flops.',
              whyItFits: 'Private kinship favoritism and self-serving envy sabotage the public common good.'
            }
          }
        ]
      },
      {
        id: 'val-effort',
        criterion: 'Action, Discipline & Self-Critique',
        cells: [
          {
            id: 'val-eff-1',
            text: 'Hard Work, Creativity, Joy/Humor, Faith & Ability to Survive.',
            example: {
              title: 'Jeepney Innovation & Flood Humor',
              scenario: 'Commuters crack jokes riding improvised boats during monsoon season while working two jobs with relentless grit.',
              whyItFits: 'Flexibility and humor keep spirits resilient under harsh constraints.'
            }
          },
          {
            id: 'val-eff-2',
            text: 'Lack of Discipline (Ningas Cogon / Mañana), Passivity, Colonial Mentality & Lack of Self-Reflection.',
            example: {
              title: 'Hyped Org Launch Dead by Week 2',
              scenario: 'Volunteers post flashy Day 1 logos, postpone cleanup chores ("mamaya na"), admire imported templates over local ideas, and never audit why members quit.',
              whyItFits: 'Illustrates ningas cogon, mañana habit, colonial mentality, and zero self-analysis together.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'comp-private-public',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    title: 'Private Self vs. Public Self "On the Wall"',
    pairLabel: 'Past Default Privacy vs. Present Default Publicity',
    literalDifference:
      'In the past, being private was effortless and publicity required effort; today, broadcasting on the social "wall" is the default and protecting privacy takes conscious effort.',
    examWatchOut:
      'Do not flip the timeline! "Private = Effortful, Public = Default" describes the PRESENT.',
    columns: ['In the Past (Pre-Social Media)', 'At Present (Wall Culture)'],
    rows: [
      {
        id: 'pp-private',
        criterion: 'Private Self Status',
        cells: [
          {
            id: 'pp-priv-past',
            text: 'Default Baseline: diaries, bedroom letters, unrecorded conversations.',
            example: {
              title: 'Locked Paper Diary Under a Mattress',
              scenario: 'In 1995, nobody saw your midnight breakup poem unless you physically handed someone the notebook.',
              whyItFits: 'Zero settings were needed to stay private.'
            }
          },
          {
            id: 'pp-priv-now',
            text: 'Effortful Choice: requires muting tags, customizing audiences, and resisting auto-shares.',
            example: {
              title: 'Disabling Check-Ins & Reviewing Tags Before Sleep',
              scenario: 'Today, friends take group dinner photos and post instantly—staying private requires turning off auto-tags and asking not to be posted.',
              whyItFits: 'Privacy now demands intentional friction against platform defaults.'
            }
          }
        ]
      },
      {
        id: 'pp-public',
        criterion: 'Public Self "On the Wall"',
        cells: [
          {
            id: 'pp-pub-past',
            text: 'Effortful Choice: publishing an article, giving a speech, printing flyers.',
            example: {
              title: 'Submitting to the School Newspaper',
              scenario: 'To share an opinion publicly, a student wrote an editorial, met an editor, and waited weeks for print distribution.',
              whyItFits: 'Reaching a wide audience demanded deliberate gatekeeping steps.'
            }
          },
          {
            id: 'pp-pub-now',
            text: 'Default Baseline: automatic timestamps, "wall" timelines, shared stories, permanent archives.',
            example: {
              title: 'One-Tap Midnight Vent Story',
              scenario: 'Angry after a group argument, a student taps "Share to Story" in 2 seconds and broadcasts to 600 classmates before cooling down.',
              whyItFits: 'Instant digital walls turn fleeting private impulses into public artifacts.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'comp-disinhibition',
    moduleId: '2-5',
    moduleCode: 'Module 2.5',
    title: 'Online Disinhibition & Digital Use Spectrum',
    pairLabel: 'Positive vs. Negative Disinhibition & Pathologic Risk',
    literalDifference:
      'Online disinhibition lowers social filters via anonymity—producing either benign openness and support, or toxic hostility, oversharing, and compulsive displacement of offline life.',
    examWatchOut:
      'Pathologic Internet Use is diagnosed by the 13 behavioral signs (deception, sleep loss, offline irritability, hobby abandonment), not merely high screen hours for coursework.',
    columns: ['Benign / Positive Digital Self', 'Toxic Disinhibition & Pathologic Use'],
    rows: [
      {
        id: 'dis-expression',
        criterion: 'Communication & Identity Effect',
        cells: [
          {
            id: 'dis-exp-1',
            text: 'Shy individuals share honest struggles, find supportive long-distance communities, and explore positive ideal avatars.',
            example: {
              title: 'Introvert Thriving in Study Support Forum',
              scenario: 'A quiet freshman too anxious to raise her hand in a 200-seat hall asks insightful questions online and mentors peers.',
              whyItFits: 'Reduced social intimidation enables constructive participation and real-world integration.'
            }
          },
          {
            id: 'dis-exp-2',
            text: 'Anonymity fuels cruel insults, compulsive oversharing, fractured fake personas, and blurring real vs. virtual boundaries.',
            example: {
              title: 'Alt-Account Flame Wars Until 3 AM',
              scenario: 'Behind an anime username, someone leaves harsh personal attacks they would never utter face-to-face, ignoring real human hurt.',
              whyItFits: 'Screen invisibility strips empathy brakes and damages real cognition/behavior.'
            }
          }
        ]
      },
      {
        id: 'dis-habit',
        criterion: 'Health & Offline Relationships',
        cells: [
          {
            id: 'dis-hab-1',
            text: 'Screen use fits inside set limits; sleep, offline friends, study, and physical hobbies remain intact.',
            example: {
              title: 'Closed Laptop Before 10:30 PM Workout/Sleep',
              scenario: 'After messaging out-of-province cousins for 30 minutes, a student logs off smoothly to join pickup basketball and sleeps 8 hours.',
              whyItFits: 'Digital engagement enhances rather than displaces real-world flourishing.'
            }
          },
          {
            id: 'dis-hab-2',
            text: 'Matches the 13 Warning Signs: lying about hours, anger when denied Wi-Fi, dropping sports/friends, distorted time perception.',
            example: {
              title: 'Snapping at Mom & Quitting Varsity Practice',
              scenario: 'A student snaps angrily when Wi-Fi resets, claims "I barely logged in today" after 5 hours, and skips varsity tryouts.',
              whyItFits: 'Hits multiple diagnostic warning signs of Pathologic Internet Use.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'comp-memory-stages',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    title: 'Atkinson-Shiffrin 3-Stage Memory Pipeline',
    pairLabel: 'Sensory vs. Working (STM) vs. Long-Term Memory',
    literalDifference:
      'Sensory registers raw physical input fleetingly; Working Memory holds attended info ~10–15 seconds (up to 1 min) via maintenance rehearsal; Long-Term Memory stores consolidated schemas indefinitely for retrieval.',
    examWatchOut:
      'Watch the exact Working Memory duration (~10–15 sec, up to 1 min) and remember sleep reverse-firing is what locks STM into LTM.',
    columns: ['Sensory Memory', 'Short-Term / Working Memory', 'Long-Term Memory'],
    rows: [
      {
        id: 'mem-role',
        criterion: 'Primary Function & Duration',
        cells: [
          {
            id: 'mem-role-1',
            text: 'Perceives external chemical/physical stimuli via senses; decays in fractions of a second to ~2 seconds.',
            example: {
              title: 'Neon Billboard Flash While Walking',
              scenario: 'Passing a campus café, your eyes catch the glow of a menu board for a split second—if you stay distracted, it vanishes instantly.',
              whyItFits: 'Raw sensory capture without attention fades immediately.'
            }
          },
          {
            id: 'mem-role-2',
            text: 'Temporary active workspace (~10–15 seconds, max ~1 min) fed by attention and retrieval.',
            example: {
              title: 'Repeating a 6-Digit Room Wi-Fi Password',
              scenario: 'You chant "482-915" aloud walking from the router to your desk so it stays active just long enough to type.',
              whyItFits: 'Classic Maintenance Rehearsal keeping data alive briefly in Working Memory.'
            }
          },
          {
            id: 'mem-role-3',
            text: 'Durable archive enabling repeated retrieval back into Working Memory across months or years.',
            example: {
              title: 'Explaining Jus Sanguinis in Your Own Words Months Later',
              scenario: 'Two semesters later, a cousin asks why her Tokyo-born baby gets a Philippine passport, and you explain Art. IV Sec. 1(2) smoothly.',
              whyItFits: 'Meaningful encoding and sleep consolidation placed the concept into LTM.'
            }
          }
        ]
      },
      {
        id: 'mem-process',
        criterion: 'Transfer & Neural Mechanisms',
        cells: [
          {
            id: 'mem-proc-1',
            text: 'Passes forward ONLY when Attention/Encoding focuses on the stimulus.',
            example: {
              title: 'Background Hallway Chatter Ignored',
              scenario: 'Twenty classmates talk around you, yet only when someone whispers your name does attention snap onto that voice.',
              whyItFits: 'Attention gates Sensory -> Working Memory.'
            }
          },
          {
            id: 'mem-proc-2',
            text: 'Maintained by Maintenance Rehearsal; loses items fast under distraction unless encoded or consolidated during sleep.',
            example: {
              title: 'Notification Pop-Up Wipes Out Formula Mid-Problem',
              scenario: 'While mentally carrying a number in statistics, a phone ping grabs attention—5 seconds later the number is gone.',
              whyItFits: 'Shows tight capacity/time bounds of Working Memory.'
            }
          },
          {
            id: 'mem-proc-3',
            text: 'Consolidated during restorative sleep (hippocampal reverse firing) & strengthened by myelin thickening via practice.',
            example: {
              title: 'Sleeping After Practice Tests Beats All-Nighter',
              scenario: 'Studying 90 minutes followed by 8 hours of sleep yields sharper recall at 8 AM than 6 straight hours of caffeine-fueled cramming.',
              whyItFits: 'Sleep triggers reverse firing in the hippocampus to cement connections.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'comp-intelligences',
    moduleId: '3-1',
    moduleCode: 'Module 3.1',
    title: 'Human Intelligence Frameworks',
    pairLabel: 'Gardner’s 8 Intelligences vs. Sternberg’s Triarchic Theory',
    literalDifference:
      'Gardner divides intelligence into 8 domain-specific abilities (linguistic through naturalistic); Sternberg groups intelligence into 3 cognitive modes: Analytical, Creative, and Practical.',
    examWatchOut:
      'Interpersonal (reading others) vs. Intrapersonal (knowing self); Sternberg Contextual (street-smart adaptation) vs. Componential (book/logic analysis).',
    columns: ['Gardner’s Multiple Intelligences (8 Domains)', 'Sternberg’s Triarchic Theory (3 Modes)'],
    rows: [
      {
        id: 'int-domains',
        criterion: 'Core Categories',
        cells: [
          {
            id: 'int-dom-1',
            text: 'Verbal-Linguistic, Logical-Mathematical, Visual-Spatial, Musical, Naturalistic, Bodily-Kinesthetic, Interpersonal, Intrapersonal.',
            example: {
              title: 'Turning Anatomy Into Dance + Sketchbooks',
              scenario: 'A physical therapy student learns muscle insertion via choreographed movement (Bodily-Kinesthetic) and color drawings (Visual-Spatial).',
              whyItFits: 'Shows multiple independent cognitive modalities beyond pure essay writing.'
            }
          },
          {
            id: 'int-dom-2',
            text: 'Componential (Analytical), Experiential (Creative), Contextual (Practical / Street Smart).',
            example: {
              title: 'Three Lab Partners Solving a Crisis',
              scenario: 'Analytical spots the math error; Creative improvises a cardboard stand when a clamp breaks; Practical trades lab slots smoothly with the TA.',
              whyItFits: 'Illustrates analytical, creative, and practical triarchic thinking in one event.'
            }
          }
        ]
      },
      {
        id: 'int-self',
        criterion: 'Self-Regulation & Street Smarts',
        cells: [
          {
            id: 'int-self-1',
            text: 'Intrapersonal intelligence drives metacognition and emotional self-awareness; Interpersonal drives social leadership.',
            example: {
              title: 'Noticing Focus Drop & Switching Rooms',
              scenario: 'A student realizes she always loses focus beside noisy dorm lounges (Intrapersonal) and moves early to a quiet library carrel.',
              whyItFits: 'Accurate inward self-knowledge guides learning strategies.'
            }
          },
          {
            id: 'int-self-2',
            text: 'Contextual (Practical) intelligence adapts to, shapes, or selects real environments to thrive.',
            example: {
              title: 'Asking Right Questions on Day 1 of Internship',
              scenario: 'Instead of memorizing an outdated handbook, a trainee watches how top seniors run intake forms and adapts her workflow immediately.',
              whyItFits: 'Classic Sternberg Contextual adaptation in real settings.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'comp-mindset',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    title: 'Carol Dweck’s Mindset Framework',
    pairLabel: 'Growth Mindset vs. Fixed Mindset',
    literalDifference:
      'Growth Mindset treats intelligence and ability as expandable through training and effort; Fixed Mindset treats intelligence as an unchangeable trait you either possess or lack.',
    examWatchOut:
      'Watch how each mindset reacts to NEGATIVE FEEDBACK and EFFORT: Fixed sees effort as proof of stupidity; Growth uses feedback as diagnostic fuel.',
    columns: ['Growth Mindset (Scale Items 11–20)', 'Fixed Mindset (Scale Items 1–10)'],
    rows: [
      {
        id: 'mind-belief',
        criterion: 'View of Effort & Failure',
        cells: [
          {
            id: 'mind-bel-1',
            text: 'Effort physically builds capability; failure reveals which strategy or practice habit needs upgrading.',
            example: {
              title: 'Scoring 62% on Practice Quiz & Building Error Log',
              scenario: 'Rather than quitting, a student lists which 3 concepts tripped her up, diagrams each one, and jumps to 91% on the actual midterm.',
              whyItFits: 'Failure sparks strategic adjustment instead of identity collapse.'
            }
          },
          {
            id: 'mind-bel-2',
            text: 'Feels working hard proves "I lack talent"; avoids challenges that risk exposing imperfection.',
            example: {
              title: 'Refusing Challenging Electives to Protect Straight-A Ego',
              scenario: 'A student drops Coding 101 after struggling on Week 2, whispering "I’m just not a tech brain—why bother?"',
              whyItFits: 'Protects static self-image by abandoning unfamiliar effort.'
            }
          }
        ]
      },
      {
        id: 'mind-feedback',
        criterion: 'Response to Critical Feedback',
        cells: [
          {
            id: 'mind-fb-1',
            text: 'Seeks honest critique actively because actionable corrections accelerate mastery.',
            example: {
              title: 'Highlighting Red Ink Notes From Thesis Adviser',
              scenario: 'When an adviser marks three weak paragraphs, the student books office hours excited to learn tighter structure.',
              whyItFits: 'Feedback informs skill growth rather than attacking personal worth.'
            }
          },
          {
            id: 'mind-fb-2',
            text: 'Ignores or resents constructive criticism unless praise validates native smarts.',
            example: {
              title: 'Crumpling Graded Essay Without Reading Margin Notes',
              scenario: 'Seeing a "C+" at the top, a student shoves the paper inside her backpack assuming the professor hates her.',
              whyItFits: 'Negative feedback feels like a permanent verdict on innate worth.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'comp-efficacy-sources',
    moduleId: '3-2',
    moduleCode: 'Module 3.2',
    title: 'Bandura’s 4 Sources of Self-Efficacy',
    pairLabel: 'Mastery vs. Modeling vs. Persuasion vs. Physiology',
    literalDifference:
      'Self-efficacy is built from direct personal wins (Mastery), observing similar peers (Modeling), credible coaching (Persuasion), and healthy interpretation of bodily arousal (Physiology).',
    examWatchOut:
      'Mastery Experiences is the strongest source; States of Physiology refers to how you interpret body arousal (e.g., nerves = readiness vs. panic).',
    columns: ['Mastery & Social Modeling', 'Social Persuasion & Physiology'],
    rows: [
      {
        id: 'eff-src',
        criterion: 'Mechanism & Exam Trigger',
        cells: [
          {
            id: 'eff-src-1',
            text: 'Mastery: direct past success on tough tasks. Social Modeling: watching relatable peers succeed via effort.',
            example: {
              title: 'Solving 10 Problems Yourself vs. Watching Upperclassman',
              scenario: 'Mastery: surviving your first oral defense cleanly makes the second effortless. Modeling: seeing a nervous sophomore from your hometown nail speech finals convinces you "I can train too."',
              whyItFits: 'Direct experience + relatable vicarious proof.'
            }
          },
          {
            id: 'eff-src-2',
            text: 'Social Persuasion: realistic mentor affirmation. Physiology: reading heartbeats/sweat as focused energy rather than incompetence.',
            example: {
              title: 'Coach Feedback & Reframing Pre-Exam Butterflies',
              scenario: 'Persuasion: a TA says, "Your thesis logic is sharp—tighten these two citations." Physiology: feeling pre-speech adrenaline and saying "My body is fueling sharpness."',
              whyItFits: 'Separates interpersonal encouragement from internal bodily signal interpretation.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'comp-emotion-feeling-mood',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    title: 'Affective Granularity Trio',
    pairLabel: 'Emotions vs. Feelings vs. Moods',
    literalDifference:
      'Emotions are intense, brief, stimulus-triggered bodily surges; Feelings are conscious story-shaped interpretations born from emotions; Moods are low-intensity, prolonged background climates.',
    examWatchOut:
      'Order from fastest/sharpest to longest/diffusest: Emotion -> Feeling -> Mood.',
    columns: ['Emotions', 'Feelings', 'Moods'],
    rows: [
      {
        id: 'efm-duration',
        criterion: 'Intensity, Trigger & Timeline',
        cells: [
          {
            id: 'efm-1',
            text: 'High intensity, short-lived, clear immediate stimulus + distinct physiological changes.',
            example: {
              title: 'Shock & Surge When Laptop Drops Near Stairs',
              scenario: 'Your laptop slips off your lap: chest tightens, hands dart out, adrenaline floods for 20 seconds.',
              whyItFits: 'Instant stimulus -> sharp short-lived physiological spike.'
            }
          },
          {
            id: 'efm-2',
            text: 'Moderate-to-deep intensity, more prolonged, subjective conscious experience shaped by personal meaning/beliefs.',
            example: {
              title: 'Lingering Embarrassment After Mispronouncing a Name',
              scenario: 'Hours after giving a keynote, you still feel awkward embarrassment tied to your personal belief about professionalism.',
              whyItFits: 'Personal cognitive interpretation prolongs the inner feeling.'
            }
          },
          {
            id: 'efm-3',
            text: 'Lower intensity, sustained over hours/days, influenced broadly by sleep, health, weather, and circumstances.',
            example: {
              title: 'Rainy-Week Low Mood After 4 Short Sleep Nights',
              scenario: 'Nothing specific happened today, yet everything feels mildly gray and irritating from Monday to Wednesday.',
              whyItFits: 'Diffuse, prolonged baseline state rather than a single-event flare.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'comp-emotion-theories',
    moduleId: '3-3-1',
    moduleCode: 'Module 3.3.1',
    title: 'The 5 Major Theories of Emotion',
    pairLabel: 'James-Lange, Cannon-Bard, Schachter-Singer, Zajonc/LeDoux & Lazarus',
    literalDifference:
      'Theories differ on sequence: body-first (James-Lange), simultaneous (Cannon-Bard), arousal + label (Schachter-Singer), pre-thought shortcut (Zajonc/LeDoux), vs. appraisal-driven (Lazarus).',
    examWatchOut:
      'Remember Slide 11 (true textbook mapping: Zajonc/LeDoux = instant before appraisal; Lazarus = appraisal defines emotion) vs. Slide 12’s accidental phrase swap.',
    columns: ['Classical & Two-Factor Theories', 'Appraisal vs. Low-Road Debate (Slide 11)'],
    rows: [
      {
        id: 'eth-seq',
        criterion: 'Causal Order From Stimulus -> Emotion',
        cells: [
          {
            id: 'eth-1',
            text: 'James-Lange: Body -> Emotion. Cannon-Bard: Body + Emotion together. Schachter-Singer: Arousal + Label -> Emotion.',
            example: {
              title: 'Dog Barking on a Jog',
              scenario: 'James-Lange: You sprint, notice racing pulse, feel fear. Cannon-Bard: Pulse leaps AND fear hits simultaneously. Schachter-Singer: Pulse races + brain sees unleashed pitbull ("danger label") = fear.',
              whyItFits: 'Clearly isolates sequential vs. parallel vs. two-factor labeling mechanics.'
            }
          },
          {
            id: 'eth-2',
            text: 'Zajonc/LeDoux: Instant reaction BEFORE thinking. Lazarus: Cognitive appraisal ("dangerous or wind?") shapes emotion.',
            example: {
              title: 'Crackling Branch in a Midnight Forest',
              scenario: 'Zajonc/LeDoux: You flinch violently in 50ms before realizing what cracked. Lazarus: Realizing "it’s just wind shaking dry leaves" shifts emotional trajectory to calm.',
              whyItFits: 'Matches Slide 11’s forest-sound example verbatim while exposing Slide 12’s accidental label swap.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'comp-reappraisal-suppression',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    title: 'Emotion Regulation Primary Forms',
    pairLabel: 'Cognitive Reappraisal vs. Expressive Suppression',
    literalDifference:
      'Cognitive Reappraisal alters how you interpret a trigger EARLY before emotion boils over; Suppression masks or hides outward emotional expression LATE while internal tension keeps burning.',
    examWatchOut:
      'Suppression is NOT strictly forbidden forever—the slides note it can be practical in select tactical contexts, but toxic as an everyday habit.',
    columns: ['Cognitive Reappraisal (Antecedent)', 'Suppression (Response Masking)'],
    rows: [
      {
        id: 'rs-mech',
        criterion: 'Timing, Physiological Cost & When Used',
        cells: [
          {
            id: 'rs-1',
            text: 'Uses reason early to re-evaluate the meaning of a situation; lowers physiological distress and protects relationships.',
            example: {
              title: 'Snappy Message Read With Empathy',
              scenario: 'Your teammate sends a clipped 3-word text. Instead of assuming disrespect, you think "Her clinic shift ended 10 minutes ago—she’s exhausted," staying calm.',
              whyItFits: 'Changes interpretation upstream so defensive anger never spikes.'
            }
          },
          {
            id: 'rs-2',
            text: 'Hides facial/verbal display or denies discomfort after arousal rises; drains working memory unless brief & tactical.',
            example: {
              title: 'Poker Face During Patient Intake vs. Bottling All Semester',
              scenario: 'Tactical: Staying poised for 5 minutes when an anxious client yells before debriefing afterward. Harmful: Smiling at everyone for months while never processing grief.',
              whyItFits: 'Separates short-term professional poise from unhealthy chronic bottling.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'comp-covert-overt',
    moduleId: '3-3-2',
    moduleCode: 'Module 3.3.2',
    title: 'Covert vs. Overt Regulation Strategies',
    pairLabel: 'Covert/Cognitive Tactics vs. Overt/Behavioral Tactics',
    literalDifference:
      'Covert strategies operate silently inside thought (avoidance, rumination, acceptance, distraction); Overt strategies operate via visible physical actions (avoidance, substances, exercise, eating, socializing).',
    examWatchOut:
      'BOTH lists contain helpful AND destructive options—do NOT assume Cognitive = healthy and Behavioral = unhealthy!',
    columns: ['Covert / Cognitive (Internal Thought)', 'Overt / Behavioral (Visible Action)'],
    rows: [
      {
        id: 'co-list',
        criterion: 'Adaptive vs. Maladaptive Examples',
        cells: [
          {
            id: 'co-1',
            text: 'Healthy: Acceptance, temporary Distraction. Maladaptive: Experiential Avoidance, Rumination.',
            example: {
              title: 'Accepting Exam Nervousness vs. 3-Day Rumination',
              scenario: 'Healthy: Saying "Nerves mean I care about tomorrow’s test" (Acceptance). Maladaptive: Replaying a minor social awkwardness 40 times at 2 AM (Rumination).',
              whyItFits: 'Both occur completely silently inside cognition yet produce opposite health outcomes.'
            }
          },
          {
            id: 'co-2',
            text: 'Healthy: Exercise, healthy Social Activities. Maladaptive: Behavioral Avoidance, Substance Abuse, stress Eating.',
            example: {
              title: 'Jogging & Coffee With Friends vs. Binge-Drinking Alone',
              scenario: 'Healthy: Running 3km and eating lunch with lab mates. Maladaptive: Drinking alcohol to numb grade disappointment or skipping class permanently.',
              whyItFits: 'Visible external actions either metabolize stress or compound it.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'comp-eustress-distress',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    title: 'Eustress vs. Distress & Stressor Sources',
    pairLabel: 'Eustress vs. Distress (Plus Stressor vs. Stress Response)',
    literalDifference:
      'Eustress comes from positive growth challenges requiring adaptation; Distress comes from negative, threatening events that overload coping capacity.',
    examWatchOut:
      'Both Eustress and Distress activate bodily arousal! Do not pick an option claiming Eustress causes zero physiological change.',
    columns: ['Eustress (Constructive Load)', 'Distress (Depleting Overload)'],
    rows: [
      {
        id: 'ed-diff',
        criterion: 'Trigger Events & Psychological Impact',
        cells: [
          {
            id: 'ed-1',
            text: 'Positive exciting milestones (graduation speech, winning varsity spot, starting dream internship) demanding real adjustment.',
            example: {
              title: 'Packing for Dream Exchange Semester Abroad',
              scenario: 'Your heart races packing visas and luggage—nerves run high, yet excitement sharpens focus and personal growth.',
              whyItFits: 'Positive demand still calls upon adaptation without feeling crushing.'
            }
          },
          {
            id: 'ed-2',
            text: 'Negative overwhelming threats (failing critical prerequisite, bereavement, chronic daily hassles) exceeding perceived control.',
            example: {
              title: 'Broken Laptop + Rent Due + 3 Finals Same Week',
              scenario: 'Stacked crises trigger headaches, insomnia, forgetfulness, and helplessness when resources feel too thin.',
              whyItFits: 'Exceeds manageable load and pushes toward Selye Exhaustion.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'comp-gas-phases',
    moduleId: '3-3-3',
    moduleCode: 'Module 3.3.3',
    title: 'Hans Selye’s General Adaptation Syndrome (1976)',
    pairLabel: 'Phase 1 Alarm vs. Phase 2 Resistance vs. Phase 3 Exhaustion',
    literalDifference:
      'Alarm briefly shocks then mobilizes fight-or-flight energy; Resistance holds artificially elevated coping; Exhaustion collapses once physiological reserves deplete.',
    examWatchOut:
      'Phase 2 looks deceptive from outside ("I feel unstoppable!")—meanwhile silent symptoms accumulate until sudden Phase 3 collapse.',
    columns: ['Phase 1: Alarm Reaction', 'Phase 2: Resistance', 'Phase 3: Exhaustion'],
    rows: [
      {
        id: 'gas-body',
        criterion: 'Biological Curve & Student Reality',
        cells: [
          {
            id: 'gas-1',
            text: 'Initial brief shock drop below baseline followed by rapid sympathetic adrenaline surge above normal.',
            example: {
              title: 'Pop-Quiz Announcement',
              scenario: 'Your stomach drops for 2 seconds ("shock"), then adrenaline sharpens eyesight and heart rate leaps to start writing.',
              whyItFits: 'Classic Alarm shock dip -> sympathetic mobilization.'
            }
          },
          {
            id: 'gas-2',
            text: 'Sustained elevated resistance above baseline; outward productivity hides rising fatigue, neck pain, and sleep debt.',
            example: {
              title: '3 Weeks of Thesis Crunch on 5 Hours Sleep',
              scenario: 'You still submit every draft on time, masking nagging headaches and short-temper until semester’s end.',
              whyItFits: 'High compensatory resistance slowly drains hidden reserves.'
            }
          },
          {
            id: 'gas-3',
            text: 'Reserves depleted; resistance curve plunges below baseline—illness, burnout, forgetfulness, emotional collapse.',
            example: {
              title: 'Catching Severe Flu Morning After Finals',
              scenario: 'The second deadlines ease—or one tiny extra hassle hits—immune resistance craters into fever, brain fog, and tears.',
              whyItFits: 'Depleted reserves fail to buffer even ordinary daily stressors.'
            }
          }
        ]
      }
    ]
  }
];
