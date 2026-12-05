import React, { useState } from 'react';
import { ChevronRight, Eye, RotateCcw, CheckCircle2 } from 'lucide-react';
import { WorkedWalkthrough } from '../types/course';

interface WalkthroughCardProps {
  walkthrough: WorkedWalkthrough;
  highlighted?: boolean;
}

export function WalkthroughCard({ walkthrough, highlighted = false }: WalkthroughCardProps) {
  const [revealedCount, setRevealedCount] = useState(0);
  const totalSteps = walkthrough.steps.length;
  const allRevealed = revealedCount >= totalSteps;

  return (
    <div
      id={`wt-${walkthrough.id}`}
      className={`rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900 ${
        highlighted ? 'search-jump-highlight' : ''
      }`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Worked Walkthrough · {walkthrough.problemType}
          </p>
          <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            {walkthrough.title}
          </h4>
        </div>
        <span className="font-mono-num text-xs font-semibold text-slate-500 dark:text-slate-400">
          {revealedCount} / {totalSteps} steps revealed
        </span>
      </div>

      {/* Problem setup visible immediately without spoiling */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
          Problem Setup
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
          {walkthrough.setup}
        </p>
        <p className="mt-3 text-sm font-semibold text-sky-800 dark:text-sky-300">
          Task: {walkthrough.question}
        </p>
      </div>

      {/* Progressive Controls */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {!allRevealed && (
          <button
            type="button"
            onClick={() => setRevealedCount((c) => Math.min(totalSteps, c + 1))}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-700 whitespace-nowrap shrink-0"
          >
            <ChevronRight className="h-3.5 w-3.5" />
            Reveal Step {revealedCount + 1}
          </button>
        )}
        {!allRevealed && (
          <button
            type="button"
            onClick={() => setRevealedCount(totalSteps)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
          >
            <Eye className="h-3.5 w-3.5" />
            Reveal All Steps
          </button>
        )}
        {revealedCount > 0 && (
          <button
            type="button"
            onClick={() => setRevealedCount(0)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Walkthrough
          </button>
        )}
      </div>

      {/* Revealed Steps */}
      {revealedCount > 0 && (
        <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {walkthrough.steps.slice(0, revealedCount).map((st) => (
            <div key={st.stepNumber} className="p-4">
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                Step {st.stepNumber} · {st.title}
              </p>
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <span className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    What Happens
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    {st.whatHappens}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                    Why It Works
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {st.whyItWorks}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Final Takeaway revealed only after final step */}
      {allRevealed && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/40">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <div className="text-sm leading-relaxed text-emerald-950 dark:text-emerald-100">
            <strong className="font-semibold">Final Exam Takeaway:</strong> {walkthrough.finalTakeaway}
          </div>
        </div>
      )}
    </div>
  );
}
