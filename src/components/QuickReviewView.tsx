import React, { useMemo, useState } from 'react';
import { BookOpen, Eye, EyeOff, GraduationCap, Search, X, Zap } from 'lucide-react';
import { QUICK_REVIEW_MODULES } from '../data/quickReview';
import { ModuleId } from '../types/course';
import { CustomDropdown, DropdownOption } from './ui/CustomDropdown';

interface QuickReviewSectionProps {
  highlightDomId?: string | null;
  onJumpToLesson: (moduleId: ModuleId) => void;
  onJumpToExam: (moduleId: ModuleId) => void;
}

export function QuickReviewSection({
  highlightDomId,
  onJumpToLesson,
  onJumpToExam
}: QuickReviewSectionProps) {
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [keyword, setKeyword] = useState('');
  const [recallMode, setRecallMode] = useState(false);
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});

  const moduleOptions: DropdownOption[] = useMemo(
    () => [
      { value: 'all', label: `All Modules (${QUICK_REVIEW_MODULES.length} Express Sheets)` },
      ...QUICK_REVIEW_MODULES.map((m) => ({
        value: m.moduleId,
        label: `${m.moduleCode} · ${m.title}`
      }))
    ],
    []
  );

  const visibleModules = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return QUICK_REVIEW_MODULES.filter((mod) => {
      if (moduleFilter !== 'all' && mod.moduleId !== moduleFilter) return false;
      if (!q) return true;
      const inModuleHeader =
        mod.moduleCode.toLowerCase().includes(q) ||
        mod.title.toLowerCase().includes(q) ||
        mod.coreLine.toLowerCase().includes(q);
      if (inModuleHeader) return true;
      return mod.groups.some(
        (g) =>
          g.heading.toLowerCase().includes(q) ||
          g.items.some(
            (item) =>
              item.label.toLowerCase().includes(q) ||
              (item.note ?? '').toLowerCase().includes(q)
          )
      );
    }).map((mod) => {
      if (!q) return mod;
      const inHeader =
        mod.moduleCode.toLowerCase().includes(q) ||
        mod.title.toLowerCase().includes(q) ||
        mod.coreLine.toLowerCase().includes(q);
      if (inHeader) return mod;
      return {
        ...mod,
        groups: mod.groups
          .map((g) => {
            if (g.heading.toLowerCase().includes(q)) return g;
            const filteredItems = g.items.filter(
              (it) =>
                it.label.toLowerCase().includes(q) ||
                (it.note ?? '').toLowerCase().includes(q)
            );
            return { ...g, items: filteredItems };
          })
          .filter((g) => g.items.length > 0)
      };
    });
  }, [moduleFilter, keyword]);

  const toggleRevealItem = (itemKey: string) => {
    if (!recallMode) return;
    setRevealedKeys((prev) => ({ ...prev, [itemKey]: !prev[itemKey] }));
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <header className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Express Syllabus Sheet · Modules 2.4–3.3.3 · Direct Facts Only
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300">
            <Zap className="h-3.5 w-3.5 shrink-0" />
            Rapid Full-Course Review
          </span>
        </div>

        <h1 className="mt-1.5 font-display text-2xl font-semibold text-slate-900 sm:text-3xl dark:text-slate-100">
          Quick Review — Everything Condensed
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Every rule, theorist, date, list, and contrast across all 7 modules in direct bullet form—skipping filler prose when a term speaks for itself.
        </p>

        {/* Controls */}
        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-12 sm:items-end dark:border-slate-800">
          <CustomDropdown
            label="Filter Module"
            value={moduleFilter}
            options={moduleOptions}
            onChange={setModuleFilter}
            className="sm:col-span-5"
          />

          <div className="sm:col-span-4">
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              Filter Keyword
            </label>
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-950/60">
              <Search className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="e.g. Bandura, myelin, 1973..."
                className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder-slate-500"
              />
              {keyword && (
                <button
                  type="button"
                  onClick={() => setKeyword('')}
                  aria-label="Clear quick review filter"
                  className="shrink-0 rounded p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="sm:col-span-3">
            <button
              type="button"
              onClick={() => {
                setRecallMode((r) => !r);
                setRevealedKeys({});
              }}
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                recallMode
                  ? 'border-sky-600 bg-sky-600 text-white hover:bg-sky-700'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {recallMode ? (
                <>
                  <Eye className="h-3.5 w-3.5 shrink-0" />
                  <span>Show All Notes</span>
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5 shrink-0" />
                  <span>Recall Mode (Hide Notes)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Condensed Module Sheets */}
      {visibleModules.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            No quick-review items matched "{keyword}".
          </p>
          <button
            type="button"
            onClick={() => {
              setModuleFilter('all');
              setKeyword('');
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleModules.map((mod) => {
            const isHighlighted = highlightDomId === `qr-mod-${mod.moduleId}`;
            return (
              <section
                key={mod.moduleId}
                id={`qr-mod-${mod.moduleId}`}
                className={`rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900 ${
                  isHighlighted ? 'search-jump-highlight' : ''
                }`}
              >
                {/* Compact Module Strip */}
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                  <div className="min-w-0">
                    <p className="font-mono-num text-xs font-semibold text-sky-700 dark:text-sky-300">
                      {mod.moduleCode}
                    </p>
                    <h2 className="font-display text-lg font-semibold text-slate-900 sm:text-xl dark:text-slate-100">
                      {mod.title}
                    </h2>
                    <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                      {mod.coreLine}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onJumpToLesson(mod.moduleId)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Full Chapter
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpToExam(mod.moduleId)}
                      className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 transition hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-200 whitespace-nowrap"
                    >
                      <GraduationCap className="h-3.5 w-3.5" />
                      Quiz
                    </button>
                  </div>
                </div>

                {/* Groups Grid */}
                <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  {mod.groups.map((group) => (
                    <div
                      key={group.heading}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
                    >
                      <h3 className="mb-2 text-xs font-semibold tracking-wide text-slate-600 uppercase dark:text-slate-400">
                        {group.heading}
                      </h3>

                      {group.compactTags ? (
                        <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {group.items.map((item) => (
                            <li
                              key={item.label}
                              className="rounded-lg border border-slate-200/90 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                            >
                              {item.label}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                          {group.items.map((item) => {
                            const key = `${mod.moduleId}-${group.heading}-${item.label}`;
                            const isHidden = recallMode && Boolean(item.note) && !revealedKeys[key];

                            return (
                              <div
                                key={item.label}
                                onClick={() => toggleRevealItem(key)}
                                className={`py-1.5 first:pt-0 last:pb-0 text-xs leading-snug ${
                                  recallMode && item.note ? 'cursor-pointer select-none' : ''
                                }`}
                              >
                                <span className="font-semibold text-slate-900 dark:text-slate-100">
                                  {item.label}
                                </span>
                                {item.note && (
                                  <>
                                    <span className="mx-1.5 text-slate-400">—</span>
                                    {isHidden ? (
                                      <span className="inline-block rounded bg-slate-200 px-1.5 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                                        Tap to reveal
                                      </span>
                                    ) : (
                                      <span className="text-slate-700 dark:text-slate-300">
                                        {item.note}
                                      </span>
                                    )}
                                  </>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
