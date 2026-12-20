export interface RunResult {
  output: string;
  steps: string[];
  error?: string;
}

function parseIntList(raw: string, fieldName = 'array'): number[] {
  const cleaned = raw.replace(/[\[\]{}()]/g, '').trim();
  if (!cleaned) {
    throw new Error(`Please enter at least one integer for ${fieldName}.`);
  }
  const tokens = cleaned.split(/[,\s]+/).filter(Boolean);
  const nums: number[] = [];
  for (const t of tokens) {
    if (!/^-?\d+$/.test(t)) {
      throw new Error(`Invalid integer "${t}" in ${fieldName}.`);
    }
    nums.push(parseInt(t, 10));
  }
  return nums;
}

function parseIntScalar(raw: string, fieldName: string): number {
  const trimmed = raw.trim();
  if (!/^-?\d+$/.test(trimmed)) {
    throw new Error(`Please enter a valid integer for ${fieldName}.`);
  }
  return parseInt(trimmed, 10);
}

function parseMatrix(raw: string): number[][] {
  const lines = raw
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) {
    throw new Error('Please enter an adjacency matrix (one row per line).');
  }
  const matrix = lines.map((line, r) => parseIntList(line, `row ${r}`));
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    if (matrix[i].length !== n) {
      throw new Error(`Matrix must be square: row ${i} has ${matrix[i].length} entries instead of ${n}.`);
    }
  }
  return matrix;
}

function formatArr(arr: number[]): string {
  return `[${arr.join(', ')}]`;
}

function formatAdjList(adj: number[][]): string {
  return adj
    .map((neighbors, u) => `${u}: ${neighbors.length ? neighbors.join(' -> ') : '(none)'}`)
    .join('\n');
}

function ord(k: number): string {
  const j = k % 10;
  const h = k % 100;
  if (j === 1 && h !== 11) return `${k}st`;
  if (j === 2 && h !== 12) return `${k}nd`;
  if (j === 3 && h !== 13) return `${k}rd`;
  return `${k}th`;
}

export function runProblem(problemId: string, values: Record<string, string>): RunResult {
  try {
    switch (problemId) {
      case 's1-q1': {
        const arr = parseIntList(values.arr || '');
        const steps: string[] = [`Input array: ${formatArr(arr)}`];
        if (arr.length <= 1) {
          return { output: 'Yes ascending', steps: [...steps, 'Length <= 1, trivially sorted.'] };
        }
        let isAsc = true;
        let isDesc = true;
        for (let i = 0; i < arr.length - 1; i++) {
          if (arr[i] > arr[i + 1]) {
            isAsc = false;
            steps.push(`arr[${i}]=${arr[i]} > arr[${i + 1}]=${arr[i + 1]} -> isAscending = false`);
          }
          if (arr[i] < arr[i + 1]) {
            isDesc = false;
            steps.push(`arr[${i}]=${arr[i]} < arr[${i + 1}]=${arr[i + 1]} -> isDescending = false`);
          }
          if (!isAsc && !isDesc) {
            steps.push('Both flags false -> stop early.');
            return { output: 'No', steps };
          }
        }
        return { output: isAsc ? 'Yes ascending' : 'Yes descending', steps };
      }

      case 's1-q2': {
        const target = parseIntScalar(values.value || '', 'VALUE');
        const x = parseIntList(values.x || '', 'X');
        const y = parseIntList(values.y || '', 'Y');
        const pairs: string[] = [];
        const steps: string[] = [`Searching all (X[i], Y[j]) with |X[i] - Y[j]| == ${target}`];
        for (let i = 0; i < x.length; i++) {
          for (let j = 0; j < y.length; j++) {
            const diff = Math.abs(x[i] - y[j]);
            if (diff === target) {
              pairs.push(`(${x[i]},${y[j]})`);
              steps.push(`Match at i=${i}, j=${j}: |${x[i]} - ${y[j]}| = ${diff}`);
            }
          }
        }
        return {
          output: pairs.length ? pairs.join(', ') : 'No pairs found',
          steps: pairs.length ? steps : [...steps, 'No matching pairs found.'],
        };
      }

      case 's1-q3': {
        const arr = parseIntList(values.arr || '');
        const k = parseIntScalar(values.k || '', 'k');
        if (k < 1 || k > arr.length) {
          throw new Error(`k must be between 1 and ${arr.length}.`);
        }
        const a = [...arr];
        const target = k - 1;
        let low = 0;
        let high = a.length - 1;
        const steps: string[] = [`Target index for ${ord(k)} smallest: ${target}`];

        while (low <= high) {
          const pivot = a[high];
          let i = low;
          for (let j = low; j < high; j++) {
            if (a[j] <= pivot) {
              [a[i], a[j]] = [a[j], a[i]];
              i++;
            }
          }
          [a[i], a[high]] = [a[high], a[i]];
          steps.push(`Partition [${low}..${high}] around pivot=${pivot} -> settled at index ${i}: ${formatArr(a)}`);
          if (i === target) {
            return { output: `Output: ${a[i]}`, steps };
          } else if (i > target) {
            high = i - 1;
          } else {
            low = i + 1;
          }
        }
        return { output: 'Not found', steps };
      }

      case 's1-q4': {
        const arr = parseIntList(values.arr || '');
        if (arr.length < 2) {
          return { output: 'No such pair exists', steps: ['Need at least 2 elements.'] };
        }
        const total = arr.reduce((s, v) => s + v, 0);
        const steps: string[] = [`Total sum = ${total}`];
        if (total % 2 !== 0) {
          steps.push('Total sum is odd -> cannot split evenly.');
          return { output: 'No such pair exists', steps };
        }
        const target = total / 2;
        const sorted = [...arr].sort((a, b) => a - b);
        steps.push(`Target pair sum = ${target}; sorted array = ${formatArr(sorted)}`);
        let l = 0;
        let r = sorted.length - 1;
        while (l < r) {
          const s = sorted[l] + sorted[r];
          steps.push(`Check (${sorted[l]}, ${sorted[r]}) -> sum = ${s}`);
          if (s === target) {
            return { output: `Output: ${sorted[l]}, ${sorted[r]}`, steps };
          }
          if (s < target) l++;
          else r--;
        }
        return { output: 'No such pair exists', steps };
      }

      case 's1-q5': {
        const arr = parseIntList(values.arr || '');
        if (arr.some((v) => v <= 0)) {
          throw new Error('Triangle edges must be positive integers.');
        }
        const sorted = [...arr].sort((a, b) => a - b);
        const steps: string[] = [`Sorted edges: ${formatArr(sorted)}`];
        let count = 0;
        for (let k = sorted.length - 1; k >= 2; k--) {
          let i = 0;
          let j = k - 1;
          while (i < j) {
            if (sorted[i] + sorted[j] > sorted[k]) {
              const added = j - i;
              count += added;
              const examples: string[] = [];
              for (let m = i; m < j && examples.length < 4; m++) {
                examples.push(`(${sorted[m]},${sorted[j]},${sorted[k]})`);
              }
              steps.push(`arr[${i}]+arr[${j}] > arr[${k}] -> +${added} triangle(s): ${examples.join(', ')}${added > 4 ? ' ...' : ''}`);
              j--;
            } else {
              i++;
            }
          }
        }
        return { output: `Output: ${count}`, steps };
      }

      case 's2-q1': {
        const arr = parseIntList(values.arr || '');
        const n = arr.length + 1;
        let xorAll = 0;
        let xorArr = 0;
        for (let i = 1; i <= n; i++) xorAll ^= i;
        for (const v of arr) xorArr ^= v;
        const missing = xorAll ^ xorArr;
        return {
          output: `Missing element: ${missing}`,
          steps: [
            `Range: 1 to ${n} (${arr.length} elements provided)`,
            `XOR(1..${n}) = ${xorAll}`,
            `XOR(array) = ${xorArr}`,
            `xorAll ^ xorArr = ${missing}`,
          ],
        };
      }

      case 's2-q2': {
        const arr = parseIntList(values.arr || '');
        if (arr.length < 2) {
          throw new Error('Please enter at least 2 integers.');
        }
        const sorted = [...arr].sort((a, b) => a - b);
        const maxA = sorted[0];
        const maxB = sorted[sorted.length - 1];
        const maxDiff = maxB - maxA;
        let minDiff = sorted[1] - sorted[0];
        let minA = sorted[0];
        let minB = sorted[1];
        const steps: string[] = [`Sorted array: ${formatArr(sorted)}`];
        for (let i = 1; i < sorted.length - 1; i++) {
          const d = sorted[i + 1] - sorted[i];
          if (d < minDiff) {
            minDiff = d;
            minA = sorted[i];
            minB = sorted[i + 1];
            steps.push(`New min diff: (${minA}, ${minB}) -> ${minDiff}`);
          }
        }
        return {
          output: `Minimum difference pair: (${minA}, ${minB}) -> diff = ${minDiff}\nMaximum difference pair: (${maxA}, ${maxB}) -> diff = ${maxDiff}`,
          steps,
        };
      }

      case 's2-q3': {
        const arr = parseIntList(values.arr || '');
        const sorted = [...arr].sort((a, b) => a - b);
        let best = sorted[0];
        let maxCount = 1;
        let curr = 1;
        const steps: string[] = [`Sorted array: ${formatArr(sorted)}`];
        for (let i = 1; i < sorted.length; i++) {
          if (sorted[i] === sorted[i - 1]) curr++;
          else curr = 1;
          if (curr > maxCount) {
            maxCount = curr;
            best = sorted[i];
            steps.push(`Updated mode: ${best} (count ${maxCount})`);
          }
        }
        return {
          output: `Most frequent element: ${best} (frequency: ${maxCount})`,
          steps,
        };
      }

      case 's2-q4': {
        const arr = parseIntList(values.arr || '');
        const sorted = [...arr].sort((a, b) => a - b);
        const distinct: number[] = [sorted[0]];
        let sum = sorted[0];
        for (let i = 1; i < sorted.length; i++) {
          if (sorted[i] !== sorted[i - 1]) {
            distinct.push(sorted[i]);
            sum += sorted[i];
          }
        }
        return {
          output: `Sum= ${sum}`,
          steps: [
            `Sorted array: ${formatArr(sorted)}`,
            `Distinct elements: ${formatArr(distinct)}`,
            `Total sum: ${distinct.join(' + ')} = ${sum}`,
          ],
        };
      }

      case 's3-q1': {
        const arr = parseIntList(values.arr || '');
        const a = [...arr];
        const steps: string[] = [`Start: ${formatArr(a)}`];
        for (let i = 0; i < a.length - 1; i++) {
          let minIdx = i;
          for (let j = i + 1; j < a.length; j++) {
            if (a[j] < a[minIdx]) minIdx = j;
          }
          if (minIdx !== i) {
            [a[i], a[minIdx]] = [a[minIdx], a[i]];
            steps.push(`Pass ${i + 1}: swapped index ${i} and ${minIdx} -> ${formatArr(a)}`);
          } else {
            steps.push(`Pass ${i + 1}: element at index ${i} already minimum -> ${formatArr(a)}`);
          }
        }
        return { output: `Sorted array: ${formatArr(a)}`, steps };
      }

      case 's3-q2': {
        const arr = parseIntList(values.arr || '');
        if (arr.some((v) => v <= 0)) {
          throw new Error('All elements must be positive integers.');
        }
        const a = [...arr];
        const lines: string[] = [];
        const steps: string[] = [`Initial: ${formatArr(a)}`];
        let iter = 1;
        while (true) {
          let minVal = Infinity;
          for (const v of a) {
            if (v > 0 && v < minVal) minVal = v;
          }
          if (minVal === Infinity) break;
          const remaining: number[] = [];
          for (let i = 0; i < a.length; i++) {
            if (a[i] > 0) {
              a[i] -= minVal;
              if (a[i] > 0) remaining.push(a[i]);
            }
          }
          const display = remaining.length === 0 ? '[0]' : formatArr(remaining);
          const line = `After Iteration ${iter} : ${remaining.length} corresponds to ${display} after subtraction`;
          lines.push(line);
          steps.push(`Subtracted smallest positive (${minVal}) -> ${remaining.length} non-zero left`);
          iter++;
        }
        return { output: lines.join('\n'), steps };
      }

      case 's3-q3': {
        const a = parseIntList(values.a || '', 'A');
        const b = parseIntList(values.b || '', 'B');
        const steps: string[] = [`Initial A=${formatArr(a)}, B=${formatArr(b)}`];
        if (a.length > 0 && b.length > 0) {
          for (let i = 0; i < a.length; i++) {
            if (a[i] > b[0]) {
              const oldA = a[i];
              const oldB0 = b[0];
              a[i] = oldB0;
              b[0] = oldA;
              const first = b[0];
              let k = 1;
              while (k < b.length && b[k] < first) {
                b[k - 1] = b[k];
                k++;
              }
              b[k - 1] = first;
              steps.push(`i=${i}: swapped ${oldA} <-> ${oldB0}, re-inserted in B -> A=${formatArr(a)}, B=${formatArr(b)}`);
            }
          }
        }
        const c = [...a, ...b];
        return {
          output: `A = ${formatArr(a)}\nB = ${formatArr(b)}\nC = ${formatArr(c)}`,
          steps,
        };
      }

      case 's3-q4': {
        const arr = parseIntList(values.arr || '');
        const a = [...arr];
        let start = -1;
        for (let i = 0; i < a.length - 1; i++) {
          if (a[i] > a[i + 1]) {
            start = i;
            break;
          }
        }
        if (start === -1) {
          return { output: 'Output: True (Array is already sorted)', steps: ['No inversions found.'] };
        }
        let end = -1;
        for (let i = a.length - 1; i > 0; i--) {
          if (a[i - 1] > a[i]) {
            end = i;
            break;
          }
        }
        const slice = a.slice(start, end + 1);
        const rev = [...slice].reverse();
        for (let i = start; i <= end; i++) {
          a[i] = rev[i - start];
        }
        let sorted = true;
        for (let i = 0; i < a.length - 1; i++) {
          if (a[i] > a[i + 1]) {
            sorted = false;
            break;
          }
        }
        return {
          output: `Sub-array to reverse: ${formatArr(slice)}\nOutput: ${sorted ? 'True' : 'False'}`,
          steps: [
            `Outermost inversion indices: start=${start}, end=${end}`,
            `Slice reversed: ${formatArr(slice)} -> ${formatArr(rev)}`,
            `Result array: ${formatArr(a)} -> ${sorted ? 'sorted' : 'not sorted'}`,
          ],
        };
      }

      case 's4-q1': {
        const vals = parseIntList(values.arr || '');
        const list: number[] = [];
        const steps: string[] = [];
        for (const v of vals) {
          let idx = 0;
          while (idx < list.length && list[idx] <= v) idx++;
          list.splice(idx, 0, v);
          steps.push(`Insert ${v} at position ${idx}: ${list.join(' -> ')} -> null`);
        }
        return {
          output: `Sorted Singly Linked List: ${list.join(' -> ')} -> null`,
          steps,
        };
      }

      case 's4-q2': {
        const vals = parseIntList(values.arr || '');
        const rev = [...vals].reverse();
        const steps = vals.map((v, i) => `Call printReverse(node=${v}) [depth ${i}]`);
        rev.forEach((v, i) => steps.push(`Unwind print ${v} [step ${i + 1}]`));
        return {
          output: `Original list: ${vals.join(' -> ')} -> null\nReverse order: ${rev.join(' ')}`,
          steps,
        };
      }

      case 's4-q3': {
        const vals = parseIntList(values.arr || '');
        const rev = [...vals].reverse();
        return {
          output: `Original DLL: ${vals.join(' <-> ')} <-> null\nReversed DLL: ${rev.join(' <-> ')} <-> null`,
          steps: [
            ...vals.map((v) => `Swap prev and next pointers on node ${v}`),
            `Update head pointer to ${rev[0]}`,
          ],
        };
      }

      case 's4-q4': {
        const matrix = parseMatrix(values.matrix || '');
        const n = matrix.length;
        const adj: number[][] = Array.from({ length: n }, () => []);
        const steps: string[] = [`Matrix size: ${n} x ${n}`];
        for (let u = 0; u < n; u++) {
          for (let v = 0; v < n; v++) {
            if (matrix[u][v] !== 0) {
              adj[u].push(v);
            }
          }
          steps.push(`Vertex ${u} neighbors: ${adj[u].length ? adj[u].join(', ') : '(none)'}`);
        }
        return {
          output: `Adjacency List Representation:\n${formatAdjList(adj)}`,
          steps,
        };
      }

      case 's4-q5': {
        const matrix = parseMatrix(values.matrix || '');
        const n = matrix.length;
        const adj: number[][] = Array.from({ length: n }, () => []);
        for (let u = 0; u < n; u++) {
          for (let v = 0; v < n; v++) {
            if (matrix[u][v] !== 0 && !adj[u].includes(v)) adj[u].push(v);
          }
        }
        const initialOut = formatAdjList(adj);
        const edgeLines = (values.edges || '')
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        const logs: string[] = [];
        for (const line of edgeLines) {
          const parts = parseIntList(line, `edge "${line}"`);
          if (parts.length !== 2) {
            throw new Error(`Edge line "${line}" must contain exactly 2 vertex indices.`);
          }
          const [u, v] = parts;
          if (u < 0 || u >= n || v < 0 || v >= n) {
            logs.push(`Invalid edge (${u}, ${v}): vertex out of bounds.`);
            continue;
          }
          const existed = adj[u].includes(v);
          if (!existed) adj[u].push(v);
          if (u !== v && !adj[v].includes(u)) adj[v].push(u);
          logs.push(existed ? `Edge (${u}, ${v}) already present (skipped duplicate).` : `Added undirected edge: (${u}, ${v})`);
        }
        return {
          output: `Initial Adjacency List:\n${initialOut}\n\n${logs.join('\n')}\n\nUpdated Adjacency List:\n${formatAdjList(adj)}`,
          steps: logs,
        };
      }

      case 's5-q1': {
        const ops = (values.ops || '')
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        const stack: number[] = []; // index 0 = TOP
        const logs: string[] = [];
        for (const op of ops) {
          const lower = op.toLowerCase();
          if (lower.startsWith('push')) {
            const valStr = op.slice(4).trim();
            const val = parseIntScalar(valStr, 'push value');
            stack.unshift(val);
            logs.push(`push(${val}) -> TOP-to-bottom: ${formatArr(stack)}`);
          } else if (lower === 'pop') {
            if (stack.length === 0) {
              logs.push('pop() -> Stack Underflow: stack is empty.');
            } else {
              const popped = stack.shift()!;
              logs.push(`pop() = ${popped} -> TOP-to-bottom: ${formatArr(stack)}`);
            }
          } else if (lower === 'peek') {
            if (stack.length === 0) {
              logs.push('peek() -> Stack is empty.');
            } else {
              logs.push(`peek() = ${stack[0]}`);
            }
          } else {
            throw new Error(`Unknown operation "${op}". Use "push X", "pop", or "peek".`);
          }
        }
        return {
          output: `${logs.join('\n')}\nFinal stack [TOP -> bottom]: ${formatArr(stack)}\nSize: ${stack.length}`,
          steps: logs,
        };
      }

      case 's5-q2': {
        const stack = parseIntList(values.arr || '');
        const reversed = [...stack].reverse();
        return {
          output: `Stack content = ${formatArr(stack)}\nContent of stack after reversal = ${formatArr(reversed)}`,
          steps: [
            `Initial [TOP -> bottom]: ${formatArr(stack)}`,
            `Reversed linked-list pointers iteratively in O(n) time, O(1) extra space.`,
            `After reversal [TOP -> bottom]: ${formatArr(reversed)}`,
          ],
        };
      }

      case 's5-q3': {
        const stack = parseIntList(values.arr || '');
        const val = parseIntScalar(values.val || '', 'new element');
        const updated = [...stack, val];
        const steps = [
          `Initial stack [TOP -> bottom]: ${formatArr(stack)}`,
          ...stack.map((v) => `Recursively pop ${v}`),
          `Stack is empty -> push(${val})`,
          ...[...stack].reverse().map((v) => `Unwind recursion -> push(${v}) back`),
        ];
        return {
          output: `Original stack = ${formatArr(stack)}\nContent of stack after insertion = ${formatArr(updated)}`,
          steps,
        };
      }

      case 's5-q4': {
        const seq = parseIntList(values.arr || '');
        const stack: number[] = []; // index 0 = TOP (highest)
        const steps: string[] = [];
        for (const v of seq) {
          let i = 0;
          while (i < stack.length && stack[i] > v) i++;
          stack.splice(i, 0, v);
          steps.push(`sortedPush(${v}) -> [TOP -> bottom]: ${formatArr(stack)}`);
        }
        return {
          output: `Stack content = ${formatArr(stack)}`,
          steps,
        };
      }

      case 's5-q5': {
        const bottomToTop = parseIntList(values.arr || '');
        const original = [...bottomToTop];
        const temp: number[] = []; // index 0 = bottom, last = TOP (largest)
        const steps: string[] = [`Initial [bottom->top]: ${formatArr(original)}`];
        while (original.length > 0) {
          const curr = original.pop()!;
          let moved = 0;
          while (temp.length > 0 && temp[temp.length - 1] > curr) {
            original.push(temp.pop()!);
            moved++;
          }
          temp.push(curr);
          steps.push(`Placed ${curr} into tempStack (shifted ${moved} element(s)) -> temp [bottom->top]: ${formatArr(temp)}`);
        }
        return {
          output: `Original stack = ${formatArr(bottomToTop)} [bottom->top]\nOutput = ${formatArr(temp)} [bottom->top]`,
          steps,
        };
      }

      case 's6-q1': {
        const arr = parseIntList(values.arr || '');
        const steps: string[] = [];
        let ok = true;
        for (let i = 0; i < Math.floor(arr.length / 2); i++) {
          const l = 2 * i + 1;
          const r = 2 * i + 2;
          if (l < arr.length) {
            if (arr[i] > arr[l]) {
              steps.push(`VIOLATION at parent index ${i} (${arr[i]}) > left child index ${l} (${arr[l]})`);
              ok = false;
              break;
            }
            steps.push(`OK: arr[${i}]=${arr[i]} <= left arr[${l}]=${arr[l]}`);
          }
          if (r < arr.length) {
            if (arr[i] > arr[r]) {
              steps.push(`VIOLATION at parent index ${i} (${arr[i]}) > right child index ${r} (${arr[r]})`);
              ok = false;
              break;
            }
            steps.push(`OK: arr[${i}]=${arr[i]} <= right arr[${r}]=${arr[r]}`);
          }
        }
        return {
          output: `Output: ${ok ? 'YES' : 'NO'}`,
          steps,
        };
      }

      case 's6-q2': {
        const heap = parseIntList(values.arr || '');
        const idx = parseIntScalar(values.index || '', 'index');
        const newKey = parseIntScalar(values.newKey || '', 'newKey');
        if (idx < 0 || idx >= heap.length) {
          throw new Error(`Index must be between 0 and ${heap.length - 1}.`);
        }
        if (newKey < heap[idx]) {
          throw new Error(`New key (${newKey}) must be >= current key (${heap[idx]}) at index ${idx}.`);
        }
        const orig = [...heap];
        const steps: string[] = [`Original MAX-Heap: ${formatArr(orig)}`];
        heap[idx] = newKey;
        steps.push(`Set heap[${idx}] = ${newKey} -> ${formatArr(heap)}`);
        let i = idx;
        while (i > 0) {
          const p = Math.floor((i - 1) / 2);
          if (heap[p] < heap[i]) {
            [heap[p], heap[i]] = [heap[i], heap[p]];
            steps.push(`Swap index ${i} (${heap[p]}) with parent ${p} (${heap[i]}) -> ${formatArr(heap)}`);
            i = p;
          } else {
            steps.push(`heap[${p}]=${heap[p]} >= heap[${i}]=${heap[i]} -> max-heap restored.`);
            break;
          }
        }
        return {
          output: `Original MAX-Heap: ${formatArr(orig)}\nUpdated MAX-Heap (index ${idx} -> ${newKey}): ${formatArr(heap)}`,
          steps,
        };
      }

      case 's6-q3': {
        const arr = parseIntList(values.arr || '');
        const k = parseIntScalar(values.k || '', 'k');
        if (k < 1 || k > arr.length) {
          throw new Error(`k must be between 1 and ${arr.length}.`);
        }
        const heap = [...arr];
        let size = heap.length;
        const maxHeapify = (s: number, i: number) => {
          let largest = i;
          const l = 2 * i + 1;
          const r = 2 * i + 2;
          if (l < s && heap[l] > heap[largest]) largest = l;
          if (r < s && heap[r] > heap[largest]) largest = r;
          if (largest !== i) {
            [heap[i], heap[largest]] = [heap[largest], heap[i]];
            maxHeapify(s, largest);
          }
        };
        for (let i = Math.floor(size / 2) - 1; i >= 0; i--) maxHeapify(size, i);
        const steps: string[] = [`CREATE-HEAP (Max-Heap): ${formatArr(heap)}`];
        for (let step = 1; step < k; step++) {
          const removed = heap[0];
          heap[0] = heap[size - 1];
          size--;
          maxHeapify(size, 0);
          steps.push(`Delete-Max #${step} removed ${removed} -> heap: ${formatArr(heap.slice(0, size))}`);
        }
        return {
          output: `${ord(k)} largest element: ${heap[0]}`,
          steps: [...steps, `Root is now ${heap[0]} (${ord(k)} largest).`],
        };
      }

      case 's6-q4': {
        const arr = parseIntList(values.arr || '');
        const a = [...arr];
        const minHeapify = (s: number, i: number) => {
          let smallest = i;
          const l = 2 * i + 1;
          const r = 2 * i + 2;
          if (l < s && a[l] < a[smallest]) smallest = l;
          if (r < s && a[r] < a[smallest]) smallest = r;
          if (smallest !== i) {
            [a[i], a[smallest]] = [a[smallest], a[i]];
            minHeapify(s, smallest);
          }
        };
        for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) minHeapify(a.length, i);
        const steps: string[] = [`Built Min-Heap: ${formatArr(a)}`];
        for (let i = a.length - 1; i > 0; i--) {
          [a[0], a[i]] = [a[i], a[0]];
          minHeapify(i, 0);
          steps.push(`Extract min ${a[i]} to index ${i} -> ${formatArr(a)}`);
        }
        return {
          output: `Original array: ${formatArr(arr)}\nSorted (descending): ${formatArr(a)}`,
          steps,
        };
      }

      default:
        return { output: '', steps: [], error: `No runner implemented for ${problemId}.` };
    }
  } catch (err) {
    return {
      output: '',
      steps: [],
      error: err instanceof Error ? err.message : 'Unable to run with the provided input.',
    };
  }
}

export function downloadTextFile(fileName: string, content: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
