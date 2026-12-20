import { useState } from 'react';
import { ArrowUpRight, Check, Download } from 'lucide-react';
import { LAB_SHEETS } from '../data/sheets';
import { ALL_PROBLEMS } from '../data/problems';
import { downloadTextFile } from '../utils/runners';

interface SheetIndexViewProps {
  completedIds: Set<string>;
  onOpenProblem: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

export function SheetIndexView({
  completedIds,
  onOpenProblem,
  onToggleComplete,
}: SheetIndexViewProps) {
  const [selectedSheet, setSelectedSheet] = useState<number | 'all'>('all');

  const sheetsToShow =
    selectedSheet === 'all'
      ? LAB_SHEETS
      : LAB_SHEETS.filter((s) => s.sheetNumber === selectedSheet);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
            All 27 Individual Solutions
          </h1>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Every question across all 6 CSE 2631 lab sheets is saved as its own standalone Java file with zero Java Collections and zero cross-file dependencies.
          </p>
        </div>
        <div className="text-sm text-slate-600 tabular-nums whitespace-nowrap shrink-0">
          {completedIds.size} / {ALL_PROBLEMS.length} marked complete
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setSelectedSheet('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedSheet === 'all'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          All 6 Sheets
        </button>
        {LAB_SHEETS.map((sheet) => (
          <button
            key={sheet.sheetNumber}
            type="button"
            onClick={() => setSelectedSheet(sheet.sheetNumber)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedSheet === sheet.sheetNumber
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sheet {sheet.sheetNumber}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {sheetsToShow.map((sheet) => {
          const problems = ALL_PROBLEMS.filter((p) => p.sheetNumber === sheet.sheetNumber);
          return (
            <section key={sheet.sheetNumber} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Sheet {sheet.sheetNumber}. {sheet.title}
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {sheet.courseOutcome} · {sheet.problemCount} standalone programs
                    {sheet.specialNote ? ` · ${sheet.specialNote}` : ''}
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                      <th className="py-3 pl-5 pr-3 w-12">Done</th>
                      <th className="py-3 px-3 w-14">Q#</th>
                      <th className="py-3 px-3">Problem</th>
                      <th className="py-3 px-3 hidden md:table-cell">Standalone File</th>
                      <th className="py-3 px-3 hidden lg:table-cell">Time</th>
                      <th className="py-3 pl-3 pr-5 text-right w-40">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {problems.map((problem) => {
                      const isDone = completedIds.has(problem.id);
                      return (
                        <tr key={problem.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3 pl-5 pr-3">
                            <button
                              type="button"
                              onClick={() => onToggleComplete(problem.id)}
                              aria-label={isDone ? `Mark ${problem.title} incomplete` : `Mark ${problem.title} complete`}
                              className={`w-6 h-6 rounded-md border flex items-center justify-center transition-colors cursor-pointer ${
                                isDone
                                  ? 'bg-sky-700 border-sky-700 text-white'
                                  : 'bg-white border-slate-300 text-transparent hover:border-slate-400'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </td>
                          <td className="py-3 px-3 font-mono text-xs text-slate-500 tabular-nums">
                            Q{problem.questionNumber}
                          </td>
                          <td className="py-3 px-3">
                            <button
                              type="button"
                              onClick={() => onOpenProblem(problem.id)}
                              className="text-left font-medium text-slate-900 hover:text-sky-700 transition-colors cursor-pointer"
                            >
                              {problem.title}
                            </button>
                          </td>
                          <td className="py-3 px-3 font-mono text-xs text-slate-600 hidden md:table-cell">
                            {problem.fileName}
                          </td>
                          <td className="py-3 px-3 font-mono text-xs text-slate-600 hidden lg:table-cell max-w-[180px] truncate">
                            {problem.timeComplexity}
                          </td>
                          <td className="py-3 pl-3 pr-5 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => downloadTextFile(problem.fileName, problem.javaCode)}
                                title={`Download ${problem.fileName}`}
                                className="inline-flex items-center justify-center w-8 h-8 text-slate-600 hover:text-slate-900 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                              >
                                <Download className="w-4 h-4" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onOpenProblem(problem.id)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-sky-700 hover:text-sky-800 hover:bg-sky-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                <span>Open</span>
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
