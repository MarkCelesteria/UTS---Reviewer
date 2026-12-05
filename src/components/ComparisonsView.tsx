import React, { useMemo, useState } from 'react';
import { Sparkles, AlertTriangle, X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { COMPARISONS } from '../data/comparisons';
import { ComparisonMatrix, ModuleId } from '../types/course';
import { CustomDropdown, DropdownOption } from './ui/CustomDropdown';

export interface ModalPointer {
  matrix: ComparisonMatrix;
  flatIndex: number;
}

interface ComparisonTableCardProps {
  matrix: ComparisonMatrix;
  highlighted?: boolean;
  onOpenCellExample: (matrix: ComparisonMatrix, rowIdx: number, colIdx: number) => void;
  onJumpToLesson?: (moduleId: ModuleId) => void;
}

export function ComparisonTableCard({
  matrix,
  highlighted = false,
  onOpenCellExample,
  onJumpToLesson
}: ComparisonTableCardProps) {
  return (
    <section
      id={`comp-${matrix.id}`}
      className={`rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900 ${
        highlighted ? 'search-jump-highlight' : ''
      }`}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Side-by-Side Comparison · {matrix.moduleCode} · {matrix.title}
          </p>
          <h3 className="mt-0.5 font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            {matrix.pairLabel}
          </h3>
        </div>
        {onJumpToLesson && (
          <button
            type="button"
            onClick={() => onJumpToLesson(matrix.moduleId)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
          >
            Open {matrix.moduleCode}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Literal Core Difference + Exam Watch-Out */}
      <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-sky-200/80 bg-sky-50/70 p-3.5 dark:border-sky-900/60 dark:bg-sky-950/35">
          <p className="text-xs font-semibold tracking-wide text-sky-800 uppercase dark:text-sky-300">
            Literal Core Difference
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {matrix.literalDifference}
          </p>
        </div>
        <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/35">
          <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-amber-800 uppercase dark:text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>Exam Watch-Out</span>
          </div>
          <p className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {matrix.examWatchOut}
          </p>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[540px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60">
              <th className="w-36 px-4 py-3 text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Dimension
              </th>
              {matrix.columns.map((col) => (
                <th
                  key={col}
                  className="px-4 py-3 text-xs font-semibold tracking-wide text-slate-800 uppercase dark:text-slate-200"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {matrix.rows.map((row, rowIdx) => (
              <tr key={row.id} className="align-top">
                <td className="bg-slate-50/60 px-4 py-3.5 text-xs font-semibold text-slate-700 dark:bg-slate-950/30 dark:text-slate-300">
                  {row.criterion}
                </td>
                {row.cells.map((cell, colIdx) => (
                  <td key={cell.id} className="px-4 py-3.5 text-slate-800 dark:text-slate-200">
                    <p className="leading-relaxed">{cell.text}</p>
                    <button
                      type="button"
                      onClick={() => onOpenCellExample(matrix, rowIdx, colIdx)}
                      className="mt-2.5 inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-sky-700 transition hover:border-sky-300 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300 dark:hover:border-sky-600 dark:hover:bg-sky-950/50 whitespace-nowrap"
                    >
                      <Sparkles className="h-3 w-3" />
                      Example
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

interface ComparisonExampleModalProps {
  modalPtr: ModalPointer | null;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

export function ComparisonExampleModal({
  modalPtr,
  onClose,
  onChangeIndex
}: ComparisonExampleModalProps) {
  const modalCells = useMemo(() => {
    if (!modalPtr) return [];
    const { matrix } = modalPtr;
    const list: {
      criterion: string;
      columnTitle: string;
      cellText: string;
      example: { title: string; scenario: string; whyItFits: string };
    }[] = [];

    matrix.rows.forEach((row) => {
      row.cells.forEach((cell, cIdx) => {
        list.push({
          criterion: row.criterion,
          columnTitle: matrix.columns[cIdx] ?? '',
          cellText: cell.text,
          example: cell.example
        });
      });
    });
    return list;
  }, [modalPtr]);

  if (!modalPtr) return null;
  const currentCell = modalCells[modalPtr.flatIndex];
  if (!currentCell) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Relatable everyday example"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-t-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:rounded-2xl sm:p-6 dark:border-slate-700 dark:bg-slate-900"
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {modalPtr.matrix.moduleCode} · {currentCell.columnTitle} · {currentCell.criterion}
            </p>
            <h3 className="mt-0.5 font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              {currentCell.example.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            aria-label="Close example modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3 text-sm">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              Rule Inside This Cell
            </p>
            <p className="mt-1 text-slate-800 dark:text-slate-200">{currentCell.cellText}</p>
          </div>

          <div className="rounded-lg border border-sky-200/80 bg-sky-50/70 p-3.5 dark:border-sky-900/60 dark:bg-sky-950/35">
            <p className="text-[11px] font-semibold tracking-wide text-sky-800 uppercase dark:text-sky-300">
              Everyday Analogy
            </p>
            <p className="mt-1 leading-relaxed text-slate-900 dark:text-slate-100">
              {currentCell.example.scenario}
            </p>
            <p className="mt-2 text-xs font-medium text-emerald-800 dark:text-emerald-300">
              Why it clicks: {currentCell.example.whyItFits}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
          <button
            type="button"
            disabled={modalPtr.flatIndex === 0}
            onClick={() => onChangeIndex(Math.max(0, modalPtr.flatIndex - 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
          >
            <ChevronLeft className="h-4 w-4" />
            Prev Cell
          </button>
          <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
            Cell {modalPtr.flatIndex + 1} / {modalCells.length}
          </span>
          <button
            type="button"
            disabled={modalPtr.flatIndex >= modalCells.length - 1}
            onClick={() => onChangeIndex(Math.min(modalCells.length - 1, modalPtr.flatIndex + 1))}
            className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700 disabled:opacity-40 whitespace-nowrap"
          >
            Next Cell
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface AllComparisonsSectionProps {
  highlightDomId?: string | null;
  onOpenCellExample: (matrix: ComparisonMatrix, rowIdx: number, colIdx: number) => void;
  onJumpToLesson: (moduleId: ModuleId) => void;
}

export function AllComparisonsSection({
  highlightDomId,
  onOpenCellExample,
  onJumpToLesson
}: AllComparisonsSectionProps) {
  const [filterModule, setFilterModule] = useState<string>('all');

  const filterOptions: DropdownOption[] = [
    { value: 'all', label: `All Course Modules (${COMPARISONS.length} Pairs)` },
    { value: '2-4', label: 'Module 2.4 · Political Self' },
    { value: '2-5', label: 'Module 2.5 · Digital Self' },
    { value: '3-1', label: 'Module 3.1 · Learning & Memory' },
    { value: '3-2', label: 'Module 3.2 · Setting Goals' },
    { value: '3-3-1', label: 'Module 3.3.1 · Emotions' },
    { value: '3-3-2', label: 'Module 3.3.2 · EI & Regulation' },
    { value: '3-3-3', label: 'Module 3.3.3 · Stress Management' }
  ];

  const visibleMatrices = useMemo(() => {
    if (filterModule === 'all') return COMPARISONS;
    return COMPARISONS.filter((c) => c.moduleId === filterModule);
  }, [filterModule]);

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Master Reference · All {COMPARISONS.length} Exam Pairs
            </p>
            <h1 className="mt-1 font-display text-2xl font-semibold text-slate-900 sm:text-3xl dark:text-slate-100">
              All Side-by-Side Comparisons
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              Review every "X vs. Y" distinction across the entire course in one feed, or tap "Open Module" to jump into the full chapter prose.
            </p>
          </div>
          <CustomDropdown
            label="Filter by Module"
            value={filterModule}
            options={filterOptions}
            onChange={setFilterModule}
            className="w-full sm:w-72"
          />
        </div>
      </header>

      <div className="space-y-6">
        {visibleMatrices.map((matrix) => (
          <ComparisonTableCard
            key={matrix.id}
            matrix={matrix}
            highlighted={highlightDomId === `comp-${matrix.id}`}
            onOpenCellExample={onOpenCellExample}
            onJumpToLesson={onJumpToLesson}
          />
        ))}
      </div>
    </div>
  );
}
