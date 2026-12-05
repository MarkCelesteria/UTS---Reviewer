import { LessonModule } from '../types/course';

export const lessonsPart2: LessonModule[] = [
  {
    id: '2-4',
    code: 'Module 2.4',
    partTitle: 'Part II · Unpacking the Self',
    title: 'The Political Self and Being a Filipino',
    subtitle: 'Constitutional citizenship, democratic institutions, cultural value systems, and active civic virtue',
    readingTime: '18 min read',
    pdfLabel: '2-4 Unpacking the Self - Political Self',
    overview:
      'Identity does not stop at private personality traits or family roles—it expands into legal membership in a political community and shared national character. This module grounds who you are as a citizen under the 1987 Philippine Constitution, contrasts blood-right and soil-right citizenship rules, unpacks why democracy requires participatory virtue rather than passive obedience, and examines the twin faces of Filipino cultural values.',
    sections: [
      {
        id: '2-4-intuition',
        title: 'Why the Political Self Exists: Legal Belonging Meets Moral Commitment',
        kind: 'intuition',
        paragraphs: [
          'Human beings rarely survive or flourish as isolated individuals. Once communities grow beyond immediate kinship groups, societies require formal rules to decide who belongs, who shares collective burdens like taxation and defense, and who holds the authority to make binding laws. That formal membership—coupled with how you see your duties toward neighbors you will never personally meet—is your Political Self.',
          'For Filipino students, the political self operates on two interwoven planes. On the legal plane, the 1987 Philippine Constitution defines exactly who is a Filipino citizen and protects fundamental human rights against state overreach. On the cultural and psychological plane, centuries of shared struggle, communal survival, and colonial history forged distinct Filipino habits—some remarkably resilient (bayanihan, pakikisama, humor under crisis), and others quietly corrosive to civic institutions (kanya-kanya syndrome, extreme personalism, colonial mentality).',
          'Understanding both planes prevents a common mistake: treating citizenship merely as a passport stamp or a birth certificate. As the closing principle of this unit warns, legal status alone cannot sustain a republic—civic commitment must come not merely from abstract reasoning in the head, but from lived care in the heart.'
        ],
        callout: {
          title: 'Core Civic Principle',
          body: 'The commitment to fulfilling the responsibilities of a citizen does not come from the head, but from the heart.',
          variant: 'quote'
        }
      },
      {
        id: '2-4-mechanics',
        title: 'Formal Rules: Constitutional Citizenship, Jus Sanguinis vs. Jus Soli, and Democracy',
        kind: 'mechanics',
        paragraphs: [
          'Under Article IV, Section 1 of the 1987 Philippine Constitution, Philippine citizenship is strictly enumerated into four legal categories. Notice that the Philippines follows the Jus Sanguinis (right of blood) principle as its primary rule for citizenship by birth—meaning nationality is inherited from citizen parents rather than automatically granted by the territory where delivery occurred (Jus Soli).',
          'A person who is not a citizen at birth may still acquire citizenship later through Naturalization—a formal judicial act of adopting a foreign national and clothing them with the privileges of a native-born citizen. Crucially, naturalization is not mere residency: it legally implies renouncing one’s former nationality and entering a new political allegiance toward the Philippine body politic (2 Am. Jur. 651, par. 188, cited in de Leon 2011).',
          'Politically, the Philippines operates as a Democracy—derived from the Greek words demos ("people") and kratos ("power" or "rule"). In a democracy, supreme power and civic responsibility rest with all citizens, exercised either directly or through freely elected representatives. To prevent tyranny of the crowd, majority rule is constitutionally paired with the protection of individual human rights, and power is decentralized across regional and local governments so leadership remains accessible and responsive to ordinary citizens.'
        ],
        formalRules: [
          {
            label: 'Art. IV, Sec. 1(1)',
            detail: 'Those who are citizens of the Philippines at the time of the adoption of the 1987 Constitution.'
          },
          {
            label: 'Art. IV, Sec. 1(2)',
            detail: 'Those whose fathers or mothers are citizens of the Philippines (embodies Jus Sanguinis regardless of birth country).'
          },
          {
            label: 'Art. IV, Sec. 1(3)',
            detail: 'Those born before January 17, 1973, of Filipino mothers, who elect Philippine citizenship upon reaching the age of majority.'
          },
          {
            label: 'Art. IV, Sec. 1(4)',
            detail: 'Those who are naturalized in accordance with Philippine law.'
          },
          {
            label: 'Democratic Sustainment Formula',
            detail: 'Participatory Attitude (active involvement, not passive acceptance of the status quo) + Citizen Virtue (care for the common good cultivated through respectful political discourse) = Durable Democracy.'
          }
        ]
      },
      {
        id: '2-4-edge-cases',
        title: 'Nuances: Cultural Values Polarity & The January 17, 1973 Historical Rule',
        kind: 'edge-cases',
        paragraphs: [
          'Why does Article IV, Section 1(3) single out the exact date January 17, 1973? Prior to the 1973 Constitution (under the 1935 Constitution), citizenship followed patrilineal descent unless a child born to a Filipino mother and an alien father formally elected Philippine citizenship upon reaching legal majority (age 21 at the time, later lowered to 18). From January 17, 1973 onward, children of Filipino mothers automatically became citizens at birth under Section 1(2) without needing an election procedure.',
          'A second crucial nuance lies in Filipino cultural traits: the very same relational closeness that fuels resilience can turn toxic when unchecked. Take Family Orientation and Pakikisama (smooth interpersonal relations). In times of calamity, family ties and bayanihan act as an informal social safety net where neighbors rebuild roofs together. Yet pushed to excess, family orientation morphs into Extreme Family Centeredness—manifesting as nepotism, political dynasties, and putting kin loyalty above public merit. Similarly, pakikisama can degrade into submissiveness or "sipsip" conformity when students or citizens refuse to challenge wrongdoing out of fear of offending peers.',
          'The full syllabus distinguishes 7 Core Strengths (Pakikisama, Family Orientation, Joy and Humor, Flexibility/Adaptability/Creativity, Hard Work and Industry, Faith and Religiosity, Ability to Survive) against 7 Core Weaknesses (Extreme Personalism, Extreme Family Centeredness, Lack of Discipline, Passivity and Lack of Initiative, Colonial Mentality, Kanya-Kanya Syndrome, Lack of Self-Analysis and Reflection). Additionally, everyday cultural vocabulary such as hiya (shame/propriety), utang na loob (debt of gratitude), bahala na (fatalistic trust or courageous resolve), amor propio (self-esteem/pride), mañana habit (procrastination), ningas cogon (strong start, rapid burnout), pamamagitan (mediation), and fiesta grande illustrates how private emotion scripts govern public behavior.'
        ]
      },
      {
        id: '2-4-traps',
        title: 'Common Exam Traps in Political Self',
        kind: 'exam-traps',
        paragraphs: [
          'Trap 1 — Confusing Jus Sanguinis with Jus Soli: Many students assume being born inside a Manila hospital automatically grants Philippine citizenship to any newborn. Incorrect! That describes Jus Soli (used in countries like the United States). Under the 1987 Constitution, a child born in Manila to two foreign tourists does NOT automatically acquire Philippine citizenship by birth; conversely, a child born in Tokyo to a Filipino father or mother IS a Philippine citizen under Jus Sanguinis.',
          'Trap 2 — Misreading the "January 17, 1973" Election Clause: Exam questions often test a student born in 1998 to a Filipino mother and a foreign father. Because 1998 is AFTER January 17, 1973, Section 1(2) applies directly—no election at age of majority is required! Section 1(3) applies ONLY to those born BEFORE January 17, 1973 of Filipino mothers.',
          'Trap 3 — Thinking Democracy = Pure Majority Rule: If an exam option defines democracy solely as "whatever 51% of voters want becomes law without restriction," eliminate it. True democracy requires majority rule balanced with protection of basic individual human rights, decentralized governance, and active citizen participation.'
        ]
      }
    ],
    definitions: [
      {
        id: 'def-jus-sanguinis',
        term: 'Jus Sanguinis',
        source: 'Latin: "Right of Blood"',
        definition: 'Principle of nationality law where citizenship is determined by the citizenship of one or both parents at the time of birth, regardless of geographic birthplace.',
        examNote: 'Primary citizenship rule of the Philippines under 1987 Constitution Art. IV, Sec. 1(2).'
      },
      {
        id: 'def-jus-soli',
        term: 'Jus Soli',
        source: 'Latin: "Right of Soil"',
        definition: 'Principle where citizenship is acquired automatically by virtue of being born within the territorial jurisdiction of a state.',
        examNote: 'NOT the Philippine rule; classic exam distractor when paired with Art. IV, Sec. 1.'
      },
      {
        id: 'def-naturalization',
        term: 'Naturalization',
        source: '2 Am. Jur. 651 / de Leon (2011)',
        definition: 'The judicial act of adopting a foreigner and clothing them with the privileges of a native-born citizen; legally implies renouncing former nationality and entering allegiance to a new body politic.',
        examNote: 'Remember the dual implication: renunciation of former nationality + entry into a new body politic.'
      },
      {
        id: 'def-democracy',
        term: 'Democracy (Demos + Kratos)',
        source: 'Classical Political Theory',
        definition: 'System where supreme power and civic responsibility rest with all citizens directly or via freely elected representatives, combining majority rule with individual rights and local decentralization.',
        examNote: 'Prime function: protecting basic human rights; survives on citizen virtue and participatory attitude.'
      },
      {
        id: 'def-kanya-kanya',
        term: 'Kanya-Kanya Syndrome',
        source: 'Filipino Values Analysis',
        definition: 'A self-serving, crab-mentality attitude characterized by personal envy and putting private convenience above the common good, undermining cooperative civic progress.',
        examNote: 'Direct opposite of bayanihan and democratic civic virtue.'
      },
      {
        id: 'def-ningas-cogon',
        term: 'Ningas Cogon & Mañana Habit',
        source: 'Filipino Cultural Lexicon',
        definition: 'Ningas cogon refers to intense initial enthusiasm that burns out quickly like dry cogon grass; mañana habit refers to habitual procrastination ("mamaya na").',
        examNote: 'Often grouped under the weakness "Lack of Discipline" or "Passivity".'
      }
    ],
    walkthroughs: [
      {
        id: 'wt-2-4-1',
        moduleId: '2-4',
        title: 'Case 1: Determining Citizenship Under Article IV, Section 1',
        problemType: 'Constitutional Clause Analysis',
        setup: 'Mateo was born in Osaka, Japan in 2004. His father is a Japanese national, and his mother was a Filipino citizen at the time of his birth. Meanwhile, his older maternal uncle, Kenji, was born in Tokyo in 1969 to the same Filipino grandmother and a Japanese grandfather, and Kenji formally elected Philippine citizenship upon turning 21.',
        question: 'Under Article IV, Section 1 of the 1987 Philippine Constitution, what is the exact legal basis for Mateo’s and Kenji’s Philippine citizenship?',
        steps: [
          {
            stepNumber: 1,
            title: 'Check the governing principle for birth abroad',
            whatHappens: 'Rule out Jus Soli (Japan birthplace does not make Mateo exclusively Japanese under Philippine law) and apply Jus Sanguinis.',
            whyItWorks: 'The 1987 Constitution tracks blood descent from citizen parents rather than birthplace territory.'
          },
          {
            stepNumber: 2,
            title: 'Apply Section 1(2) to Mateo (born 2004)',
            whatHappens: 'Mateo was born after January 17, 1973 to a Filipino mother, making him a Philippine citizen automatically at birth under Art. IV, Sec. 1(2).',
            whyItWorks: 'Sec. 1(2) treats mothers and fathers equally ("whose fathers or mothers are citizens of the Philippines"), requiring no election procedure.'
          },
          {
            stepNumber: 3,
            title: 'Apply Section 1(3) to Uncle Kenji (born 1969)',
            whatHappens: 'Because Kenji was born BEFORE January 17, 1973 to a Filipino mother and foreign father, his status falls under Art. IV, Sec. 1(3), validated by his timely election upon reaching age of majority.',
            whyItWorks: 'Sec. 1(3) specifically bridges pre-1973 births when only paternal lineage conferred automatic citizenship unless elected.'
          }
        ],
        finalTakeaway: 'Mateo is a Filipino citizen under Art. IV, Sec. 1(2) (Jus Sanguinis via Filipino mother); Kenji is a Filipino citizen under Art. IV, Sec. 1(3) (pre-1973 maternal election clause).'
      },
      {
        id: 'wt-2-4-2',
        moduleId: '2-4',
        title: 'Case 2: Diagnosing Cultural Value Polarity in Student Governance',
        problemType: 'Values & Civic Virtue Evaluation',
        setup: 'During a barangay youth project cleanup, a committee launches enthusiastically on Day 1 with banners and selfies, stops showing up by Day 3, and leaves three members doing the work while others complain privately that the student council president only appointed her cousins as committee heads.',
        question: 'Identify the exact Filipino cultural weaknesses demonstrated and explain what democratic virtue intervention restores the project.',
        steps: [
          {
            stepNumber: 1,
            title: 'Diagnose the Day 1 vs. Day 3 drop-off',
            whatHappens: 'Initial burst followed by total abandonment exemplifies ningas cogon paired with lack of discipline.',
            whyItWorks: 'Effort was driven by novelty and visibility rather than sustained civic commitment.'
          },
          {
            stepNumber: 2,
            title: 'Diagnose the cousin appointments and private complaining',
            whatHappens: 'Appointing relatives over qualified peers reflects Extreme Family Centeredness / Extreme Personalism; bystanders disengaging into private grumbling instead of constructive feedback reflects Kanya-Kanya Syndrome and Lack of Initiative.',
            whyItWorks: 'Turning public roles into personal family favors erodes public trust, while silent cynicism replaces democratic accountability.'
          },
          {
            stepNumber: 3,
            title: 'Apply Democratic Virtue & Political Discourse',
            whatHappens: 'Replacing nepotism with open merit criteria and holding respectful public forums exemplifies participatory attitude and political discourse aimed at the common good.',
            whyItWorks: 'Democracy thrives when citizens evaluate leadership fairness openly, listen respectfully, and sustain shared obligations beyond initial hype.'
          }
        ],
        finalTakeaway: 'The scenario demonstrates ningas cogon, extreme family centeredness, and kanya-kanya syndrome—solvable by participatory accountability and political discourse.'
      }
    ],
    slideBreakdown: [
      { slideRange: 'Slides 1–4', title: '1987 Constitution Art. IV Sec. 1 & Citizenship Principles', summary: 'Enumerates the 4 constitutional classes of Filipino citizens and contrasts Jus Sanguinis (blood), Jus Soli (soil), and Judicial Naturalization.' },
      { slideRange: 'Slides 5–6', title: 'Democracy Mechanics & Citizen Virtue', summary: 'Defines demos + kratos, majority rule paired with individual rights, decentralization, participatory attitude, and moral bond of belonging.' },
      { slideRange: 'Slides 7–10', title: 'Filipino Cultural Values: Lexicon, 7 Strengths & 7 Weaknesses', summary: 'Maps core Filipino terms (pakikisama, hiya, utang na loob, bayanihan, etc.) into the 7 structural strengths and 7 societal weaknesses.' },
      { slideRange: 'Slides 11–13', title: 'Duties of a Citizen in a Democracy', summary: 'Details civic obligations (taxes, law, defense, discourse, celebrating others’ success, evaluating institutions) and heart-led commitment.' }
    ],
    relatedComparisonIds: ['comp-citizenship', 'comp-filipino-values']
  },
  {
    id: '2-5',
    code: 'Module 2.5',
    partTitle: 'Part II · Unpacking the Self',
    title: 'The Digital Self',
    subtitle: 'Online identity, selective self-presentation, Belk’s extended self, public-wall shifts, and internet use risk',
    readingTime: '16 min read',
    pdfLabel: '2-5 Unpacking the Self - Digital Self',
    overview:
      'Every login prompt, profile avatar, curated story, and liked post asks an urgent psychological question: Is who you are online still who you are offline? This module examines how digital platforms transform identity construction through selective self-presentation, Belk’s Extended Self theory, avatar embodiment, the historic flip between private and public selves, online disinhibition, and the 13 clinical warning signs of pathological internet use.',
    sections: [
      {
        id: '2-5-intuition',
        title: 'Why the Digital Self Exists: Extending Identity Beyond Physical Skin',
        kind: 'intuition',
        paragraphs: [
          'Before smartphones and social feeds, your identity traveled roughly as fast as your physical body. People learned who you were by speaking with you face-to-face, watching your habits in class, or visiting your home. Entering the internet changed the rules overnight: digital spaces require an explicit identification device (a username, handle, email, or verified ID) just to walk through the door.',
          'Rather than staying a passive ID card, that online profile quickly becomes a stage and a workshop. Because you control which photos to upload, which comments to delete, and which hobbies to feature, you engage in Selective Self-Presentation—building a carefully edited digital self that interacts with academic life, peer pressure, and personal exploration.',
          'Crucially, psychologist and consumer theorist Russell W. Belk observed that we do not treat digital profiles, avatars, or online playlists merely as external tools. We absorb them into what he calls the Extended Self: our sense of "me" stretches outward to include our digital possessions, game characters, photo archives, and social network connections.'
        ],
        callout: {
          title: 'Bartle (2004) on Avatar Embodiment',
          body: 'Virtual worlds let you find out who you are by letting you be who you want to be.',
          variant: 'quote'
        }
      },
      {
        id: '2-5-mechanics',
        title: 'Formal Mechanics: Extended Self, Private-to-Public Shift & Online Disinhibition',
        kind: 'mechanics',
        paragraphs: [
          'Belk’s framework identifies three concrete mechanisms in digital selfhood. First, Embodiment Online: users form genuine psycho-physiological identification with avatars that represent idealized versions of themselves (height, confidence, style, or bravery they wish to test). Second, Digital Possessions as Identity Markers: acquiring virtual badges, rare skins, curated playlists, or follower associations functions like buying signature clothes offline—it manages others’ impressions while serving as personal memory markers (with attachment varying significantly by age).',
          'Third, consider how the boundary between the Private Self and the Public Self "on the Wall" has completely inverted across generations. In the past, being private was the effortless default—your thoughts stayed in a physical diary unless you deliberately published them or stood on a podium. Being public required significant effort. At present, living publicly "on the wall" is the frictionless default (automatic timestamps, location check-ins, shared photo albums, read receipts), whereas keeping life genuinely private requires deliberate effort—configuring privacy settings, declining tags, and resisting oversharing impulses.',
          'Finally, digital anonymity and screen mediation trigger Online Disinhibition—the loosening of everyday social restraints online. Disinhibition is two-sided: positive disinhibition lets shy students ask honest mental-health questions or express authentic creativity they would hide in class; negative disinhibition fuels cyberbullying, hostile flame wars, toxic anonymity, and compulsive oversharing that blurs real-world and virtual consequences.'
        ],
        formalRules: [
          {
            label: 'Selective Self-Presentation',
            detail: 'Curating specific traits, images, and narratives online to project an idealized yet socially recognizable persona; may either integrate with or fracture from the offline self.'
          },
          {
            label: 'Private vs. Public Self Inversion',
            detail: 'Past: Private = Default, Public = Effortful. Present: Public ("on the wall") = Default, Private = Effortful.'
          },
          {
            label: 'Digital Archival Persistence',
            detail: 'Social media reaffirms self and others while storing collective/individual memory traces—raising the question of whether personal selfhood persists in digital archives.'
          },
          {
            label: 'Pathological Internet Use Threshold',
            detail: 'Assessed via 13 behavioral warning signs spanning sleep sacrifice, deception about screen time, mood volatility offline, relational displacement, and loss of non-digital hobbies.'
          }
        ]
      },
      {
        id: '2-5-edge-cases',
        title: 'Nuances: Positive vs. Toxic Disinhibition & The Reality Blur',
        kind: 'edge-cases',
        paragraphs: [
          'A frequent misconception is assuming online disinhibition is always bad. In reality, psychological research highlights both positive and negative disinhibition. A student struggling with grief or social anxiety who finds supportive peer groups in a moderated forum experiences benign disinhibition—opening up faster because the screen lowers immediate embarrassment. Trouble begins when anonymity detaches empathy ("there are no real feelings behind that username") or when oversharing compromises future safety and reputation.',
          'Equally subtle is the psychological impact of maintaining multiple conflicting personas across accounts (e.g., an ultra-polished LinkedIn/Instagram persona vs. an impulsive anonymous alt account). Managing contradictory self-presentations increases cognitive load and can blur boundaries between virtual validation (likes, streaks) and real-world self-worth, damaging both everyday cognition and interpersonal behavior.',
          'The 13 Warning Signs of Pathologic Internet Use give concrete behavioral criteria distinguishing heavy academic use from harmful compulsion: (1) reduced sleep to stay online; (2) frequent email/message checking; (3) lying about time spent online when alone; (4) anger when denied access; (5) distorted time perception ("I only opened it for 5 minutes" -> 3 hours elapsed); (6) replacing study, sports, or socializing; (7) neglecting old offline friends for online acquaintances; (8) preferring internet time over family/friends; (9) irritation when interrupted; (10) failing self-set time limits; (11) moody/frustrated when offline; (12) craving/anxiety to get back online; (13) dropping pre-internet hobbies.'
        ]
      },
      {
        id: '2-5-traps',
        title: 'Common Exam Traps in Digital Self',
        kind: 'exam-traps',
        paragraphs: [
          'Trap 1 — Reversing the Past vs. Present Private/Public Rule: Double-check the direction of effort! Today, the Public Self ("on the wall") is the default and Privacy requires effort; in the past, Privacy was the default and Publicity required effort.',
          'Trap 2 — Assuming Digital Possessions Don’t Count in Belk’s Extended Self: Belk explicitly expands the Extended Self into the digital world—virtual game armor, curated playlists, photo clouds, and digital badges serve as real impression-management tools and memory markers just like physical watches or trophies.',
          'Trap 3 — Confusing High Study Hours Online with Pathologic Internet Use: Spending 5 hours online researching a thesis does NOT equal pathological use unless behavioral distress markers appear (lying about use, anger when interrupted, sleep sacrifice for compulsive scrolling, dropping real-life relationships and hobbies).'
        ]
      }
    ],
    definitions: [
      {
        id: 'def-selective-presentation',
        term: 'Selective Self-Presentation',
        source: 'Digital Identity Studies',
        definition: 'The deliberate curation of digital details, images, captions, and statuses to construct a desired representation of the real-world self online.',
        examNote: 'Can strengthen self-coherence when integrated with real identity, or widen insecurity if overly fabricated.'
      },
      {
        id: 'def-extended-self',
        term: 'Extended Self in the Digital World',
        source: 'Russell W. Belk',
        definition: 'Theory that the self extends beyond the physical body to incorporate material objects, digital possessions, avatars, shared archives, and social ties as part of identity.',
        examNote: 'Explains why losing a hacked game account or deleted photo archive feels like genuine personal loss.'
      },
      {
        id: 'def-online-disinhibition',
        term: 'Online Disinhibition',
        source: 'Digital Psychology',
        definition: 'Reduced psychological restraint in digital spaces driven by anonymity, invisibility, and absence of immediate physical feedback—producing either helpful openness or hostile oversharing.',
        examNote: 'Always remember it has BOTH positive and negative impacts.'
      },
      {
        id: 'def-pathologic-internet',
        term: 'Pathologic Internet Use (13 Signs)',
        source: 'Module 2.5 Clinical Checklist',
        definition: 'Maladaptive pattern of digital engagement marked by sleep deprivation, deception about screen hours, failed self-limits, offline irritability, altered time perception, and replacement of offline friendships/hobbies.',
        examNote: 'Key diagnostic markers: relational displacement, withdrawal moodiness offline, and deception.'
      }
    ],
    walkthroughs: [
      {
        id: 'wt-2-5-1',
        moduleId: '2-5',
        title: 'Case 1: Analyzing Avatar Attachment & The Private/Public Inversion',
        problemType: 'Belk Extended Self & Media Shift',
        setup: 'Lara spends hours customizing her RPG guild leader’s armor and posts daily location-tagged gym stories without adjusting default privacy controls. When an account bug temporarily hides her character skins and deletes two years of profile highlights, she feels anxious as though part of her real self vanished.',
        question: 'Explain Lara’s reaction using Belk’s Extended Self, Bartle’s Avatar Embodiment, and the Private/Public Self framework.',
        steps: [
          {
            stepNumber: 1,
            title: 'Identify Digital Possessions & Embodiment',
            whatHappens: 'Lara’s armor skins and profile highlights act as impression-management tokens and memory markers, while her guild leader avatar embodies an ideal confident self.',
            whyItWorks: 'Under Belk’s Extended Self and Bartle (2004), users form psycho-physiological identification with virtual possessions and avatars, making account loss feel like identity loss.'
          },
          {
            stepNumber: 2,
            title: 'Diagnose the Effortless Public Wall',
            whatHappens: 'Posting location-tagged stories by default illustrates how the Public Self "on the wall" is now the zero-friction baseline.',
            whyItWorks: 'Modern platforms push public broadcasting automatically; maintaining a Private Self today requires conscious effort (restricting visibility, disabling location tags).'
          }
        ],
        finalTakeaway: 'Lara’s emotional distress reflects Belk’s digital Extended Self + Bartle’s ideal avatar embodiment, while her unedited location-tagged posts demonstrate that Public Self is today’s default.'
      },
      {
        id: 'wt-2-5-2',
        moduleId: '2-5',
        title: 'Case 2: Screening Disinhibition vs. Pathologic Internet Use',
        problemType: 'Behavioral Risk Evaluation',
        setup: 'Marco stays awake until 3:30 AM every night grinding ranked matches and checking Discord every few minutes. When his roommate asks him to turn down the volume, Marco snaps angrily. He tells his parents he only plays "one quick match," skips intramural basketball—a sport he used to love—and feels restless whenever Wi-Fi goes out.',
        question: 'Distinguish ordinary online socialization from Pathologic Internet Use using the 13 warning signs from Module 2.5.',
        steps: [
          {
            stepNumber: 1,
            title: 'Map specific behaviors to the 13 Warning Signs',
            whatHappens: 'Identify 5 distinct markers in Marco’s vignette: (1) reduced sleep for online time, (2) frequent message checking, (3) anger/distress when interrupted, (4) lying about duration ("one quick match"), and (5) abandoning pre-internet hobbies (basketball) plus offline restlessness.',
            whyItWorks: 'Diagnostic risk is determined by functional impairment, deception, and withdrawal—not merely having online friends.'
          },
          {
            stepNumber: 2,
            title: 'Evaluate real vs. virtual trade-off',
            whatHappens: 'Online gaming shifted from a healthy recreational outlet into relational and health displacement.',
            whyItWorks: 'Replacing restorative sleep, physical sports, and honest communication signals a need for boundary restoration and offline re-engagement.'
          }
        ],
        finalTakeaway: 'Marco exhibits multiple clinical warning signs of Pathologic Internet Use (sleep sacrifice, deception, interruption hostility, hobby loss, offline anxiety).'
      }
    ],
    slideBreakdown: [
      { slideRange: 'Slides 1–4', title: 'Online Identity & Selective Self-Presentation', summary: 'Defines digital ID requirements, developmental/academic complexity, and how users construct selective personas online.' },
      { slideRange: 'Slides 5–8', title: 'Belk’s Extended Self, Avatars & Digital Possessions', summary: 'Explains psycho-physiological avatar embodiment (Bartle, 2004) and virtual possessions as memory markers and impression managers.' },
      { slideRange: 'Slides 9–12', title: 'Public Wall Shift, Disinhibition & Personal Archives', summary: 'Contrasts past vs. present private/public effort, positive/negative online disinhibition, and social media as collective memory.' },
      { slideRange: 'Slide 13', title: '13 Warning Signs of Pathologic Internet Use', summary: 'Provides the full 13-item behavioral screening checklist for compulsive digital engagement.' }
    ],
    relatedComparisonIds: ['comp-private-public', 'comp-disinhibition']
  }
];
