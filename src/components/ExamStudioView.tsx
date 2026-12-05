import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Shuffle,
  BookOpen,
  FileText,
  ChevronRight,
  ClipboardCheck,
  Eye
} from 'lucide-react';
import { MCQ_BANK, SCENARIO_DRILLS, ESSAY_PROMPTS } from '../data/exams';
import { PROFESSOR_TEST_ITEMS, PROFESSOR_TEST_META } from '../data/professorTest';
import { ExamSubMode, McqQuestion, ModuleId } from '../types/course';
import { CustomDropdown, DropdownOption } from './ui/CustomDropdown';

interface ExamStudioViewProps {
  initialModuleFilter?: string;
  subMode: ExamSubMode;
  onSubModeChange: (mode: ExamSubMode) => void;
  highlightDomId?: string | null;
  onJumpToLesson: (moduleId: ModuleId) => void;
}

function normalizeAnswer(val: string): string {
  return val
    .trim()
    .toUpperCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\s+/g, ' ');
}

export function ExamStudioView({
  initialModuleFilter = 'all',
  subMode,
  onSubModeChange,
  highlightDomId,
  onJumpToLesson
}: ExamStudioViewProps) {
  const [moduleFilter, setModuleFilter] = useState<string>(initialModuleFilter);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [shuffleSeed, setShuffleSeed] = useState(0);

  // Professor's 20-Item Identification Review state
  const [profInputs, setProfInputs] = useState<Record<string, string>>({});
  const [profChecked, setProfChecked] = useState<Record<string, boolean>>({});
  const [profRevealed, setProfRevealed] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    setModuleFilter(initialModuleFilter);
  }, [initialModuleFilter]);

  // Drill states
  const [drillChoices, setDrillChoices] = useState<Record<string, string>>({});
  const [drillStepReveal, setDrillStepReveal] = useState<Record<string, number>>({});

  // Essay states
  const [essayChecks, setEssayChecks] = useState<Record<string, boolean>>({});
  const [essayModelVisible, setEssayModelVisible] = useState<Record<string, boolean>>({});

  const filterOptions: DropdownOption[] = [
    { value: 'all', label: 'All Modules (Full Comprehensive Exam)' },
    { value: '2-4', label: 'Module 2.4 · Political Self' },
    { value: '2-5', label: 'Module 2.5 · Digital Self' },
    { value: '3-1', label: 'Module 3.1 · Learning & Memory' },
    { value: '3-2', label: 'Module 3.2 · Setting Goals' },
    { value: '3-3-1', label: 'Module 3.3.1 · Emotions' },
    { value: '3-3-2', label: 'Module 3.3.2 · EI & Regulation' },
    { value: '3-3-3', label: 'Module 3.3.3 · Stress Management' }
  ];

  const filteredMcqs = useMemo(() => {
    const base: McqQuestion[] =
      moduleFilter === 'all'
        ? MCQ_BANK
        : MCQ_BANK.filter((q) => q.moduleId === moduleFilter);

    if (shuffleSeed === 0) return base;
    const copy = [...base];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 7 + shuffleSeed * 3) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [moduleFilter, shuffleSeed]);

  const answeredCount = filteredMcqs.filter((q) => selectedAnswers[q.id]).length;
  const correctCount = filteredMcqs.filter((q) => {
    const chosen = selectedAnswers[q.id];
    return q.options.some((o) => o.id === chosen && o.isCorrect);
  }).length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header & Mode Switcher */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Interactive Exam Studio · Rationales, Professor Review, Drills &amp; Rubrics
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-slate-900 sm:text-3xl dark:text-slate-100">
            Practice Exam &amp; Diagnostic Drills
          </h1>
        </div>

        <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
          {[
            { id: 'professor', label: `Professor Review (${PROFESSOR_TEST_ITEMS.length})` },
            { id: 'mcq', label: 'MCQ Bank' },
            { id: 'drills', label: 'Case Drills' },
            { id: 'essays', label: 'Essay Rubrics' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSubModeChange(tab.id as ExamSubMode)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                subMode === tab.id
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* MCQ BANK */}
      {subMode === 'mcq' && (
        <div className="space-y-5">
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <CustomDropdown
                label="Topic Filter"
                value={moduleFilter}
                options={filterOptions}
                onChange={setModuleFilter}
                className="w-full sm:w-72"
              />
              <div className="flex flex-wrap items-center gap-2">
                <div className="mr-1 font-mono-num text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Score: {correctCount} / {answeredCount} answered ({filteredMcqs.length} total)
                </div>
                <button
                  type="button"
                  onClick={() => setShuffleSeed((s) => s + 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  Shuffle
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedAnswers({})}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Clear Answers
                </button>
              </div>
            </div>

          </div>

          <div className="space-y-4">
            {filteredMcqs.map((q, idx) => {
              const chosenId = selectedAnswers[q.id];
              const isHighlighted = highlightDomId === `mcq-${q.id}`;
              return (
                <div
                  key={q.id}
                  id={`mcq-${q.id}`}
                  className={`rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 ${
                    isHighlighted ? 'search-jump-highlight' : ''
                  }`}
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-num text-xs font-medium text-slate-500 dark:text-slate-400">
                      Q{idx + 1} · {q.moduleCode} · {q.difficulty} · {q.conceptAnchor}
                    </span>
                    <button
                      type="button"
                      onClick={() => onJumpToLesson(q.moduleId)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline dark:text-sky-300 whitespace-nowrap"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Review Lesson
                    </button>
                  </div>

                  <p className="text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    {q.stem}
                  </p>

                  <div className="mt-4 space-y-2.5">
                    {q.options.map((opt) => {
                      const isSelected = chosenId === opt.id;
                      const showFeedback = Boolean(chosenId);
                      let styleClass =
                        'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200';
                      if (showFeedback) {
                        if (opt.isCorrect) {
                          styleClass =
                            'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500/80 dark:bg-emerald-950/40 dark:text-emerald-100';
                        } else if (isSelected) {
                          styleClass =
                            'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-500/80 dark:bg-rose-950/40 dark:text-rose-100';
                        } else {
                          styleClass =
                            'border-slate-200 bg-white text-slate-500 opacity-85 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt.id }))
                          }
                          className={`w-full rounded-xl border p-3.5 text-left transition ${styleClass}`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="mt-0.5 font-mono-num text-xs font-bold uppercase shrink-0">
                              {opt.id}.
                            </span>
                            <div className="flex-1 text-sm leading-relaxed">
                              <div className="flex items-start justify-between gap-2">
                                <span className="font-medium">{opt.text}</span>
                                {showFeedback && opt.isCorrect && (
                                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                )}
                                {showFeedback && isSelected && !opt.isCorrect && (
                                  <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                                )}
                              </div>
                              {showFeedback && (
                                <p className="mt-2 border-t border-slate-200/70 pt-2 text-xs leading-relaxed dark:border-slate-700/70">
                                  {opt.rationale}
                                </p>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PROFESSOR'S 20-ITEM FINAL EXAM SELF-ASSESSMENT */}
      {subMode === 'professor' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {PROFESSOR_TEST_META.subtitle} · {PROFESSOR_TEST_META.totalItems} Items
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {PROFESSOR_TEST_META.title}
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {PROFESSOR_TEST_META.instructions}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const allChecked: Record<string, boolean> = {};
                    const allRev: Record<string, boolean> = {};
                    PROFESSOR_TEST_ITEMS.forEach((it) => {
                      allChecked[it.id] = true;
                      allRev[it.id] = true;
                    });
                    setProfChecked(allChecked);
                    setProfRevealed(allRev);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Reveal All Answers
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfInputs({});
                    setProfChecked({});
                    setProfRevealed({});
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Form
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
              <CustomDropdown
                label="Filter by Module"
                value={moduleFilter}
                options={filterOptions}
                onChange={setModuleFilter}
                className="w-full sm:w-72"
              />
              <div className="font-mono-num text-sm font-semibold text-slate-800 dark:text-slate-200">
                Score:{' '}
                {
                  PROFESSOR_TEST_ITEMS.filter((item) => {
                    if (!profChecked[item.id]) return false;
                    const norm = normalizeAnswer(profInputs[item.id] ?? '');
                    return item.acceptedAnswers.some((ans) => normalizeAnswer(ans) === norm);
                  }).length
                }{' '}
                /{' '}
                {PROFESSOR_TEST_ITEMS.filter((item) => profChecked[item.id]).length} checked (
                {PROFESSOR_TEST_ITEMS.length} total)
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {PROFESSOR_TEST_ITEMS.filter(
              (it) => moduleFilter === 'all' || it.moduleId === moduleFilter
            ).map((item) => {
              const rawVal = profInputs[item.id] ?? '';
              const normalized = normalizeAnswer(rawVal);
              const isChecked = Boolean(profChecked[item.id]);
              const isRevealed = Boolean(profRevealed[item.id]);
              const isMatch =
                isChecked &&
                normalized.length > 0 &&
                item.acceptedAnswers.some((ans) => normalizeAnswer(ans) === normalized);
              const hasLowercase = rawVal.trim().length > 0 && rawVal !== rawVal.toUpperCase();
              const isHighlighted = highlightDomId === `prof-${item.id}`;

              return (
                <div
                  key={item.id}
                  id={`prof-${item.id}`}
                  className={`rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 ${
                    isHighlighted ? 'search-jump-highlight' : ''
                  }`}
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-num text-xs font-medium text-slate-500 dark:text-slate-400">
                      Item {item.number} of {PROFESSOR_TEST_ITEMS.length} · {item.sourceSlideNote}
                    </span>
                    <button
                      type="button"
                      onClick={() => onJumpToLesson(item.moduleId)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline dark:text-sky-300 whitespace-nowrap"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Review Lesson
                    </button>
                  </div>

                  <p className="text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.prompt}
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setProfChecked((prev) => ({ ...prev, [item.id]: true }));
                      setProfRevealed((prev) => ({ ...prev, [item.id]: true }));
                    }}
                    className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center"
                  >
                    <input
                      type="text"
                      value={rawVal}
                      onChange={(e) => {
                        const val = e.target.value;
                        setProfInputs((prev) => ({ ...prev, [item.id]: val }));
                        if (profChecked[item.id]) {
                          setProfChecked((prev) => ({ ...prev, [item.id]: false }));
                        }
                      }}
                      placeholder="TYPE ANSWER IN CAPITAL LETTERS..."
                      className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 font-mono-num text-sm font-medium uppercase text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="submit"
                        disabled={!normalized}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-700 disabled:opacity-40 whitespace-nowrap"
                      >
                        <ClipboardCheck className="h-3.5 w-3.5" />
                        Check Answer
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setProfRevealed((prev) => ({
                            ...prev,
                            [item.id]: !prev[item.id]
                          }))
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        {isRevealed ? 'Hide' : 'Answer'}
                      </button>
                    </div>
                  </form>

                  {hasLowercase && (
                    <p className="mt-1.5 text-[11px] font-medium text-amber-700 dark:text-amber-300">
                      Reminder: In the actual Google Form, enter answers in ALL CAPITAL LETTERS ({rawVal.toUpperCase()}).
                    </p>
                  )}

                  {(isChecked || isRevealed) && (
                    <div
                      className={`mt-4 rounded-xl border p-4 text-sm ${
                        isChecked
                          ? isMatch
                            ? 'border-emerald-300 bg-emerald-50/80 dark:border-emerald-800 dark:bg-emerald-950/35'
                            : 'border-amber-300 bg-amber-50/80 dark:border-amber-800 dark:bg-amber-950/35'
                          : 'border-sky-200 bg-sky-50/70 dark:border-sky-900/60 dark:bg-sky-950/35'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-semibold">
                          {isChecked ? (
                            isMatch ? (
                              <>
                                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                                <span className="text-emerald-900 dark:text-emerald-200">
                                  Correct · Exact Form Answer: {item.canonicalAnswer}
                                </span>
                              </>
                            ) : (
                              <>
                                <XCircle className="h-4 w-4 text-amber-700 dark:text-amber-400" />
                                <span className="text-amber-950 dark:text-amber-100">
                                  Expected Answer: {item.canonicalAnswer}
                                </span>
                              </>
                            )
                          ) : (
                            <span className="text-sky-900 dark:text-sky-200">
                              Official Answer Key: {item.canonicalAnswer}
                            </span>
                          )}
                        </div>
                      </div>

                      {item.multipleValidNote && (
                        <p className="mt-2 text-xs font-semibold text-sky-800 dark:text-sky-300">
                          Accepted Variations: {item.multipleValidNote}
                        </p>
                      )}

                      <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {item.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* INTERACTIVE CASE DRILLS */}
      {subMode === 'drills' && (
        <div className="space-y-5">
          {SCENARIO_DRILLS.map((drill) => {
            const chosen = drillChoices[drill.id];
            const revealedSteps = drillStepReveal[drill.id] ?? 0;
            const total = drill.stepByStepSolution.length;
            const isHighlighted = highlightDomId === `drill-${drill.id}`;

            return (
              <div
                key={drill.id}
                id={`drill-${drill.id}`}
                className={`rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 ${
                  isHighlighted ? 'search-jump-highlight' : ''
                }`}
              >
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {drill.moduleCode} · {drill.category}
                </p>
                <h2 className="mt-0.5 font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {drill.title}
                </h2>
                <p className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200">
                  {drill.prompt}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {drill.choices.map((ch) => {
                    const picked = chosen === ch.id;
                    const isRight = ch.id === drill.correctChoiceId;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200';
                    if (chosen) {
                      if (isRight) {
                        cls =
                          'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (picked) {
                        cls =
                          'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-100';
                      }
                    }
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => {
                          setDrillChoices((prev) => ({ ...prev, [drill.id]: ch.id }));
                          setDrillStepReveal((prev) => ({
                            ...prev,
                            [drill.id]: Math.max(prev[drill.id] ?? 0, 1)
                          }));
                        }}
                        className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${cls}`}
                      >
                        {ch.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {revealedSteps < total && (
                    <button
                      type="button"
                      onClick={() =>
                        setDrillStepReveal((prev) => ({
                          ...prev,
                          [drill.id]: Math.min(total, (prev[drill.id] ?? 0) + 1)
                        }))
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700 whitespace-nowrap"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                      Reveal Solution Step ({revealedSteps + 1}/{total})
                    </button>
                  )}
                  {revealedSteps > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setDrillChoices((prev) => {
                          const next = { ...prev };
                          delete next[drill.id];
                          return next;
                        });
                        setDrillStepReveal((prev) => ({ ...prev, [drill.id]: 0 }));
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300 whitespace-nowrap"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset Drill
                    </button>
                  )}
                </div>

                {revealedSteps > 0 && (
                  <div className="mt-3 divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                    {drill.stepByStepSolution.slice(0, revealedSteps).map((step) => (
                      <div key={step.label} className="p-3.5 text-xs">
                        <p className="font-semibold text-sky-700 dark:text-sky-300">{step.label}</p>
                        <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                          {step.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* RUBRIC-GUIDED ESSAY PRACTICE */}
      {subMode === 'essays' && (
        <div className="space-y-5">
          {ESSAY_PROMPTS.map((essay) => {
            const totalPts = essay.rubricChecklist.reduce((acc, c) => acc + c.points, 0);
            const earnedPts = essay.rubricChecklist.reduce(
              (acc, c) => (essayChecks[c.id] ? acc + c.points : acc),
              0
            );
            const showModel = Boolean(essayModelVisible[essay.id]);

            return (
              <div
                key={essay.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Short Essay Practice · {essay.moduleCode}
                  </p>
                  <span className="font-mono-num text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Self-Grade: {earnedPts} / {totalPts} pts
                  </span>
                </div>

                <h2 className="mt-1.5 font-display text-lg font-semibold leading-snug text-slate-900 dark:text-slate-100">
                  {essay.prompt}
                </h2>

                <div className="mt-4 space-y-2">
                  <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    Grading Rubric Self-Checklist
                  </p>
                  {essay.rubricChecklist.map((item) => {
                    const checked = Boolean(essayChecks[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          setEssayChecks((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                        }
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                          checked
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-100'
                            : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              checked ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
                            }`}
                          />
                          <span>{item.criterion}</span>
                        </div>
                        <span className="font-mono-num font-semibold shrink-0">+{item.points}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setEssayModelVisible((prev) => ({
                        ...prev,
                        [essay.id]: !prev[essay.id]
                      }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    {showModel ? 'Hide Model Answer' : 'Reveal Full-Credit Model Answer'}
                  </button>

                  {showModel && (
                    <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-sm leading-relaxed text-slate-800 dark:border-sky-900/60 dark:bg-sky-950/35 dark:text-slate-200">
                      {essay.modelAnswer}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
