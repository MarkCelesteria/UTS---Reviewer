import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Shuffle,
  BookOpen,
  FileText,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Eye,
  EyeOff
} from 'lucide-react';
import { MCQ_BANK, SCENARIO_DRILLS, ESSAY_PROMPTS } from '../data/exams';
import {
  PROF_IDENTIFICATION_ITEMS,
  PROF_REVIEW_QUESTIONS,
  PROF_SLIDE_FOCUS
} from '../data/professorTest';
import { ExamSubMode, McqQuestion, ModuleId } from '../types/course';
import { CustomDropdown, DropdownOption } from './ui/CustomDropdown';

interface ExamStudioViewProps {
  initialModuleFilter?: string;
  subMode: ExamSubMode;
  onSubModeChange: (mode: ExamSubMode) => void;
  highlightDomId?: string | null;
  onJumpToLesson: (moduleId: ModuleId) => void;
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

  React.useEffect(() => {
    setModuleFilter(initialModuleFilter);
  }, [initialModuleFilter]);

  // Drill states
  const [drillChoices, setDrillChoices] = useState<Record<string, string>>({});
  const [drillStepReveal, setDrillStepReveal] = useState<Record<string, number>>({});

  // Essay states
  const [essayChecks, setEssayChecks] = useState<Record<string, boolean>>({});
  const [essayModelVisible, setEssayModelVisible] = useState<Record<string, boolean>>({});

  // Prof Review states
  const [profSection, setProfSection] = useState<'identification' | 'mcq'>('identification');
  const [profAnswers, setProfAnswers] = useState<Record<string, string>>({});
  const [profShuffleSeed, setProfShuffleSeed] = useState(0);
  const [focusNotesOpen, setFocusNotesOpen] = useState(true);
  const [idInputs, setIdInputs] = useState<Record<string, string>>({});
  const [idChecked, setIdChecked] = useState<Record<string, boolean>>({});
  const [idRevealed, setIdRevealed] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    if (!highlightDomId) return;
    if (highlightDomId.startsWith('prof-id-')) {
      setProfSection('identification');
    } else if (highlightDomId.startsWith('prof-prof-')) {
      setProfSection('mcq');
    }
  }, [highlightDomId]);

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

  const filteredProfQuestions = useMemo(() => {
    const base: McqQuestion[] =
      moduleFilter === 'all'
        ? PROF_REVIEW_QUESTIONS
        : PROF_REVIEW_QUESTIONS.filter((q) => q.moduleId === moduleFilter);

    if (profShuffleSeed === 0) return base;
    const copy = [...base];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 5 + profShuffleSeed * 7) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [moduleFilter, profShuffleSeed]);

  const filteredProfFocus = useMemo(
    () =>
      moduleFilter === 'all'
        ? PROF_SLIDE_FOCUS
        : PROF_SLIDE_FOCUS.filter((f) => f.moduleId === moduleFilter),
    [moduleFilter]
  );

  const profAnsweredCount = filteredProfQuestions.filter((q) => profAnswers[q.id]).length;
  const profCorrectCount = filteredProfQuestions.filter((q) => {
    const chosen = profAnswers[q.id];
    return q.options.some((o) => o.id === chosen && o.isCorrect);
  }).length;

  const filteredProfIds = useMemo(
    () =>
      moduleFilter === 'all'
        ? PROF_IDENTIFICATION_ITEMS
        : PROF_IDENTIFICATION_ITEMS.filter((item) => item.moduleId === moduleFilter),
    [moduleFilter]
  );

  const normalizeAnswer = (raw: string) =>
    raw
      .trim()
      .toUpperCase()
      .replace(/[’']/g, "'")
      .replace(/\s+/g, ' ');

  const isIdCorrect = (id: string, acceptedAnswers: string[]) => {
    const val = normalizeAnswer(idInputs[id] ?? '');
    if (!val) return false;
    return acceptedAnswers.some((ans) => normalizeAnswer(ans) === val);
  };

  const idCheckedCount = filteredProfIds.filter((item) => idChecked[item.id]).length;
  const idCorrectCount = filteredProfIds.filter(
    (item) => idChecked[item.id] && isIdCorrect(item.id, item.acceptedAnswers)
  ).length;
  const allIdRevealed =
    filteredProfIds.length > 0 && filteredProfIds.every((item) => idRevealed[item.id]);

  return (
    <div className="mx-auto max-w-5xl px-3 py-5 sm:px-6 sm:py-6 lg:px-8">
      {/* Header & Mode Switcher */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Interactive Exam Studio · Rationales, Case Drills &amp; Rubrics
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-slate-900 sm:text-3xl dark:text-slate-100">
            Practice Exam &amp; Diagnostic Drills
          </h1>
        </div>

        <div className="grid w-full grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-white p-1 sm:inline-flex sm:w-auto sm:flex-wrap dark:border-slate-800 dark:bg-slate-900">
          {[
            { id: 'mcq', label: `MCQ Bank (${MCQ_BANK.length})` },
            { id: 'drills', label: `Case Drills (${SCENARIO_DRILLS.length})` },
            { id: 'essays', label: `Essay Rubrics (${ESSAY_PROMPTS.length})` },
            {
              id: 'prof-review',
              label: `Prof Review (${PROF_IDENTIFICATION_ITEMS.length + PROF_REVIEW_QUESTIONS.length})`
            }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSubModeChange(tab.id as ExamSubMode)}
              className={`rounded-lg px-2 py-2 text-center text-xs font-semibold transition whitespace-nowrap sm:px-3 sm:py-1.5 sm:shrink-0 ${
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
                  <div className="mb-2 flex min-w-0 flex-wrap items-center justify-between gap-2">
                    <span className="min-w-0 font-mono-num text-xs font-medium text-slate-500 dark:text-slate-400">
                      Q{idx + 1} · {q.moduleCode} · {q.difficulty} · {q.conceptAnchor}
                    </span>
                    <button
                      type="button"
                      onClick={() => onJumpToLesson(q.moduleId)}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-sky-700 hover:underline dark:text-sky-300 whitespace-nowrap"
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-left text-xs font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <FileText className="h-3.5 w-3.5 shrink-0" />
                    <span>{showModel ? 'Hide Model Answer' : 'Reveal Full-Credit Model Answer'}</span>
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

      {/* PROF REVIEW */}
      {subMode === 'prof-review' && (
        <div className="space-y-5">
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid w-full grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 sm:inline-flex sm:w-fit dark:border-slate-800 dark:bg-slate-950/60">
              <button
                type="button"
                onClick={() => setProfSection('identification')}
                className={`rounded-lg px-2.5 py-1.5 text-center text-xs font-semibold transition sm:px-3.5 ${
                  profSection === 'identification'
                    ? 'bg-white text-sky-700 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                Teacher Self-Assessment ({filteredProfIds.length})
              </button>
              <button
                type="button"
                onClick={() => setProfSection('mcq')}
                className={`rounded-lg px-2.5 py-1.5 text-center text-xs font-semibold transition sm:px-3.5 ${
                  profSection === 'mcq'
                    ? 'bg-white text-sky-700 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                Prof Mock MCQs ({filteredProfQuestions.length})
              </button>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <CustomDropdown
                label="Topic Filter"
                value={moduleFilter}
                options={filterOptions}
                onChange={setModuleFilter}
                className="w-full sm:w-72"
              />

              {profSection === 'identification' ? (
                <div className="flex flex-wrap items-center gap-2">
                  <div className="mr-1 font-mono-num text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Score: {idCorrectCount} / {idCheckedCount} checked ({filteredProfIds.length} total)
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const nextState = !allIdRevealed;
                      const updates: Record<string, boolean> = {};
                      filteredProfIds.forEach((item) => {
                        updates[item.id] = nextState;
                      });
                      setIdRevealed((prev) => ({ ...prev, ...updates }));
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                  >
                    {allIdRevealed ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        Hide All Answers
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        Reveal All Answers
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIdInputs({});
                      setIdChecked({});
                      setIdRevealed({});
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Form
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <div className="mr-1 font-mono-num text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Score: {profCorrectCount} / {profAnsweredCount} answered ({filteredProfQuestions.length} total)
                  </div>
                  <button
                    type="button"
                    onClick={() => setProfShuffleSeed((s) => s + 1)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                  >
                    <Shuffle className="h-3.5 w-3.5" />
                    Shuffle
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfAnswers({})}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Clear Answers
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* TEACHER 20-ITEM IDENTIFICATION SELF-ASSESSMENT */}
          {profSection === 'identification' && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 text-xs leading-relaxed text-sky-950 sm:px-5 dark:border-sky-900/60 dark:bg-sky-950/35 dark:text-sky-100">
                <span className="font-semibold">Teacher’s Self-Assessment for Final Exam (Identification · 20 Items):</span>{' '}
                Type your answer in <span className="font-mono-num font-bold">CAPITAL LETTERS</span> just like the official review sheet, then press <span className="font-semibold">Check</span> or reveal the official key.
              </div>

              {filteredProfIds.map((item) => {
                const userVal = idInputs[item.id] ?? '';
                const checked = Boolean(idChecked[item.id]);
                const revealed = Boolean(idRevealed[item.id]);
                const correct = isIdCorrect(item.id, item.acceptedAnswers);
                const isHighlighted = highlightDomId === `prof-id-${item.id}`;

                return (
                  <div
                    key={item.id}
                    id={`prof-id-${item.id}`}
                    className={`rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900 ${
                      isHighlighted ? 'search-jump-highlight' : ''
                    }`}
                  >
                    <div className="mb-2 flex min-w-0 flex-wrap items-center justify-between gap-2">
                      <span className="min-w-0 font-mono-num text-xs font-medium text-slate-500 dark:text-slate-400">
                        Teacher Q{item.number} · {item.moduleCode} · Identification
                      </span>
                      <button
                        type="button"
                        onClick={() => onJumpToLesson(item.moduleId)}
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-sky-700 hover:underline dark:text-sky-300 whitespace-nowrap"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Review Lesson
                      </button>
                    </div>

                    <p className="text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                      {item.prompt}
                    </p>

                    <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
                      <input
                        type="text"
                        value={userVal}
                        onChange={(e) => {
                          const upper = e.target.value.toUpperCase();
                          setIdInputs((prev) => ({ ...prev, [item.id]: upper }));
                          if (checked) {
                            setIdChecked((prev) => ({ ...prev, [item.id]: false }));
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && userVal.trim()) {
                            e.preventDefault();
                            setIdChecked((prev) => ({ ...prev, [item.id]: true }));
                          }
                        }}
                        placeholder="TYPE ANSWER IN CAPITAL LETTERS..."
                        className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono-num text-sm font-medium uppercase text-slate-900 placeholder:normal-case placeholder:font-sans placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
                      />
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          disabled={!userVal.trim()}
                          onClick={() =>
                            setIdChecked((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-sky-700 disabled:opacity-40 whitespace-nowrap"
                        >
                          Check Answer
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setIdRevealed((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                          }
                          className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                        >
                          {revealed ? 'Hide Key' : 'Show Key'}
                        </button>
                      </div>
                    </div>

                    {(checked || revealed) && (
                      <div
                        className={`mt-3 rounded-xl border p-3.5 text-xs leading-relaxed ${
                          checked
                            ? correct
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500/80 dark:bg-emerald-950/40 dark:text-emerald-100'
                              : 'border-amber-500 bg-amber-50 text-amber-950 dark:border-amber-500/80 dark:bg-amber-950/40 dark:text-amber-100'
                            : 'border-sky-200 bg-sky-50/70 text-slate-800 dark:border-sky-900/60 dark:bg-sky-950/35 dark:text-slate-200'
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-1.5 font-semibold">
                          {checked && correct && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          )}
                          {checked && !correct && (
                            <XCircle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                          )}
                          <span>
                            {checked
                              ? correct
                                ? 'Correct Match · Official Key: '
                                : 'Compare with Official Key: '
                              : 'Official Key: '}
                          </span>
                          <span className="font-mono-num font-bold tracking-wide">
                            {item.officialAnswer}
                          </span>
                        </div>
                        <p className="mt-1.5 opacity-95">{item.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* High-Yield Slide Traps & Emphasis Sheet */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Professor’s Exam Review Sheet · High-Yield Slide Traps
                </p>
                <h2 className="mt-0.5 font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  Key Lecture Emphasis &amp; Watch-Outs ({filteredProfFocus.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setFocusNotesOpen((o) => !o)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
              >
                {focusNotesOpen ? (
                  <>
                    <ChevronUp className="h-3.5 w-3.5" />
                    Hide Focus Notes
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-3.5 w-3.5" />
                    Show Focus Notes
                  </>
                )}
              </button>
            </div>

            {focusNotesOpen && (
              <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {filteredProfFocus.map((item) => (
                  <div key={item.moduleId} className="p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                        {item.moduleCode} · {item.topic}
                      </p>
                      <button
                        type="button"
                        onClick={() => onJumpToLesson(item.moduleId)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline dark:text-sky-300 whitespace-nowrap"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Open Module
                      </button>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                      {item.emphasis}
                    </p>
                    <p className="mt-2 flex items-start gap-1.5 text-xs font-medium leading-relaxed text-amber-800 dark:text-amber-300">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>Exam Watch-Out: {item.watchOut}</span>
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Mock Professor Exam Items */}
          {profSection === 'mcq' && (
            <div className="space-y-4">
              {filteredProfQuestions.map((q, idx) => {
                const chosenId = profAnswers[q.id];
                const isHighlighted = highlightDomId === `prof-${q.id}`;
                return (
                  <div
                    key={q.id}
                    id={`prof-${q.id}`}
                    className={`rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 ${
                      isHighlighted ? 'search-jump-highlight' : ''
                    }`}
                  >
                    <div className="mb-2 flex min-w-0 flex-wrap items-center justify-between gap-2">
                      <span className="min-w-0 font-mono-num text-xs font-medium text-slate-500 dark:text-slate-400">
                        Prof Q{idx + 1} · {q.moduleCode} · {q.difficulty} · {q.conceptAnchor}
                      </span>
                      <button
                        type="button"
                        onClick={() => onJumpToLesson(q.moduleId)}
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-sky-700 hover:underline dark:text-sky-300 whitespace-nowrap"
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
                            setProfAnswers((prev) => ({ ...prev, [q.id]: opt.id }))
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
          )}
        </div>
      )}
    </div>
  );
}
