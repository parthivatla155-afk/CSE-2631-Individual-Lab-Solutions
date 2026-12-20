import { useEffect, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { Problem } from '../data/types';
import { runProblem, RunResult } from '../utils/runners';

interface LiveRunnerPanelProps {
  problem: Problem;
}

function getDefaults(problem: Problem): Record<string, string> {
  const initial: Record<string, string> = {};
  for (const field of problem.runnerFields) {
    initial[field.key] = field.defaultValue;
  }
  return initial;
}

export function LiveRunnerPanel({ problem }: LiveRunnerPanelProps) {
  const [values, setValues] = useState<Record<string, string>>(() => getDefaults(problem));
  const [result, setResult] = useState<RunResult>(() => runProblem(problem.id, getDefaults(problem)));

  useEffect(() => {
    const defaults = getDefaults(problem);
    setValues(defaults);
    setResult(runProblem(problem.id, defaults));
  }, [problem]);

  const handleRun = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(runProblem(problem.id, values));
  };

  const handlePreset = (presetValues: Record<string, string>) => {
    setValues(presetValues);
    setResult(runProblem(problem.id, presetValues));
  };

  const handleReset = () => {
    const defaults = getDefaults(problem);
    setValues(defaults);
    setResult(runProblem(problem.id, defaults));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="text-base font-semibold text-slate-900">Test With Custom Input</h3>
          {problem.runnerPresets && problem.runnerPresets.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {problem.runnerPresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handlePreset(preset.values)}
                  className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={handleRun} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {problem.runnerFields.map((field) => {
              const isWide = field.type === 'textarea' || problem.runnerFields.length === 1;
              return (
                <div key={field.key} className={isWide ? 'md:col-span-2' : ''}>
                  <label
                    htmlFor={`runner-${problem.id}-${field.key}`}
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {field.label}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      id={`runner-${problem.id}-${field.key}`}
                      rows={4}
                      value={values[field.key] ?? ''}
                      onChange={(e) => setValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
                      placeholder={field.placeholder}
                      className="w-full px-3.5 py-2.5 font-mono text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-colors"
                    />
                  ) : (
                    <input
                      id={`runner-${problem.id}-${field.key}`}
                      type={field.type === 'number' ? 'number' : 'text'}
                      value={values[field.key] ?? ''}
                      onChange={(e) => setValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
                      placeholder={field.placeholder}
                      className="w-full px-3.5 py-2.5 font-mono text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-colors"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>Run Solution</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </form>
      </div>

      {result.error ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800"
        >
          <span className="font-semibold">Input Error: </span>
          {result.error}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs font-medium text-slate-300">
              Console Output
            </div>
            <pre className="p-4 font-mono text-[13px] leading-6 text-emerald-300 overflow-x-auto code-scroll whitespace-pre-wrap">
              {result.output}
            </pre>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-medium text-slate-700">
              Step-by-Step Trace ({result.steps.length} step{result.steps.length === 1 ? '' : 's'})
            </div>
            <ol className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
              {result.steps.map((step, idx) => (
                <li key={idx} className="flex gap-3 px-4 py-2.5 text-[13px] leading-5">
                  <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0 pt-0.5 w-6 text-right">
                    {idx + 1}.
                  </span>
                  <span className="font-mono text-slate-800 break-words">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
