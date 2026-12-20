import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { LAB_SHEETS } from './data/sheets';
import { ALL_PROBLEMS } from './data/problems';
import { JavaCodeBlock } from './components/JavaCodeBlock';
import { LiveRunnerPanel } from './components/LiveRunnerPanel';
import { SheetIndexView } from './components/SheetIndexView';
import { OriginalScansView } from './components/OriginalScansView';

type ViewMode = 'solutions' | 'index' | 'scans';
type SolutionTab = 'java' | 'algorithm' | 'runner' | 'complexity';

const STORAGE_KEY = 'cse2631-completed-problems';

function loadCompleted(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('solutions');
  const [activeId, setActiveId] = useState<string>(ALL_PROBLEMS[0].id);
  const [activeTab, setActiveTab] = useState<SolutionTab>('java');
  const [searchQuery, setSearchQuery] = useState('');
  const [sheetFilter, setSheetFilter] = useState<number | 'all'>('all');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [headerCopied, setHeaderCopied] = useState(false);
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => loadCompleted());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(completedIds)));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [completedIds]);

  const activeIndex = useMemo(
    () => Math.max(0, ALL_PROBLEMS.findIndex((p) => p.id === activeId)),
    [activeId]
  );
  const activeProblem = ALL_PROBLEMS[activeIndex];
  const activeSheet = useMemo(
    () => LAB_SHEETS.find((s) => s.sheetNumber === activeProblem.sheetNumber) ?? LAB_SHEETS[0],
    [activeProblem]
  );

  const filteredProblems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_PROBLEMS.filter((p) => {
      if (sheetFilter !== 'all' && p.sheetNumber !== sheetFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.statement.toLowerCase().includes(q) ||
        p.fileName.toLowerCase().includes(q) ||
        `sheet ${p.sheetNumber} q${p.questionNumber}`.includes(q) ||
        `s${p.sheetNumber} q${p.questionNumber}`.includes(q)
      );
    });
  }, [searchQuery, sheetFilter]);

  const groupedSheets = useMemo(() => {
    return LAB_SHEETS.map((sheet) => ({
      sheet,
      problems: filteredProblems.filter((p) => p.sheetNumber === sheet.sheetNumber),
    })).filter((g) => g.problems.length > 0);
  }, [filteredProblems]);

  const handleToggleComplete = (id: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelectProblem = (id: string) => {
    setActiveId(id);
    setViewMode('solutions');
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToSheet = (sheetNumber: number) => {
    const first = ALL_PROBLEMS.find((p) => p.sheetNumber === sheetNumber);
    if (first) {
      setSheetFilter('all');
      setSearchQuery('');
      setActiveId(first.id);
      setActiveTab('java');
      setViewMode('solutions');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleHeaderCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeProblem.javaCode);
      setHeaderCopied(true);
      setTimeout(() => setHeaderCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = activeProblem.javaCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setHeaderCopied(true);
      setTimeout(() => setHeaderCopied(false), 1800);
    }
  };

  const prevProblem = activeIndex > 0 ? ALL_PROBLEMS[activeIndex - 1] : null;
  const nextProblem = activeIndex < ALL_PROBLEMS.length - 1 ? ALL_PROBLEMS[activeIndex + 1] : null;
  const isCompleted = completedIds.has(activeProblem.id);

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-slate-200 space-y-3">
        <div className="relative">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 27 questions..."
            aria-label="Search questions"
            className="w-full pl-9 pr-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-colors"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => setSheetFilter('all')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              sheetFilter === 'all'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            All
          </button>
          {LAB_SHEETS.map((sheet) => (
            <button
              key={sheet.sheetNumber}
              type="button"
              onClick={() => setSheetFilter(sheet.sheetNumber)}
              className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                sheetFilter === sheet.sheetNumber
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              S{sheet.sheetNumber}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
          <span>{filteredProblems.length} shown</span>
          <span>
            {completedIds.size} / {ALL_PROBLEMS.length} done
          </span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-5" aria-label="Lab sheet questions">
        {groupedSheets.length === 0 ? (
          <div className="px-3 py-8 text-center text-sm text-slate-500">
            No matching questions found.
          </div>
        ) : (
          groupedSheets.map(({ sheet, problems }) => (
            <div key={sheet.sheetNumber}>
              <div className="px-2 pb-1.5 text-xs font-semibold text-slate-500">
                Sheet {sheet.sheetNumber} · {sheet.shortTitle}
              </div>
              <ul className="space-y-0.5">
                {problems.map((problem) => {
                  const isActive = problem.id === activeProblem.id && viewMode === 'solutions';
                  const done = completedIds.has(problem.id);
                  return (
                    <li key={problem.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectProblem(problem.id)}
                        className={`w-full text-left flex items-start gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-sky-50 text-sky-900 font-medium'
                            : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs tabular-nums pt-0.5 shrink-0 w-6 ${
                            isActive ? 'text-sky-700' : 'text-slate-400'
                          }`}
                        >
                          Q{problem.questionNumber}
                        </span>
                        <span className="flex-1 leading-snug">{problem.title}</span>
                        {done && (
                          <Check
                            className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-1"
                            aria-label="Completed"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
        )}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: exactly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <div className="flex items-center gap-3 shrink-0">
          {viewMode === 'solutions' && (
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open question list"
              className="lg:hidden -ml-1.5 w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setViewMode('solutions')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            CSE 2631 Solutions
          </button>
        </div>

        <nav className="flex items-center gap-5 sm:gap-7 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => setViewMode('solutions')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              viewMode === 'solutions'
                ? 'border-sky-700 text-slate-900'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Solutions
          </button>
          <button
            type="button"
            onClick={() => setViewMode('index')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              viewMode === 'index'
                ? 'border-sky-700 text-slate-900'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Sheet Index
          </button>
          <button
            type="button"
            onClick={() => setViewMode('scans')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer hidden sm:inline-block ${
              viewMode === 'scans'
                ? 'border-sky-700 text-slate-900'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Original Scans
          </button>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={handleHeaderCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {headerCopied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Java</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer for Solutions Sidebar */}
      {drawerOpen && viewMode === 'solutions' && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Browse all 27 lab questions"
        >
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-80 max-w-[85vw] bg-white h-full shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
              <span className="text-sm font-semibold text-slate-900">All 27 Questions</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close question list"
                className="w-8 h-8 rounded-md flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">{sidebarContent}</div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      {viewMode === 'index' && (
        <main className="flex-1">
          <SheetIndexView
            completedIds={completedIds}
            onOpenProblem={handleSelectProblem}
            onToggleComplete={handleToggleComplete}
          />
        </main>
      )}

      {viewMode === 'scans' && (
        <main className="flex-1">
          <OriginalScansView onJumpToSheet={handleJumpToSheet} />
        </main>
      )}

      {viewMode === 'solutions' && (
        <div className="flex-1 flex min-h-0">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-80 shrink-0 bg-white border-r border-slate-200 h-[calc(100vh-4rem)] sticky top-16">
            {sidebarContent}
          </aside>

          {/* Individual Solution Stage */}
          <main className="flex-1 min-w-0">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
              {/* Quiet unboxed metadata line */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-500 tabular-nums">
                  <span>Sheet {activeProblem.sheetNumber}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>Question {activeProblem.questionNumber}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{activeProblem.courseOutcome}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{activeProblem.marks} Marks</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>No Java Collections</span>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleComplete(activeProblem.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isCompleted
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
                </button>
              </div>

              {/* Title & Problem Statement */}
              <div className="space-y-3">
                <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight leading-tight">
                  {activeProblem.title}
                </h1>
                <p className="text-[15px] leading-relaxed text-slate-700 max-w-3xl">
                  {activeProblem.statement}
                </p>
              </div>

              {/* Sheet Sample Cases */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 text-xs font-medium text-slate-600">
                  <span>Sample Input &amp; Output</span>
                  <button
                    type="button"
                    onClick={() => setViewMode('scans')}
                    className="text-sky-700 hover:text-sky-800 transition-colors cursor-pointer sm:hidden"
                  >
                    View Original Scans
                  </button>
                </div>
                <div className="divide-y divide-slate-100">
                  {activeProblem.samples.map((sample, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px]"
                    >
                      <div>
                        <div className="text-xs text-slate-500 mb-1">{sample.label} — Input</div>
                        <pre className="font-mono text-slate-800 whitespace-pre-wrap break-words leading-5">
                          {sample.input}
                        </pre>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 mb-1">Expected Output</div>
                        <pre className="font-mono text-slate-900 font-medium whitespace-pre-wrap break-words leading-5">
                          {sample.output}
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Segmented Tab Controls */}
              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
                {(
                  [
                    { id: 'java', label: 'Java Solution' },
                    { id: 'algorithm', label: 'Algorithm' },
                    { id: 'runner', label: 'Try Live' },
                    { id: 'complexity', label: 'Complexity & Notes' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                      activeTab === tab.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Active Tab Content */}
              {activeTab === 'java' && (
                <div className="space-y-5">
                  <JavaCodeBlock code={activeProblem.javaCode} fileName={activeProblem.fileName} />

                  <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                    <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-medium text-slate-700 flex items-center justify-between gap-2">
                      <span>Expected Console Output</span>
                      <span className="font-mono text-slate-500">
                        javac {activeProblem.fileName} &amp;&amp; java {activeProblem.className}
                      </span>
                    </div>
                    <pre className="p-4 font-mono text-[13px] leading-6 text-slate-900 overflow-x-auto whitespace-pre-wrap">
                      {activeProblem.expectedConsoleOutput}
                    </pre>
                  </div>
                </div>
              )}

              {activeTab === 'algorithm' && (
                <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
                  <h2 className="text-base font-semibold text-slate-900">Step-by-Step Algorithm</h2>
                  <ol className="space-y-3">
                    {activeProblem.algorithm.map((step, idx) => (
                      <li key={idx} className="flex gap-3.5 text-[15px] leading-6 text-slate-700">
                        <span className="font-mono text-xs font-semibold text-sky-700 bg-sky-50 rounded-md w-7 h-7 flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="whitespace-pre-wrap">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {activeTab === 'runner' && <LiveRunnerPanel problem={activeProblem} />}

              {activeTab === 'complexity' && (
                <div className="space-y-5">
                  <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
                    <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div className="text-xs font-medium text-slate-500">Time Complexity</div>
                      <div className="sm:col-span-2 font-mono text-sm text-slate-900">
                        {activeProblem.timeComplexity}
                      </div>
                    </div>
                    <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div className="text-xs font-medium text-slate-500">Space Complexity</div>
                      <div className="sm:col-span-2 font-mono text-sm text-slate-900">
                        {activeProblem.spaceComplexity}
                      </div>
                    </div>
                    <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div className="text-xs font-medium text-slate-500">Approach</div>
                      <div className="sm:col-span-2 text-sm text-slate-800">
                        {activeProblem.approach}
                      </div>
                    </div>
                    <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div className="text-xs font-medium text-slate-500">Data Structure</div>
                      <div className="sm:col-span-2 text-sm text-slate-800">
                        {activeProblem.dataStructure}
                      </div>
                    </div>
                    <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div className="text-xs font-medium text-slate-500">Lab Objective</div>
                      <div className="sm:col-span-2 text-sm text-slate-800">
                        {activeSheet.objective}
                      </div>
                    </div>
                    <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div className="text-xs font-medium text-slate-500">Java Collections</div>
                      <div className="sm:col-span-2 text-sm text-slate-800">
                        Not used — pure standalone arrays, primitive logic, and custom node classes only.
                      </div>
                    </div>
                  </div>

                  {activeProblem.notes && (
                    <div className="bg-sky-50/70 border border-sky-200 rounded-xl p-5 text-sm leading-relaxed text-slate-800">
                      <span className="font-semibold text-slate-900">Lab Note: </span>
                      {activeProblem.notes}
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Prev / Next Navigation */}
              <div className="pt-6 mt-8 border-t border-slate-200 flex items-center justify-between gap-4">
                {prevProblem ? (
                  <button
                    type="button"
                    onClick={() => handleSelectProblem(prevProblem.id)}
                    className="group flex items-center gap-2 text-left text-sm text-slate-600 hover:text-slate-900 transition-colors max-w-[48%] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-slate-700" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-xs text-slate-400 tabular-nums">
                        Sheet {prevProblem.sheetNumber} · Q{prevProblem.questionNumber}
                      </span>
                      <span className="block font-medium truncate">{prevProblem.title}</span>
                    </span>
                  </button>
                ) : (
                  <div />
                )}

                {nextProblem ? (
                  <button
                    type="button"
                    onClick={() => handleSelectProblem(nextProblem.id)}
                    className="group flex items-center gap-2 text-right text-sm text-slate-600 hover:text-slate-900 transition-colors max-w-[48%] cursor-pointer"
                  >
                    <span className="min-w-0">
                      <span className="block text-xs text-slate-400 tabular-nums">
                        Sheet {nextProblem.sheetNumber} · Q{nextProblem.questionNumber}
                      </span>
                      <span className="block font-medium truncate">{nextProblem.title}</span>
                    </span>
                    <ChevronRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-slate-700" aria-hidden="true" />
                  </button>
                ) : (
                  <div />
                )}
              </div>
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
