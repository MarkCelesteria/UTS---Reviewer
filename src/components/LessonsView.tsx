import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  PanelLeftClose,
  PanelLeftOpen,
  BookOpen,
  BookText,
  Layers,
  Columns2,
  GraduationCap,
  Quote,
  AlertTriangle,
  Info,
  ArrowRight,
  Zap
} from 'lucide-react';
import { LESSONS, LESSON_BY_ID } from '../data/lessons';
import { COMPARISONS } from '../data/comparisons';
import { TOTAL_GLOSSARY } from '../data/glossary';
import { QUICK_REVIEW_MODULES } from '../data/quickReview';
import { ComparisonMatrix, ModuleId } from '../types/course';
import { CustomDropdown, DropdownOption } from './ui/CustomDropdown';
import { ModuleVisualHub } from './visuals/ModuleVisualHub';
import { WalkthroughCard } from './WalkthroughCard';
import { TotalGlossarySection } from './GlossaryView';
import { QuickReviewSection } from './QuickReviewView';
import {
  AllComparisonsSection,
  ComparisonExampleModal,
  ComparisonTableCard,
  ModalPointer
} from './ComparisonsView';

export type LessonSelection =
  | ModuleId
  | 'all-comparisons'
  | 'total-glossary'
  | 'quick-review';

interface LessonsViewProps {
  activeSelection: LessonSelection;
  onSelect: (sel: LessonSelection) => void;
  reviewedIds: ModuleId[];
  onToggleReviewed: (id: ModuleId) => void;
  highlightDomId?: string | null;
  onJumpToExam: (moduleId: ModuleId) => void;
  onJumpToLessonTarget?: (moduleId: ModuleId, domId?: string) => void;
}

export function LessonsView({
  activeSelection,
  onSelect,
  reviewedIds,
  onToggleReviewed,
  highlightDomId,
  onJumpToExam,
  onJumpToLessonTarget
}: LessonsViewProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [readerTab, setReaderTab] = useState<'textbook' | 'slides'>('textbook');
  const [modalPtr, setModalPtr] = useState<ModalPointer | null>(null);

  React.useEffect(() => {
    if (
      highlightDomId &&
      (highlightDomId.startsWith('sec-') ||
        highlightDomId.startsWith('def-') ||
        highlightDomId.startsWith('comp-') ||
        highlightDomId.startsWith('wt-'))
    ) {
      setReaderTab('textbook');
    }
  }, [highlightDomId]);

  const isAllComparisons = activeSelection === 'all-comparisons';
  const isTotalGlossary = activeSelection === 'total-glossary';
  const isQuickReview = activeSelection === 'quick-review';
  const lesson =
    !isAllComparisons && !isTotalGlossary && !isQuickReview
      ? LESSON_BY_ID[activeSelection] ?? LESSONS[0]
      : LESSONS[0];
  const isReviewed = reviewedIds.includes(lesson.id);

  const mobileLessonOptions: DropdownOption[] = [
    ...LESSONS.map((l) => ({
      value: l.id,
      label: `${l.code}: ${l.title}`,
      sublabel: `${l.partTitle}${reviewedIds.includes(l.id) ? ' · Reviewed' : ''}`
    })),
    {
      value: 'quick-review',
      label: `Quick Review (${QUICK_REVIEW_MODULES.length} Modules Express)`,
      sublabel: 'Direct facts & lists across the entire course'
    },
    {
      value: 'all-comparisons',
      label: `All Key Distinctions (${COMPARISONS.length} Pairs)`,
      sublabel: 'Master X vs. Y Reference Across All Modules'
    },
    {
      value: 'total-glossary',
      label: `Total Glossary (${TOTAL_GLOSSARY.length} Terms)`,
      sublabel: 'Complete A–Z Vocabulary Across All Modules'
    }
  ];

  const relatedComparisons = COMPARISONS.filter((c) =>
    lesson.relatedComparisonIds.includes(c.id)
  );

  const currentIdx = LESSONS.findIndex((l) => l.id === lesson.id);
  const nextLesson = currentIdx >= 0 && currentIdx < LESSONS.length - 1 ? LESSONS[currentIdx + 1] : null;

  const handleOpenCellExample = (matrix: ComparisonMatrix, rowIdx: number, colIdx: number) => {
    const colCount = matrix.columns.length;
    setModalPtr({
      matrix,
      flatIndex: rowIdx * colCount + colIdx
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-6 lg:px-8">
      {/* Mobile Custom Dropdown Selector */}
      <div className="mb-5 flex flex-col gap-3 lg:hidden">
        <CustomDropdown
          label={`Syllabus (${reviewedIds.length}/${LESSONS.length} Modules Reviewed)`}
          value={activeSelection}
          options={mobileLessonOptions}
          onChange={(val) => onSelect(val as LessonSelection)}
        />
      </div>

      <div className="flex items-start gap-6">
        {/* Desktop Collapsible Syllabus Sidebar */}
        {sidebarOpen ? (
          <aside className="sticky top-20 hidden w-72 shrink-0 rounded-2xl border border-slate-200 bg-white p-4 lg:block dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  Course Syllabus
                </p>
                <p className="font-mono-num text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {reviewedIds.length} / {LESSONS.length} Modules Reviewed
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                title="Collapse syllabus sidebar"
              >
                <PanelLeftClose className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-1">
              {LESSONS.map((item) => {
                const active =
                  !isAllComparisons && !isTotalGlossary && !isQuickReview && item.id === lesson.id;
                const done = reviewedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelect(item.id)}
                    className={`flex w-full items-start gap-2.5 rounded-xl px-3 py-2.5 text-left transition ${
                      active
                        ? 'bg-sky-50 text-sky-900 dark:bg-sky-950/60 dark:text-sky-100'
                        : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0">
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {item.code}
                      </p>
                      <p className="text-xs font-semibold leading-snug">{item.title}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 space-y-1 border-t border-slate-200 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => onSelect('quick-review')}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition ${
                  isQuickReview
                    ? 'bg-sky-50 text-sky-900 dark:bg-sky-950/60 dark:text-sky-100'
                    : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60'
                }`}
              >
                <Zap className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold leading-snug">Quick Review</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    All {QUICK_REVIEW_MODULES.length} modules · direct notes
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelect('all-comparisons')}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition ${
                  isAllComparisons
                    ? 'bg-sky-50 text-sky-900 dark:bg-sky-950/60 dark:text-sky-100'
                    : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60'
                }`}
              >
                <Columns2 className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold leading-snug">Key Distinctions</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {COMPARISONS.length} X vs. Y matrices
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelect('total-glossary')}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition ${
                  isTotalGlossary
                    ? 'bg-sky-50 text-sky-900 dark:bg-sky-950/60 dark:text-sky-100'
                    : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60'
                }`}
              >
                <BookText className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold leading-snug">Total Glossary</p>
                  <p className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400">
                    {TOTAL_GLOSSARY.length} A–Z course terms
                  </p>
                </div>
              </button>
            </div>
          </aside>
        ) : (
          <div className="sticky top-20 hidden lg:block">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 whitespace-nowrap"
            >
              <PanelLeftOpen className="h-4 w-4" />
              Syllabus
            </button>
          </div>
        )}

        {/* Main Column: Quick Review, Total Glossary, Master Key Distinctions, OR Active Lesson */}
        <article className="min-w-0 flex-1 space-y-6">
          {isQuickReview ? (
            <QuickReviewSection
              highlightDomId={highlightDomId}
              onJumpToLesson={(modId) => {
                onSelect(modId);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onJumpToExam={onJumpToExam}
            />
          ) : isTotalGlossary ? (
            <TotalGlossarySection
              highlightDomId={highlightDomId}
              onJumpToLesson={(modId, domId) => {
                if (onJumpToLessonTarget) {
                  onJumpToLessonTarget(modId, domId);
                } else {
                  onSelect(modId);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            />
          ) : isAllComparisons ? (
            <AllComparisonsSection
              highlightDomId={highlightDomId}
              onOpenCellExample={handleOpenCellExample}
              onJumpToLesson={(modId) => {
                onSelect(modId);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : (
            <>
              {/* Chapter Hero Header */}
              <header
                id={`lesson-top-${lesson.id}`}
                className={`rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900 ${
                  highlightDomId === `lesson-top-${lesson.id}` ? 'search-jump-highlight' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {lesson.partTitle} · {lesson.code} · {lesson.readingTime}
                  </p>
                  <button
                    type="button"
                    onClick={() => onToggleReviewed(lesson.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                      isReviewed
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {isReviewed ? 'Reviewed' : 'Mark Reviewed'}
                  </button>
                </div>

                <h1 className="mt-2 font-display text-2xl font-semibold text-slate-900 sm:text-3xl dark:text-slate-100">
                  {lesson.title}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {lesson.subtitle}
                </p>
                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:text-slate-200">
                  {lesson.overview}
                </p>

                {/* Reader Mode Toggle + Quick Actions */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <div className="grid w-full grid-cols-2 rounded-lg border border-slate-200 bg-slate-50 p-1 sm:inline-flex sm:w-auto dark:border-slate-700 dark:bg-slate-800">
                    <button
                      type="button"
                      onClick={() => setReaderTab('textbook')}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-center text-[11px] font-semibold transition sm:px-3 sm:text-xs sm:whitespace-nowrap ${
                        readerTab === 'textbook'
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5 shrink-0" />
                      <span>Full Textbook Depth</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setReaderTab('slides')}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-center text-[11px] font-semibold transition sm:px-3 sm:text-xs sm:whitespace-nowrap ${
                        readerTab === 'slides'
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5 shrink-0" />
                      <span>Slide Deck Breakdown</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onSelect('quick-review');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                    >
                      <Zap className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                      Quick Review
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSelect('total-glossary');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                    >
                      <BookText className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                      Total Glossary ({TOTAL_GLOSSARY.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelect('all-comparisons')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                    >
                      <Columns2 className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                      Key Distinctions ({COMPARISONS.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpToExam(lesson.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 transition hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-200 whitespace-nowrap"
                    >
                      <GraduationCap className="h-3.5 w-3.5" />
                      Practice {lesson.code} Quiz
                    </button>
                  </div>
                </div>
              </header>

              {readerTab === 'slides' ? (
                <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Source Lecture Deck · {lesson.pdfLabel}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                    Structured Slide-by-Slide Map
                  </h2>
                  <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                    {lesson.slideBreakdown.map((sb) => (
                      <div key={sb.slideRange} className="p-4">
                        <p className="font-mono-num text-xs font-semibold text-sky-700 dark:text-sky-300">
                          {sb.slideRange}
                        </p>
                        <h3 className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {sb.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {sb.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              ) : (
                <>
                  {/* Multi-paragraph Textbook Sections */}
                  <div className="space-y-5">
                    {lesson.sections.map((sec) => {
                      const isHighlighted = highlightDomId === `sec-${sec.id}`;
                      return (
                        <section
                          key={sec.id}
                          id={`sec-${sec.id}`}
                          className={`rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900 ${
                            isHighlighted ? 'search-jump-highlight' : ''
                          }`}
                        >
                          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                            {sec.title}
                          </h2>
                          <div className="mt-3 space-y-3.5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                            {sec.paragraphs.map((p, i) => (
                              <p key={i}>{p}</p>
                            ))}
                          </div>

                          {sec.formalRules && sec.formalRules.length > 0 && (
                            <div className="mt-5 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950/60">
                              {sec.formalRules.map((rule) => (
                                <div key={rule.label} className="p-3.5 sm:flex sm:gap-4">
                                  <span className="block shrink-0 text-xs font-semibold text-sky-700 sm:w-44 dark:text-sky-300">
                                    {rule.label}
                                  </span>
                                  <p className="mt-1 text-sm text-slate-800 sm:mt-0 dark:text-slate-200">
                                    {rule.detail}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {sec.callout && (
                            <div
                              className={`mt-5 flex items-start gap-3 rounded-xl border p-4 ${
                                sec.callout.variant === 'warning'
                                  ? 'border-amber-200 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-950/35'
                                  : 'border-sky-200 bg-sky-50/70 dark:border-sky-900/60 dark:bg-sky-950/35'
                              }`}
                            >
                              <span className="mt-0.5 shrink-0">
                                {sec.callout.variant === 'quote' ? (
                                  <Quote className="h-4 w-4 text-sky-700 dark:text-sky-300" />
                                ) : sec.callout.variant === 'warning' ? (
                                  <AlertTriangle className="h-4 w-4 text-amber-700 dark:text-amber-300" />
                                ) : (
                                  <Info className="h-4 w-4 text-sky-700 dark:text-sky-300" />
                                )}
                              </span>
                              <div>
                                <p className="text-xs font-semibold tracking-wide text-slate-800 uppercase dark:text-slate-100">
                                  {sec.callout.title}
                                </p>
                                <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                                  {sec.callout.body}
                                </p>
                              </div>
                            </div>
                          )}
                        </section>
                      );
                    })}
                  </div>

                  {/* Interactive SVG Diagrams & Simulations */}
                  <ModuleVisualHub moduleId={lesson.id} />

                  {/* Key Definitions & Constructs */}
                  <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
                    <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                      Core Vocabulary &amp; Theoretical Definitions
                    </h2>
                    <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                      {lesson.definitions.map((def) => {
                        const isHighlighted = highlightDomId === `def-${def.id}`;
                        return (
                          <div
                            key={def.id}
                            id={`def-${def.id}`}
                            className={`p-4 ${isHighlighted ? 'search-jump-highlight' : ''}`}
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                                {def.term}
                              </h3>
                              {def.source && (
                                <span className="text-xs text-slate-500 dark:text-slate-400">
                                  {def.source}
                                </span>
                              )}
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                              {def.definition}
                            </p>
                            <p className="mt-2 text-xs font-medium text-sky-800 dark:text-sky-300">
                              Exam Focus: {def.examNote}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  {/* Merged Inline Side-by-Side Comparisons for This Module */}
                  {relatedComparisons.length > 0 && (
                    <section className="space-y-4">
                      <div className="flex flex-wrap items-end justify-between gap-2">
                        <div>
                          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                            Key Distinctions for {lesson.code}
                          </h2>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            Literal exam distinctions with everyday analogy examples inside every cell.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            onSelect('all-comparisons');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline dark:text-sky-300 whitespace-nowrap"
                        >
                          View All {COMPARISONS.length} Course Distinctions
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {relatedComparisons.map((comp) => (
                        <ComparisonTableCard
                          key={comp.id}
                          matrix={comp}
                          highlighted={highlightDomId === `comp-${comp.id}`}
                          onOpenCellExample={handleOpenCellExample}
                        />
                      ))}
                    </section>
                  )}

                  {/* Step-by-Step Worked Walkthroughs */}
                  <section className="space-y-4">
                    <div>
                      <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                        Step-by-Step Worked Walkthroughs
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Read each problem setup first, attempt your own diagnosis, then reveal steps one by one.
                      </p>
                    </div>
                    {lesson.walkthroughs.map((wt) => (
                      <WalkthroughCard
                        key={wt.id}
                        walkthrough={wt}
                        highlighted={highlightDomId === `wt-${wt.id}`}
                      />
                    ))}
                  </section>
                </>
              )}

              {/* Bottom Module Progression Bar */}
              <footer className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => onToggleReviewed(lesson.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition whitespace-nowrap ${
                    isReviewed
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isReviewed ? 'Module Marked Reviewed' : 'Mark Module Reviewed'}
                </button>

                {nextLesson && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelect(nextLesson.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-700 whitespace-nowrap"
                  >
                    Next: {nextLesson.code}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </footer>
            </>
          )}
        </article>
      </div>

      <ComparisonExampleModal
        modalPtr={modalPtr}
        onClose={() => setModalPtr(null)}
        onChangeIndex={(newIdx) =>
          setModalPtr((p) => (p ? { ...p, flatIndex: newIdx } : null))
        }
      />
    </div>
  );
}
