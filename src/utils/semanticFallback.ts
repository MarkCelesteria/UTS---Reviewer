export interface SemanticCandidate {
  id: string;
  title: string;
  subtitle: string;
  snippet: string;
  fullBody: string;
}

export interface SemanticMatch {
  id: string;
  reason: string;
}

const CONCEPT_GROUPS: { triggers: string[]; expands: string[]; note: string }[] = [
  {
    triggers: ['cramming', 'all-nighter', 'forgetting', 'study', 'memorize', 'exam prep', 'flashcard', 'brain'],
    expands: ['distributed practice', 'spacing effect', 'retrieval practice', 'encoding', 'consolidation', 'neuroplasticity', 'metacognition', 'mnemonics'],
    note: 'Connects study habits and memory retention to active learning and brain plasticity principles.'
  },
  {
    triggers: ['quit', 'lazy', 'procrastinate', 'procrastination', 'give up', 'start strong', 'tomorrow', 'colonial', 'crab'],
    expands: ['ningas cogon', 'manana', 'bahala na', 'crab mentality', 'colonial mentality', 'hospitality', 'bayanihan'],
    note: 'Maps everyday student habits or social attitudes to Filipino cultural traits and political values.'
  },
  {
    triggers: ['citizenship', 'passport', 'foreigner', 'blood', 'birth', 'soil', 'born', 'constitution', 'vote', 'politics'],
    expands: ['jus sanguinis', 'jus soli', 'naturalization', '1987', 'article iv', 'active citizenship', 'political self'],
    note: 'Links legal nationality rules, birthright doctrines, and civic duty to the Political Self module.'
  },
  {
    triggers: ['online', 'social media', 'fake', 'profile', 'avatar', 'troll', 'hate', 'cyberbully', 'filter', 'anonymous', 'screen', 'phone', 'internet'],
    expands: ['belk', 'extended self', 'selective self-presentation', 'anonymity', 'disinhibition', 'benign', 'toxic', 'digital self', 'cyber'],
    note: 'Connects online behavior, identity curation, and anonymity effects to Digital Self theory.'
  },
  {
    triggers: ['confidence', 'doubt', 'believe', 'talent', 'fail', 'failure', 'smart', 'iq', 'street smart', 'people skills', 'empathy'],
    expands: ['self-efficacy', 'bandura', 'mastery', 'social modeling', 'growth mindset', 'fixed mindset', 'dweck', 'sternberg', 'triarchic', 'interpersonal', 'intrapersonal', 'gardner'],
    note: 'Links confidence, ability beliefs, and intelligence models to motivation and cognitive performance.'
  },
  {
    triggers: ['goal', 'plan', 'dream', 'need', 'sleep', 'food', 'hungry', 'basic', 'drive', 'deadline'],
    expands: ['s.m.a.r.t', 'attainable', 'physiological', 'maslow', 'hierarchy', 'motivation', 'intrinsic', 'extrinsic', 'goal-setting'],
    note: 'Connects personal drives, foundational needs, and structured goal planning.'
  },
  {
    triggers: ['burnout', 'burnt out', 'overwhelmed', 'tired', 'panic', 'worried', 'anxious', 'wedding', 'graduation', 'good stress', 'sick'],
    expands: ['stress', 'eustress', 'distress', 'general adaptation syndrome', 'alarm', 'resistance', 'exhaustion', 'selye', 'problem-focused', 'emotion-focused', 'who'],
    note: 'Relates stress symptoms, positive challenges, and coping strategies to Selye’s GAS model.'
  },
  {
    triggers: ['angry', 'sad', 'happy', 'scared', 'fear', 'heart racing', 'sweating', 'crying', 'poker face', 'hide', 'mask', 'bottle up'],
    expands: ['emotion', 'behavioral expression', 'subjective', 'physiological', 'james-lange', 'cannon-bard', 'schachter', 'reappraisal', 'suppression', 'goleman', 'emotional intelligence', 'survival'],
    note: 'Matches bodily arousal, facial masking, or regulation habits to core emotion and EI theories.'
  }
];

function stemWord(w: string): string {
  return w
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .replace(/(ations?|ings?|ed|ies|es|s)$/, '');
}

export function findLocalSimilarMatches(
  rawQuery: string,
  candidates: SemanticCandidate[],
  limit = 8
): SemanticMatch[] {
  const qLow = rawQuery.trim().toLowerCase();
  if (!qLow) return [];

  const tokens = qLow
    .split(/\s+/)
    .map((t) => t.replace(/[^a-z0-9.-]/g, ''))
    .filter((t) => t.length >= 2);
  const stems = tokens.map(stemWord).filter((s) => s.length >= 3);

  const expandedTerms: { term: string; reason: string }[] = [];
  for (const group of CONCEPT_GROUPS) {
    const triggered = group.triggers.some(
      (trig) => qLow.includes(trig) || tokens.some((tok) => trig.includes(tok) && tok.length >= 4)
    );
    if (triggered) {
      for (const exp of group.expands) {
        expandedTerms.push({ term: exp, reason: group.note });
      }
    }
  }

  const scored: { id: string; score: number; reason: string }[] = [];

  for (const item of candidates) {
    const titleLow = item.title.toLowerCase();
    const subLow = item.subtitle.toLowerCase();
    const bodyLow = item.fullBody.toLowerCase();
    const combined = `${titleLow} ${subLow} ${bodyLow}`;

    let score = 0;
    const matchedConcepts = new Set<string>();
    let groupNote = '';

    for (const tok of tokens) {
      if (titleLow.includes(tok)) {
        score += 18;
        matchedConcepts.add(tok);
      } else if (subLow.includes(tok)) {
        score += 10;
        matchedConcepts.add(tok);
      } else if (bodyLow.includes(tok)) {
        score += 5;
        matchedConcepts.add(tok);
      }
    }

    for (const st of stems) {
      if (titleLow.includes(st)) score += 9;
      else if (bodyLow.includes(st)) score += 3;
    }

    for (const exp of expandedTerms) {
      if (titleLow.includes(exp.term)) {
        score += 22;
        matchedConcepts.add(exp.term);
        groupNote = exp.reason;
      } else if (combined.includes(exp.term)) {
        score += 12;
        matchedConcepts.add(exp.term);
        if (!groupNote) groupNote = exp.reason;
      }
    }

    if (score >= 10) {
      const topTerms = Array.from(matchedConcepts).slice(0, 3).join(', ');
      const reason =
        groupNote ||
        `Shares core conceptual terminology (${topTerms || rawQuery.trim()}) with your search.`;
      scored.push({ id: item.id, score, reason });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(({ id, reason }) => ({ id, reason }));
}
