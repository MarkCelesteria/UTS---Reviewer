/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, ClipboardCheck, Search, Sun, Moon, BookMarked } from 'lucide-react';
import { AppView, ExamSubMode, ModuleId, SearchHit } from './types/course';
import { LessonSelection, LessonsView } from './components/LessonsView';
import { ExamStudioView } from './components/ExamStudioView';
import { SearchModal } from './components/SearchModal';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = localStorage.getItem('selfcraft-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  const [activeView, setActiveView] = useState<AppView>('lessons');
  const [lessonSelection, setLessonSelection] = useState<LessonSelection>('2-4');
  const [examFilter, setExamFilter] = useState<string>('all');
  const [examSubMode, setExamSubMode] = useState<ExamSubMode>('mcq');

  const [reviewedIds, setReviewedIds] = useState<ModuleId[]>(() => {
    try {
      const raw = localStorage.getItem('selfcraft-reviewed');
      return raw ? (JSON.parse(raw) as ModuleId[]) : [];
    } catch {
      return [];
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [highlightDomId, setHighlightDomId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('selfcraft-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('selfcraft-reviewed', JSON.stringify(reviewedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [reviewedIds]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const triggerJumpHighlight = (domId?: string) => {
    if (!domId) return;
    setHighlightDomId(domId);
    window.setTimeout(() => {
      const el = document.getElementById(domId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 90);
    window.setTimeout(() => {
      setHighlightDomId((curr) => (curr === domId ? null : curr));
    }, 2400);
  };

  const handleToggleReviewed = (id: ModuleId) => {
    setReviewedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectSearchHit = (hit: SearchHit) => {
    setActiveView(hit.targetView);
    if (hit.targetView === 'lessons' && hit.moduleId) {
      setLessonSelection(hit.moduleId);
    } else if (hit.targetView === 'exam') {
      setExamFilter(hit.moduleId ?? 'all');
      if (hit.domId?.startsWith('prof-')) {
        setExamSubMode('professor');
      } else if (hit.domId?.startsWith('drill-')) {
        setExamSubMode('drills');
      } else {
        setExamSubMode('mcq');
      }
    }
    triggerJumpHighlight(hit.domId);
  };

  const handleJumpToLesson = (moduleId: ModuleId) => {
    setLessonSelection(moduleId);
    setActiveView('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToExam = (moduleId: ModuleId) => {
    setExamFilter(moduleId);
    setExamSubMode('mcq');
    setActiveView('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isLessonsTab = activeView === 'lessons';
  const isProfTab = activeView === 'exam' && examSubMode === 'professor';
  const isExamTab = activeView === 'exam' && examSubMode !== 'professor';

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors dark:bg-[#0B1120] dark:text-slate-100">
      {/* Compact Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8">
          {/* Left: Brand */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-white">
              <BookMarked className="h-4 w-4" />
            </span>
            <div className="hidden leading-none sm:block">
              <span className="font-display text-sm font-bold tracking-tight text-slate-900 sm:text-base dark:text-slate-100">
                SelfCraft
              </span>
              <span className="hidden text-[11px] font-medium text-slate-500 md:block dark:text-slate-400">
                Understanding the Self
              </span>
            </div>
          </div>

          {/* Center: Lessons & Comparisons + Professor Review + Exam Studio */}
          <nav
            aria-label="Primary sections"
            className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={() => setActiveView('lessons')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 sm:px-3 ${
                isLessonsTab
                  ? 'bg-white text-sky-700 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <BookOpen className="hidden h-3.5 w-3.5 shrink-0 sm:block" />
              <span className="lg:hidden">Lessons</span>
              <span className="hidden lg:inline">Lessons &amp; Comparisons</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveView('exam');
                setExamSubMode('professor');
                setExamFilter('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 sm:px-3 ${
                isProfTab
                  ? 'bg-white text-sky-700 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <ClipboardCheck className="hidden h-3.5 w-3.5 shrink-0 sm:block" />
              <span className="sm:hidden">Prof (20)</span>
              <span className="hidden sm:inline lg:hidden">Prof Review (20)</span>
              <span className="hidden lg:inline">Professor Review (20)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveView('exam');
                if (examSubMode === 'professor') {
                  setExamSubMode('mcq');
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 sm:px-3 ${
                isExamTab
                  ? 'bg-white text-sky-700 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <GraduationCap className="hidden h-3.5 w-3.5 shrink-0 sm:block" />
              <span className="sm:hidden">Exams</span>
              <span className="hidden sm:inline">Exam Studio</span>
            </button>
          </nav>

          {/* Right: Global Search + Theme Toggle */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-8 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-white sm:px-2.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600 whitespace-nowrap shrink-0"
              aria-label="Search the book (Command+K)"
            >
              <Search className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              <span className="hidden md:inline">Search book...</span>
              <kbd className="hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono-num text-[10px] font-semibold text-slate-500 lg:inline dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 shrink-0"
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Active Workspace View */}
      <main className="pb-12">
        {activeView === 'lessons' && (
          <LessonsView
            activeSelection={lessonSelection}
            onSelect={setLessonSelection}
            reviewedIds={reviewedIds}
            onToggleReviewed={handleToggleReviewed}
            highlightDomId={highlightDomId}
            onJumpToExam={handleJumpToExam}
          />
        )}

        {activeView === 'exam' && (
          <ExamStudioView
            initialModuleFilter={examFilter}
            subMode={examSubMode}
            onSubModeChange={setExamSubMode}
            highlightDomId={highlightDomId}
            onJumpToLesson={handleJumpToLesson}
          />
        )}
      </main>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectHit={handleSelectSearchHit}
      />
    </div>
  );
}
