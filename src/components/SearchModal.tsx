import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  ArrowRight,
  BookOpen,
  Columns2,
  GraduationCap,
  Sparkles,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { COMPARISONS } from '../data/comparisons';
import { TOTAL_GLOSSARY } from '../data/glossary';
import { QUICK_REVIEW_MODULES } from '../data/quickReview';
import { MCQ_BANK, SCENARIO_DRILLS } from '../data/exams';
import { PROF_IDENTIFICATION_ITEMS, PROF_REVIEW_QUESTIONS } from '../data/professorTest';
import { SearchHit } from '../types/course';
import { findLocalSimilarMatches } from '../utils/semanticFallback';

interface SearchModalProps {
  open: boolean;
  initialQuery?: string;
  onClose: () => void;
  onSelectHit: (hit: SearchHit) => void;
}

interface IndexedHit extends SearchHit {
  fullBody: string;
}

interface AiMatchResult {
  id: string;
  reason: string;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function HighlightedText({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length || !text) return <>{text}</>;
  const cleanTerms = terms.filter((t) => t.length >= 2).slice(0, 6);
  if (!cleanTerms.length) return <>{text}</>;

  const pattern = new RegExp(`(${cleanTerms.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, idx) => {
        const isMatch = cleanTerms.some((t) => part.toLowerCase() === t.toLowerCase());
        return isMatch ? (
          <mark
            key={idx}
            className="rounded-xs bg-sky-100 px-0.5 font-semibold text-sky-900 dark:bg-sky-900/70 dark:text-sky-100"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        );
      })}
    </>
  );
}

export function SearchModal({ open, initialQuery = '', onClose, onSelectHit }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [aiMatches, setAiMatches] = useState<AiMatchResult[]>([]);
  const [similaritySource, setSimilaritySource] = useState<'ai' | 'local'>('ai');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [lastAiQuery, setLastAiQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery(initialQuery);
      setAiMatches([]);
      setAiError(null);
      setLastAiQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
      setAiMatches([]);
      setAiError(null);
      setLastAiQuery('');
    }
  }, [open, initialQuery]);

  const index = useMemo<IndexedHit[]>(() => {
    const items: IndexedHit[] = [];

    for (const lesson of LESSONS) {
      items.push({
        id: `hit-lesson-${lesson.id}`,
        kind: 'lesson',
        title: `${lesson.code}: ${lesson.title}`,
        subtitle: lesson.partTitle,
        snippet: lesson.overview,
        fullBody: `${lesson.subtitle} ${lesson.overview} ${lesson.slideBreakdown
          .map((s) => `${s.title} ${s.summary}`)
          .join(' ')}`,
        targetView: 'lessons',
        moduleId: lesson.id,
        domId: `lesson-top-${lesson.id}`
      });

      for (const sec of lesson.sections) {
        const rulesText = (sec.formalRules ?? [])
          .map((r) => `${r.label} ${r.detail}`)
          .join(' ');
        const calloutText = sec.callout ? `${sec.callout.title} ${sec.callout.body}` : '';
        const body = `${sec.paragraphs.join(' ')} ${rulesText} ${calloutText}`;
        items.push({
          id: `hit-sec-${sec.id}`,
          kind: 'section',
          title: sec.title,
          subtitle: `${lesson.code} · Textbook Section`,
          snippet: sec.paragraphs[0] ?? body,
          fullBody: body,
          targetView: 'lessons',
          moduleId: lesson.id,
          domId: `sec-${sec.id}`
        });
      }

      for (const def of lesson.definitions) {
        items.push({
          id: `hit-def-${def.id}`,
          kind: 'definition',
          title: def.term,
          subtitle: `${lesson.code} · Definition${def.source ? ` (${def.source})` : ''}`,
          snippet: `${def.definition} ${def.examNote}`,
          fullBody: `${def.definition} ${def.examNote} ${def.source ?? ''}`,
          targetView: 'lessons',
          moduleId: lesson.id,
          domId: `def-${def.id}`
        });
      }

      for (const wt of lesson.walkthroughs) {
        const stepsText = wt.steps
          .map((s) => `${s.title} ${s.whatHappens} ${s.whyItWorks}`)
          .join(' ');
        items.push({
          id: `hit-wt-${wt.id}`,
          kind: 'walkthrough',
          title: wt.title,
          subtitle: `${lesson.code} · Worked Walkthrough`,
          snippet: `${wt.setup} ${wt.question}`,
          fullBody: `${wt.setup} ${wt.question} ${stepsText} ${wt.finalTakeaway}`,
          targetView: 'lessons',
          moduleId: lesson.id,
          domId: `wt-${wt.id}`
        });
      }
    }

    for (const comp of COMPARISONS) {
      const allCellText = comp.rows
        .flatMap((r) =>
          r.cells.map(
            (c) =>
              `${c.text} ${c.example.title} ${c.example.scenario} ${c.example.whyItFits}`
          )
        )
        .join(' ');
      items.push({
        id: `hit-comp-${comp.id}`,
        kind: 'comparison',
        title: `${comp.title}: ${comp.pairLabel}`,
        subtitle: `${comp.moduleCode} · Key Distinction (X vs. Y)`,
        snippet: `${comp.literalDifference} ${comp.examWatchOut}`,
        fullBody: `${comp.literalDifference} ${comp.examWatchOut} ${allCellText}`,
        targetView: 'lessons',
        moduleId: comp.moduleId,
        comparisonId: comp.id,
        domId: `comp-${comp.id}`
      });
    }

    for (const qr of QUICK_REVIEW_MODULES) {
      const bodyText = qr.groups
        .map((g) => `${g.heading} ${g.items.map((i) => `${i.label} ${i.note ?? ''}`).join(' ')}`)
        .join(' ');
      items.push({
        id: `hit-qr-${qr.moduleId}`,
        kind: 'lesson',
        title: `Quick Review · ${qr.moduleCode}: ${qr.title}`,
        subtitle: 'Express Direct Review Sheet',
        snippet: qr.coreLine,
        fullBody: `${qr.coreLine} ${bodyText}`,
        targetView: 'lessons',
        moduleId: qr.moduleId,
        domId: `qr-mod-${qr.moduleId}`
      });
    }

    for (const entry of TOTAL_GLOSSARY) {
      if (!entry.isSupplemental) continue;
      items.push({
        id: `hit-gloss-${entry.id}`,
        kind: 'definition',
        title: entry.term,
        subtitle: `${entry.moduleCode} · Total Glossary${entry.source ? ` (${entry.source})` : ''}`,
        snippet: `${entry.definition} ${entry.examNote}`,
        fullBody: `${entry.definition} ${entry.examNote} ${entry.source ?? ''}`,
        targetView: 'lessons',
        moduleId: entry.moduleId,
        domId: `gloss-${entry.id}`
      });
    }

    for (const mcq of MCQ_BANK) {
      items.push({
        id: `hit-mcq-${mcq.id}`,
        kind: 'question',
        title: mcq.conceptAnchor,
        subtitle: `${mcq.moduleCode} · Exam Question (${mcq.difficulty})`,
        snippet: mcq.stem,
        fullBody: `${mcq.stem} ${mcq.options.map((o) => `${o.text} ${o.rationale}`).join(' ')}`,
        targetView: 'exam',
        moduleId: mcq.moduleId,
        questionId: mcq.id,
        domId: `mcq-${mcq.id}`
      });
    }

    for (const drill of SCENARIO_DRILLS) {
      items.push({
        id: `hit-drill-${drill.id}`,
        kind: 'question',
        title: drill.title,
        subtitle: `${drill.moduleCode} · ${drill.category}`,
        snippet: drill.prompt,
        fullBody: `${drill.prompt} ${drill.choices.map((c) => c.label).join(' ')} ${drill.stepByStepSolution
          .map((s) => `${s.label} ${s.detail}`)
          .join(' ')}`,
        targetView: 'exam',
        moduleId: drill.moduleId,
        questionId: drill.id,
        domId: `drill-${drill.id}`
      });
    }

    for (const pq of PROF_REVIEW_QUESTIONS) {
      items.push({
        id: `hit-prof-${pq.id}`,
        kind: 'question',
        title: pq.conceptAnchor,
        subtitle: `${pq.moduleCode} · Prof Review (${pq.difficulty})`,
        snippet: pq.stem,
        fullBody: `${pq.stem} ${pq.options.map((o) => `${o.text} ${o.rationale}`).join(' ')}`,
        targetView: 'exam',
        moduleId: pq.moduleId,
        questionId: pq.id,
        domId: `prof-${pq.id}`
      });
    }

    for (const item of PROF_IDENTIFICATION_ITEMS) {
      items.push({
        id: `hit-prof-id-${item.id}`,
        kind: 'question',
        title: `Teacher Review Q${item.number} · ${item.officialAnswer}`,
        subtitle: `${item.moduleCode} · Teacher Self-Assessment (Identification)`,
        snippet: item.prompt,
        fullBody: `${item.prompt} ${item.officialAnswer} ${item.acceptedAnswers.join(' ')} ${item.explanation}`,
        targetView: 'exam',
        moduleId: item.moduleId,
        questionId: item.id,
        domId: `prof-id-${item.id}`
      });
    }

    return items;
  }, []);

  const hitById = useMemo(
    () => Object.fromEntries(index.map((item) => [item.id, item])),
    [index]
  );

  // Extract quoted phrases + individual words
  const parsedQuery = useMemo(() => {
    const raw = query.trim();
    const quotedPhrases: string[] = [];
    const stripped = raw.replace(/"([^"]+)"/g, (_m, p1) => {
      const cleaned = p1.trim().toLowerCase();
      if (cleaned) quotedPhrases.push(cleaned);
      return ' ';
    });
    const words = stripped
      .toLowerCase()
      .split(/\s+/)
      .map((w) => w.trim())
      .filter((w) => w.length >= 1);

    const rawPhrase = raw.replace(/"/g, '').trim().toLowerCase();
    return { quotedPhrases, words, rawPhrase };
  }, [query]);

  const localResults = useMemo(() => {
    const { quotedPhrases, words, rawPhrase } = parsedQuery;
    if (!rawPhrase) {
      return index.slice(0, 8).map((item) => ({ item, matchType: 'Browse', score: 0 }));
    }

    const scored: { item: IndexedHit; matchType: string; score: number }[] = [];

    for (const item of index) {
      const titleLow = item.title.toLowerCase();
      const subLow = item.subtitle.toLowerCase();
      const bodyLow = item.fullBody.toLowerCase();
      const combined = `${titleLow} ${subLow} ${bodyLow}`;

      // Quoted exact phrases must all appear
      if (quotedPhrases.some((ph) => !combined.includes(ph))) {
        continue;
      }

      // Check all words match (or contiguous raw phrase matches)
      const hasContiguousPhrase = rawPhrase.includes(' ') && combined.includes(rawPhrase);
      const allWordsPresent = words.every((w) => combined.includes(w));

      if (!hasContiguousPhrase && !allWordsPresent) {
        continue;
      }

      let score = 0;
      let matchType = words.length > 1 ? 'All Words' : 'Word Match';

      if (quotedPhrases.length > 0 || hasContiguousPhrase) {
        score += 60;
        matchType = 'Exact Phrase';
      }
      if (titleLow.includes(rawPhrase)) score += 50;
      for (const w of words) {
        if (titleLow.includes(w)) score += 18;
        if (new RegExp(`\\b${escapeRegExp(w)}\\b`, 'i').test(combined)) score += 12;
        if (bodyLow.includes(w)) score += 4;
      }

      scored.push({ item, matchType, score });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 15);
  }, [index, parsedQuery]);

  const highlightTerms = useMemo(() => {
    const { quotedPhrases, words, rawPhrase } = parsedQuery;
    if (quotedPhrases.length > 0) return quotedPhrases;
    if (rawPhrase.includes(' ')) return [rawPhrase, ...words];
    return words;
  }, [parsedQuery]);

  const runAiSimilarSearch = async () => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setAiLoading(true);
    setAiError(null);
    setLastAiQuery(trimmed);

    try {
      const candidates = index.map((item) => ({
        id: item.id,
        title: item.title,
        subtitle: item.subtitle,
        snippet: item.snippet
      }));

      const res = await fetch('/api/search/semantic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: trimmed, candidates })
      });

      const contentType = res.headers.get('content-type') ?? '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        const serverMatches = Array.isArray(data.matches) ? data.matches : [];
        if (serverMatches.length > 0) {
          setSimilaritySource('ai');
          setAiMatches(serverMatches);
          return;
        }
      }

      // Static hosting (e.g. GitHub Pages) or unconfigured key: seamless built-in concept similarity
      const localMatches = findLocalSimilarMatches(trimmed, index);
      setSimilaritySource('local');
      setAiMatches(localMatches);
      if (localMatches.length === 0) {
        setAiError(`No related concepts matched "${trimmed}". Try a course keyword or phrase.`);
      }
    } catch {
      const localMatches = findLocalSimilarMatches(trimmed, index);
      setSimilaritySource('local');
      setAiMatches(localMatches);
      if (localMatches.length === 0) {
        setAiError(`No related concepts matched "${trimmed}". Try a course keyword or phrase.`);
      }
    } finally {
      setAiLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-2.5 pt-8 backdrop-blur-xs sm:p-6 sm:pt-16"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the book"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        <div className="flex items-center gap-1.5 border-b border-slate-200 px-2.5 py-2.5 sm:gap-2 sm:px-4 sm:py-3 dark:border-slate-800">
          <Search className="h-4 w-4 shrink-0 text-sky-600 sm:h-5 sm:w-5 dark:text-sky-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (aiError) setAiError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && query.trim()) {
                e.preventDefault();
                runAiSimilarSearch();
              }
            }}
            placeholder='Search a word, "exact phrase", or describe an idea...'
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder-slate-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setAiMatches([]);
                setAiError(null);
              }}
              className="shrink-0 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            disabled={!query.trim() || aiLoading}
            onClick={runAiSimilarSearch}
            className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-2 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700 disabled:opacity-40 whitespace-nowrap shrink-0 sm:gap-1.5 sm:px-2.5"
            title="Find conceptually similar lessons, definitions, and questions using AI"
          >
            {aiLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            <span className="sm:hidden">Similar</span>
            <span className="hidden sm:inline">Similar (AI)</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            Esc
          </button>
        </div>

        <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-1.5 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-400">
          Tip: Type a word (<span className="font-mono-num">myelin</span>), wrap phrases in quotes (
          <span className="font-mono-num">"right of blood"</span>), or press{' '}
          <strong className="font-semibold text-slate-700 dark:text-slate-200">
            Enter / Similar (AI)
          </strong>{' '}
          for related concepts.
        </div>

        <div className="max-h-[65vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
          {/* AI Similarity Search Error or Results */}
          {aiError && (
            <div className="flex items-start gap-2.5 bg-amber-50/80 px-4 py-3 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>{aiError}</span>
            </div>
          )}

          {aiMatches.length > 0 && lastAiQuery === query.trim() && (
            <div className="bg-sky-50/40 dark:bg-sky-950/20">
              <div className="flex items-center gap-1.5 border-b border-sky-100 px-4 py-2 text-[11px] font-semibold tracking-wide text-sky-800 uppercase dark:border-sky-900/50 dark:text-sky-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {similaritySource === 'ai'
                    ? 'AI Similar Concept Matches'
                    : 'Related Concept & Synonym Matches'}
                </span>
              </div>
              <div className="divide-y divide-sky-100/80 dark:divide-sky-900/40">
                {aiMatches.map((m) => {
                  const hit = hitById[m.id];
                  if (!hit) return null;
                  return (
                    <button
                      key={`ai-${m.id}`}
                      type="button"
                      onClick={() => {
                        onSelectHit(hit);
                        onClose();
                      }}
                      className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition hover:bg-sky-50/70 dark:hover:bg-sky-950/40"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="mt-0.5 text-sky-600 dark:text-sky-400 shrink-0">
                          {hit.kind === 'comparison' ? (
                            <Columns2 className="h-4 w-4" />
                          ) : hit.targetView === 'lessons' ? (
                            <BookOpen className="h-4 w-4" />
                          ) : (
                            <GraduationCap className="h-4 w-4" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-sky-700 dark:text-sky-300">
                            {hit.subtitle} · AI Match
                          </p>
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {hit.title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                            {m.reason}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-slate-400" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Direct Word & Phrase Matches */}
          {localResults.length === 0 ? (
            <div className="px-6 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              <p>No exact word or phrase matched "{query}".</p>
              <button
                type="button"
                disabled={aiLoading}
                onClick={runAiSimilarSearch}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-800 transition hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-200"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Search Similar Concepts with AI
              </button>
            </div>
          ) : (
            localResults.map(({ item: hit, matchType }) => (
              <button
                key={hit.id}
                type="button"
                onClick={() => {
                  onSelectHit(hit);
                  onClose();
                }}
                className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/70"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 text-sky-600 dark:text-sky-400 shrink-0">
                    {hit.kind === 'comparison' ? (
                      <Columns2 className="h-4 w-4" />
                    ) : hit.targetView === 'lessons' ? (
                      <BookOpen className="h-4 w-4" />
                    ) : (
                      <GraduationCap className="h-4 w-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {hit.subtitle}
                      {query.trim() ? ` · ${matchType}` : ''}
                    </p>
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      <HighlightedText text={hit.title} terms={highlightTerms} />
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                      <HighlightedText text={hit.snippet} terms={highlightTerms} />
                    </p>
                  </div>
                </div>
                <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-slate-400" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
