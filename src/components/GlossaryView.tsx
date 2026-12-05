import React, { useMemo, useState } from 'react';
import { BookOpen, Search, X, ArrowRight, BookText } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { GlossaryEntry, TOTAL_GLOSSARY } from '../data/glossary';
import { ModuleId } from '../types/course';
import { CustomDropdown, DropdownOption } from './ui/CustomDropdown';

interface TotalGlossarySectionProps {
  highlightDomId?: string | null;
  onJumpToLesson: (moduleId: ModuleId, domId?: string) => void;
}

type AlphaBucket = 'all' | '0-9' | 'A-C' | 'D-F' | 'G-L' | 'M-P' | 'R-Z';

const ALPHA_BUCKETS: { id: AlphaBucket; label: string }[] = [
  { id: 'all', label: 'All A–Z' },
  { id: '0-9', label: '0–9' },
  { id: 'A-C', label: 'A–C' },
  { id: 'D-F', label: 'D–F' },
  { id: 'G-L', label: 'G–L' },
  { id: 'M-P', label: 'M–P' },
  { id: 'R-Z', label: 'R–Z' }
];

function matchesAlphaBucket(term: string, bucket: AlphaBucket): boolean {
  if (bucket === 'all') return true;
  const first = term.trim().charAt(0).toUpperCase();
  if (bucket === '0-9') return /^[0-9]/.test(first);
  if (bucket === 'A-C') return first >= 'A' && first <= 'C';
  if (bucket === 'D-F') return first >= 'D' && first <= 'F';
  if (bucket === 'G-L') return first >= 'G' && first <= 'L';
  if (bucket === 'M-P') return first >= 'M' && first <= 'P';
  if (bucket === 'R-Z') return first >= 'R' && first <= 'Z';
  return true;
}

export function TotalGlossarySection({
  highlightDomId,
  onJumpToLesson
}: TotalGlossarySectionProps) {
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [alphaBucket, setAlphaBucket] = useState<AlphaBucket>('all');
  const [keyword, setKeyword] = useState('');

  const moduleOptions: DropdownOption[] = useMemo(
    () => [
      { value: 'all', label: `All Modules (${TOTAL_GLOSSARY.length} Terms)` },
      ...LESSONS.map((l) => {
        const count = TOTAL_GLOSSARY.filter((g) => g.moduleId === l.id).length;
        return {
          value: l.id,
          label: `${l.code} · ${l.title}`,
          sublabel: `${count} terms`
        };
      })
    ],
    []
  );

  const filteredEntries = useMemo<GlossaryEntry[]>(() => {
    const q = keyword.trim().toLowerCase();
    return TOTAL_GLOSSARY.filter((entry) => {
      if (moduleFilter !== 'all' && entry.moduleId !== moduleFilter) return false;
      if (!matchesAlphaBucket(entry.term, alphaBucket)) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        entry.examNote.toLowerCase().includes(q) ||
        (entry.source ?? '').toLowerCase().includes(q) ||
        entry.moduleCode.toLowerCase().includes(q)
      );
    });
  }, [moduleFilter, alphaBucket, keyword]);

  const bucketCounts = useMemo(() => {
    const counts: Record<AlphaBucket, number> = {
      all: 0,
      '0-9': 0,
      'A-C': 0,
      'D-F': 0,
      'G-L': 0,
      'M-P': 0,
      'R-Z': 0
    };
    const q = keyword.trim().toLowerCase();
    for (const entry of TOTAL_GLOSSARY) {
      if (moduleFilter !== 'all' && entry.moduleId !== moduleFilter) continue;
      if (
        q &&
        !(
          entry.term.toLowerCase().includes(q) ||
          entry.definition.toLowerCase().includes(q) ||
          entry.examNote.toLowerCase().includes(q) ||
          (entry.source ?? '').toLowerCase().includes(q)
        )
      ) {
        continue;
      }
      counts.all++;
      for (const b of ALPHA_BUCKETS) {
        if (b.id !== 'all' && matchesAlphaBucket(entry.term, b.id)) {
          counts[b.id]++;
        }
      }
    }
    return counts;
  }, [moduleFilter, keyword]);

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Course Glossary · Modules 2.4–3.3.3 ·{' '}
            <span className="font-mono-num">{TOTAL_GLOSSARY.length}</span> Defined Concepts
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 dark:text-sky-300">
            <BookText className="h-3.5 w-3.5" />
            Alphabetical Reference
          </span>
        </div>

        <h1 className="mt-1.5 font-display text-2xl font-semibold text-slate-900 sm:text-3xl dark:text-slate-100">
          Total Glossary
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Every core legal term, neurobiological structure, psychological theory, cultural trait, and coping protocol from Modules 2.4 through 3.3.3—organized A–Z with quick module jumps and exam focus cues.
        </p>

        {/* Controls Bar: Module Dropdown + Inline Filter + A-Z Letter Buckets */}
        <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <CustomDropdown
              label="Filter by Module"
              value={moduleFilter}
              options={moduleOptions}
              onChange={setModuleFilter}
            />

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Filter Terms by Keyword
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-950/60">
                <Search className="h-4 w-4 shrink-0 text-slate-400" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Type a term, theorist, or exam cue..."
                  className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder-slate-500"
                />
                {keyword && (
                  <button
                    type="button"
                    onClick={() => setKeyword('')}
                    aria-label="Clear glossary filter"
                    className="rounded p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* A-Z Segmented Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950/50">
              {ALPHA_BUCKETS.map((b) => {
                const active = alphaBucket === b.id;
                const count = bucketCounts[b.id];
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setAlphaBucket(b.id)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-sky-700 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {b.label} <span className="font-mono-num opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>

            <p className="font-mono-num text-xs font-medium text-slate-500 dark:text-slate-400">
              Showing {filteredEntries.length} of {TOTAL_GLOSSARY.length} terms
            </p>
          </div>
        </div>
      </header>

      {/* Glossary Entries Directory */}
      {filteredEntries.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            No glossary entries matched your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setModuleFilter('all');
              setAlphaBucket('all');
              setKeyword('');
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
          >
            Reset Glossary Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredEntries.map((entry) => {
            const isHighlighted = highlightDomId === `gloss-${entry.id}`;
            return (
              <section
                key={entry.id}
                id={`gloss-${entry.id}`}
                className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 ${
                  isHighlighted ? 'search-jump-highlight' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {entry.moduleCode}
                      {entry.source ? ` · ${entry.source}` : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => onJumpToLesson(entry.moduleId, entry.lessonDefDomId)}
                      className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:underline dark:text-sky-300 whitespace-nowrap shrink-0"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Open Module</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>

                  <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-slate-900 dark:text-slate-100">
                    {entry.term}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {entry.definition}
                  </p>
                </div>

                <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs font-medium leading-relaxed text-sky-800 dark:border-slate-800 dark:text-sky-300">
                  Exam Focus: {entry.examNote}
                </p>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
