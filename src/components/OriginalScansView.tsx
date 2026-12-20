import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { LAB_SHEETS } from '../data/sheets';
import { LabSheet } from '../data/types';

interface OriginalScansViewProps {
  onJumpToSheet: (sheetNumber: number) => void;
}

export function OriginalScansView({ onJumpToSheet }: OriginalScansViewProps) {
  const [activeScan, setActiveScan] = useState<LabSheet | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
          Original Lab Sheets
        </h1>
        <p className="mt-2 text-sm text-slate-600 max-w-2xl">
          Cross-check every standalone solution directly against the 6 original CSE 2631 lab sheet photos you provided.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {LAB_SHEETS.map((sheet) => (
          <article
            key={sheet.sheetNumber}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
          >
            <button
              type="button"
              onClick={() => setActiveScan(sheet)}
              className="group relative block aspect-[4/3] w-full overflow-hidden bg-slate-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <img
                src={sheet.imagePath}
                alt={sheet.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white">
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  <span>View full size</span>
                </span>
              </div>
            </button>

            <div className="p-4 flex flex-col flex-1 justify-between gap-4">
              <div>
                <div className="text-xs text-slate-500 tabular-nums">
                  Sheet {sheet.sheetNumber} · {sheet.courseOutcome} · {sheet.problemCount} questions
                </div>
                <h2 className="mt-1 text-base font-semibold text-slate-900">
                  {sheet.title}
                </h2>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveScan(sheet)}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Inspect Photo
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToSheet(sheet.sheetNumber)}
                  className="text-xs font-medium text-sky-700 hover:text-sky-800 transition-colors cursor-pointer"
                >
                  Open Solutions
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {activeScan && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-4"
          onClick={() => setActiveScan(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeScan.imageCaption}
        >
          <div
            className="bg-white rounded-xl max-w-5xl w-full max-h-[92vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-slate-900 truncate">
                  {activeScan.imageCaption}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveScan(null)}
                aria-label="Close photo preview"
                className="w-8 h-8 rounded-md flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 bg-slate-900 overflow-auto flex-1 flex items-center justify-center">
              <img
                src={activeScan.imagePath}
                alt={activeScan.imageAlt}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[78vh] object-contain rounded"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
