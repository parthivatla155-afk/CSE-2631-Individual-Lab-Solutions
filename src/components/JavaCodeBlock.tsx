import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { downloadTextFile } from '../utils/runners';

interface JavaCodeBlockProps {
  code: string;
  fileName: string;
}

const JAVA_KEYWORDS = new Set([
  'public', 'private', 'protected', 'static', 'final', 'class', 'interface',
  'extends', 'implements', 'void', 'return', 'new', 'this', 'super', 'if',
  'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue',
  'default', 'try', 'catch', 'finally', 'throw', 'throws', 'import', 'package',
  'boolean', 'int', 'long', 'double', 'float', 'char', 'byte', 'short',
  'true', 'false', 'null',
]);

const JAVA_TYPES = new Set([
  'String', 'System', 'Integer', 'IllegalArgumentException', 'IllegalStateException',
  'Node', 'DNode', 'AdjNode', 'Object',
]);

interface Token {
  type: 'keyword' | 'type' | 'string' | 'comment' | 'number' | 'plain';
  text: string;
}

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    // Single-line comment
    if (line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', text: line.slice(i) });
      break;
    }

    // String literal
    if (line[i] === '"') {
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\' && j + 1 < line.length) {
          j += 2;
          continue;
        }
        if (line[j] === '"') {
          j++;
          break;
        }
        j++;
      }
      tokens.push({ type: 'string', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Number literal
    if (/\d/.test(line[i]) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /\d/.test(line[j])) j++;
      tokens.push({ type: 'number', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier / keyword
    if (/[A-Za-z_]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (JAVA_KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', text: word });
      } else if (JAVA_TYPES.has(word) || /^Lab\d_Q\d_/.test(word)) {
        tokens.push({ type: 'type', text: word });
      } else {
        tokens.push({ type: 'plain', text: word });
      }
      i = j;
      continue;
    }

    // Plain char
    tokens.push({ type: 'plain', text: line[i] });
    i++;
  }

  return tokens;
}

function tokenClass(type: Token['type']): string {
  switch (type) {
    case 'keyword':
      return 'text-sky-300 font-medium';
    case 'type':
      return 'text-amber-200';
    case 'string':
      return 'text-emerald-300';
    case 'comment':
      return 'text-slate-400 italic';
    case 'number':
      return 'text-rose-300';
    default:
      return 'text-slate-100';
  }
}

export function JavaCodeBlock({ code, fileName }: JavaCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const lines = code.split('\n');

  return (
    <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs text-slate-200 truncate">{fileName}</span>
          <span className="text-xs text-slate-400 whitespace-nowrap shrink-0 hidden sm:inline">
            Standalone Java · {lines.length} lines
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => downloadTextFile(fileName, code)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download .java</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-sky-600 hover:bg-sky-500 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto code-scroll p-4 text-[13px] leading-6 font-mono">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx}>
                <td className="select-none pr-4 text-right align-top text-slate-600 w-10 tabular-nums">
                  {idx + 1}
                </td>
                <td className="whitespace-pre text-slate-100">
                  {tokenizeLine(line).map((tok, tIdx) => (
                    <span key={tIdx} className={tokenClass(tok.type)}>
                      {tok.text}
                    </span>
                  ))}
                  {line === '' ? '\u00A0' : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
