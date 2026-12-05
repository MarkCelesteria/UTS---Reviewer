/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, Search, Sun, Moon, BookMarked, Sparkles, X } from 'lucide-react';
import { AppView, ExamSubMode, ModuleId, SearchHit } from './types/course';
import { LessonSelection, LessonsView } from './components/LessonsView';
import { ExamStudioView } from './components/ExamStudioView';
import { SearchModal } from './components/SearchModal';

interface SelectionState {
  text: string;
  top: number;
  left: number;
}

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
  const [searchPrefill, setSearchPrefill] = useState('');
  const [highlightDomId, setHighlightDomId] = useState<string | null>(null);
  const [selectionState, setSelectionState] = useState<SelectionState | null>(null);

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
        setSearchPrefill('');
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Track highlighted text on the page for one-tap direct search
  useEffect(() => {
    const readSelection = () => {
      if (searchOpen) return;
      const activeEl = document.activeElement;
      if (
        activeEl &&
        (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA')
      ) {
        return;
      }

      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
        setSelectionState(null);
        return;
      }

      const cleaned = sel.toString().replace(/\s+/g, ' ').trim();
      if (cleaned.length < 2 || cleaned.length > 90) {
        setSelectionState(null);
        return;
      }

      try {
        const range = sel.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) {
          setSelectionState(null);
          return;
        }
        const centerX = rect.left + rect.width / 2;
        const clampedLeft = Math.min(Math.max(centerX, 110), window.innerWidth - 110);
        const preferredTop = rect.top > 56 ? rect.top - 42 : rect.bottom + 8;
        const clampedTop = Math.min(Math.max(preferredTop, 64), window.innerHeight - 130);
        setSelectionState({
          text: cleaned,
          top: clampedTop,
          left: clampedLeft
        });
      } catch {
        setSelectionState(null);
      }
    };

    const scheduleRead = () => window.setTimeout(readSelection, 15);
    document.addEventListener('mouseup', scheduleRead);
    document.addEventListener('touchend', scheduleRead);
    document.addEventListener('keyup', scheduleRead);
    window.addEventListener('scroll', scheduleRead, { passive: true });

    return () => {
      document.removeEventListener('mouseup', scheduleRead);
      document.removeEventListener('touchend', scheduleRead);
      document.removeEventListener('keyup', scheduleRead);
      window.removeEventListener('scroll', scheduleRead);
    };
  }, [searchOpen]);

  const openSearchWithText = (prefill = '') => {
    setSearchPrefill(prefill);
    setSelectionState(null);
    setSearchOpen(true);
  };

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
    if (hit.targetView === 'lessons') {
      if (hit.domId?.startsWith('gloss-')) {
        setLessonSelection('total-glossary');
      } else if (hit.domId?.startsWith('qr-')) {
        setLessonSelection('quick-review');
      } else if (hit.moduleId) {
        setLessonSelection(hit.moduleId);
      }
    } else if (hit.targetView === 'exam') {
      setExamFilter(hit.moduleId ?? 'all');
      if (hit.domId?.startsWith('drill-')) {
        setExamSubMode('drills');
      } else if (hit.domId?.startsWith('prof-')) {
        setExamSubMode('prof-review');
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

  return (
    <div className="min-h-screen overflow-x-clip bg-slate-50 text-slate-900 transition-colors dark:bg-[#0B1120] dark:text-slate-100">
      {/* Compact Sticky Top Header: Brand + Lessons / Exam Studio + Theme Toggle */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-1.5 px-2.5 sm:gap-3 sm:px-6 lg:px-8">
          {/* Left: Brand */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-sky-600 text-white shrink-0">
              <BookMarked className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
            <div className="leading-none">
              <span className="font-display text-xs font-bold tracking-tight text-slate-900 sm:text-base dark:text-slate-100">
                SelfCraft
              </span>
              <span className="hidden text-[11px] font-medium text-slate-500 md:block dark:text-slate-400">
                Understanding the Self
              </span>
            </div>
          </div>

          {/* Center: Only Lessons or Exam Studio */}
          <nav
            aria-label="Primary sections"
            className="flex min-w-0 items-center gap-0.5 rounded-xl border border-slate-200 bg-slate-50 p-0.5 sm:gap-1 sm:p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={() => setActiveView('lessons')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 sm:gap-1.5 sm:px-4 ${
                activeView === 'lessons'
                  ? 'bg-white text-sky-700 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <BookOpen className="hidden h-3.5 w-3.5 shrink-0 min-[380px]:block" />
              <span>Lessons</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveView('exam');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 sm:gap-1.5 sm:px-4 ${
                activeView === 'exam'
                  ? 'bg-white text-sky-700 shadow-xs dark:bg-slate-800 dark:text-sky-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <GraduationCap className="hidden h-3.5 w-3.5 shrink-0 min-[380px]:block" />
              <span>Exam Studio</span>
            </button>
          </nav>

          {/* Right: Theme Toggle */}
          <div className="flex items-center shrink-0">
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

      {/* Floating Direct Search Action Near Highlighted Text */}
      {selectionState && !searchOpen && (
        <div
          style={{
            top: `${selectionState.top}px`,
            left: `${selectionState.left}px`,
            transform: 'translateX(-50%)'
          }}
          className="fixed z-40 flex max-w-[calc(100vw-1rem)] items-center gap-1 rounded-xl border border-sky-300 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xl dark:border-sky-500 dark:bg-sky-600"
        >
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => openSearchWithText(selectionState.text)}
            className="inline-flex min-w-0 items-center gap-1.5"
          >
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              Search “
              {selectionState.text.length > 26
                ? `${selectionState.text.slice(0, 26)}…`
                : selectionState.text}
              ”
            </span>
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setSelectionState(null)}
            aria-label="Dismiss selection search"
            className="shrink-0 rounded p-0.5 text-slate-300 hover:text-white"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Active Workspace View */}
      <main className="pb-28">
        {activeView === 'lessons' && (
          <LessonsView
            activeSelection={lessonSelection}
            onSelect={setLessonSelection}
            reviewedIds={reviewedIds}
            onToggleReviewed={handleToggleReviewed}
            highlightDomId={highlightDomId}
            onJumpToExam={handleJumpToExam}
            onJumpToLessonTarget={(modId, domId) => {
              setLessonSelection(modId);
              setActiveView('lessons');
              if (domId) {
                triggerJumpHighlight(domId);
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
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

      {/* Bottom Floating Search Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-30 flex justify-center px-3 sm:bottom-4 sm:px-6">
        <div className="pointer-events-auto flex w-full max-w-2xl items-center gap-2 rounded-2xl border border-slate-200 bg-white/95 p-1.5 shadow-xl backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95">
          <button
            type="button"
            onClick={() => openSearchWithText('')}
            className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2 text-left text-xs text-slate-600 transition hover:bg-slate-100 sm:text-sm dark:bg-slate-950/60 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Search className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
            <span className="truncate">
              Search a word, "phrase", or highlight text on the page...
            </span>
          </button>

          {selectionState ? (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => openSearchWithText(selectionState.text)}
              className="inline-flex max-w-[46vw] items-center gap-1.5 rounded-xl bg-sky-600 px-2.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-700 shrink-0 sm:max-w-none sm:px-3"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                Search “
                {selectionState.text.length > 16
                  ? `${selectionState.text.slice(0, 16)}…`
                  : selectionState.text}
                ”
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => openSearchWithText('')}
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 font-mono-num text-[11px] font-semibold text-slate-500 transition hover:bg-slate-50 sm:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 whitespace-nowrap shrink-0"
            >
              ⌘K
            </button>
          )}
        </div>
      </div>

      <SearchModal
        open={searchOpen}
        initialQuery={searchPrefill}
        onClose={() => setSearchOpen(false)}
        onSelectHit={handleSelectSearchHit}
      />
    </div>
  );
}
