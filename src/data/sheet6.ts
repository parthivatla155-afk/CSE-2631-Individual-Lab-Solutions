import { Problem } from './types';

export const SHEET_6_PROBLEMS: Problem[] = [
  {
    id: 's6-q1',
    sheetNumber: 6,
    questionNumber: 1,
    title: 'Check Whether a List Is a MIN-Priority Queue (Min-Heap)',
    fileName: 'Lab6_Q1_CheckMinPriorityQueue.java',
    className: 'Lab6_Q1_CheckMinPriorityQueue',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Given a list of positive integers (Priority of a list of jobs), write a program to say whether the list is a MIN-Priority Queue or not.',
    samples: [
      { label: 'Case 1', input: '1, 3, 2, 7, 4, 6, 5, 8', output: 'YES' },
      { label: 'Case 2', input: '1, 3, 4, 7, 2, 5, 6, 8', output: 'NO' },
    ],
    algorithm: [
      'Represent the binary heap in a 0-indexed array of length n.',
      'For each internal node i from 0 to (n / 2) - 1:',
      '    Compute left child index left = 2 * i + 1 and right child index right = 2 * i + 2.',
      '    If left < n and arr[i] > arr[left], return false ("NO").',
      '    If right < n and arr[i] > arr[right], return false ("NO").',
      'If every parent is <= both of its children, return true ("YES").',
    ],
    javaCode: `public class Lab6_Q1_CheckMinPriorityQueue {

    public static boolean isMinHeap(int[] arr) {
        int n = arr.length;

        for (int i = 0; i < n / 2; i++) {
            int left = 2 * i + 1;
            int right = 2 * i + 2;

            if (left < n && arr[i] > arr[left]) {
                return false;
            }
            if (right < n && arr[i] > arr[right]) {
                return false;
            }
        }
        return true;
    }

    private static void printArray(int[] arr) {
        for (int i = 0; i < arr.length; i++) {
            System.out.print(arr[i]);
            if (i < arr.length - 1) System.out.print(",");
        }
    }

    public static void main(String[] args) {
        int[] case1 = {1, 3, 2, 7, 4, 6, 5, 8};
        int[] case2 = {1, 3, 4, 7, 2, 5, 6, 8};

        System.out.print("Input: ");
        printArray(case1);
        System.out.println(" Output: " + (isMinHeap(case1) ? "YES" : "NO"));

        System.out.print("Input: ");
        printArray(case2);
        System.out.println(" Output: " + (isMinHeap(case2) ? "YES" : "NO"));
    }
}`,
    expectedConsoleOutput: `Input: 1,3,2,7,4,6,5,8 Output: YES
Input: 1,3,4,7,2,5,6,8 Output: NO`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    approach: 'Verify min-heap parent-child inequality on all internal nodes (0 to n/2 - 1)',
    dataStructure: 'Binary Min-Heap (array representation)',
    notes: 'In Case 2, parent index 1 has value 3 while its right child (index 4) has value 2, violating arr[1] <= arr[4].',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Job priorities (comma-separated)', placeholder: '1, 3, 2, 7, 4, 6, 5, 8', defaultValue: '1, 3, 2, 7, 4, 6, 5, 8' },
    ],
    runnerPresets: [
      { label: 'Sheet Case 1 (YES)', values: { arr: '1, 3, 2, 7, 4, 6, 5, 8' } },
      { label: 'Sheet Case 2 (NO)', values: { arr: '1, 3, 4, 7, 2, 5, 6, 8' } },
    ],
  },
  {
    id: 's6-q2',
    sheetNumber: 6,
    questionNumber: 2,
    title: 'Increase Key of an Element in a MAX-Priority Queue',
    fileName: 'Lab6_Q2_IncreaseKeyMaxPQ.java',
    className: 'Lab6_Q2_IncreaseKeyMaxPQ',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Given a list of keys {8, 5, 7, 4, 1, 6, 3, 2}, for a MAX-Priority Queue. Write an algorithm and subsequently a program to increase the key of a specific element in the MAX-Priority Queue.',
    samples: [
      {
        label: 'Increase index 4 (value 1 -> 10)',
        input: 'Heap: {8, 5, 7, 4, 1, 6, 3, 2} | index = 4 | newKey = 10',
        output: 'Updated MAX-Heap: [10, 8, 7, 4, 5, 6, 3, 2]',
      },
    ],
    algorithm: [
      'Validate that 0 <= index < heap.length.',
      'If newKey < heap[index], reject the update (new key must be greater than or equal to current key).',
      'Set heap[index] = newKey.',
      'Let i = index.',
      'While i > 0:',
      '    Compute parent = (i - 1) / 2.',
      '    If heap[parent] < heap[i], swap heap[parent] and heap[i] and set i = parent.',
      '    Else break (max-heap property is restored).',
    ],
    javaCode: `public class Lab6_Q2_IncreaseKeyMaxPQ {

    private static void swap(int[] heap, int i, int j) {
        int temp = heap[i];
        heap[i] = heap[j];
        heap[j] = temp;
    }

    public static void increaseKey(int[] heap, int index, int newKey) {
        if (index < 0 || index >= heap.length) {
            throw new IllegalArgumentException("Index out of bounds: " + index);
        }
        if (newKey < heap[index]) {
            throw new IllegalArgumentException("New key (" + newKey + ") is smaller than current key (" + heap[index] + ").");
        }

        heap[index] = newKey;
        int i = index;

        while (i > 0) {
            int parent = (i - 1) / 2;
            if (heap[parent] < heap[i]) {
                swap(heap, parent, i);
                i = parent;
            } else {
                break;
            }
        }
    }

    private static void printArray(int[] arr) {
        System.out.print("[");
        for (int i = 0; i < arr.length; i++) {
            System.out.print(arr[i]);
            if (i < arr.length - 1) System.out.print(", ");
        }
        System.out.println("]");
    }

    public static void main(String[] args) {
        int[] maxHeap = {8, 5, 7, 4, 1, 6, 3, 2};
        int index = 4; // element with key 1
        int newKey = 10;

        System.out.print("Original MAX-Heap: ");
        printArray(maxHeap);

        increaseKey(maxHeap, index, newKey);

        System.out.print("Updated MAX-Heap (index " + index + " -> " + newKey + "): ");
        printArray(maxHeap);
    }
}`,
    expectedConsoleOutput: `Original MAX-Heap: [8, 5, 7, 4, 1, 6, 3, 2]
Updated MAX-Heap (index 4 -> 10): [10, 8, 7, 4, 5, 6, 3, 2]`,
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    approach: 'Update key in-place then bubble up (sift-up) along the ancestor path to the root',
    dataStructure: 'Binary Max-Heap (0-indexed array)',
    notes: 'For {8, 5, 7, 4, 1, 6, 3, 2}, index 4 holds value 1. Increasing it to 10 swaps with parent 5 (index 1), then swaps with root 8 (index 0).',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'MAX-Heap array (comma-separated)', placeholder: '8, 5, 7, 4, 1, 6, 3, 2', defaultValue: '8, 5, 7, 4, 1, 6, 3, 2' },
      { key: 'index', label: '0-based index to increase', placeholder: '4', defaultValue: '4', type: 'number' },
      { key: 'newKey', label: 'New key value (>= current)', placeholder: '10', defaultValue: '10', type: 'number' },
    ],
    runnerPresets: [
      { label: 'Index 4 (1 -> 10)', values: { arr: '8, 5, 7, 4, 1, 6, 3, 2', index: '4', newKey: '10' } },
      { label: 'Index 7 (2 -> 6)', values: { arr: '8, 5, 7, 4, 1, 6, 3, 2', index: '7', newKey: '6' } },
    ],
  },
  {
    id: 's6-q3',
    sheetNumber: 6,
    questionNumber: 3,
    title: 'Find k-th Largest Element Using CREATE-HEAP and Delete-Element',
    fileName: 'Lab6_Q3_KthLargestHeap.java',
    className: 'Lab6_Q3_KthLargestHeap',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Write a program to find the k-th largest element from a given list of n integers. (NOTE: Use the concept of CREATE-HEAP and Delete-Element from Heap.)',
    samples: [
      {
        label: 'Example',
        input: '15, 7, 22, 9, 18, 4 | k = 3',
        output: '3rd largest element: 15',
      },
    ],
    algorithm: [
      'Validate that 1 <= k <= n.',
      'Build a Max-Heap using CREATE-HEAP: call maxHeapify(arr, n, i) for i = (n / 2) - 1 down to 0.',
      'Maintain current heapSize = n.',
      'Repeat k - 1 times: call deleteMax() — swap arr[0] with arr[heapSize - 1], decrement heapSize, and call maxHeapify(arr, heapSize, 0).',
      'After k - 1 deletions, the root arr[0] is the k-th largest element.',
    ],
    javaCode: `public class Lab6_Q3_KthLargestHeap {

    private static void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }

    private static void maxHeapify(int[] heap, int heapSize, int i) {
        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < heapSize && heap[left] > heap[largest]) {
            largest = left;
        }
        if (right < heapSize && heap[right] > heap[largest]) {
            largest = right;
        }
        if (largest != i) {
            swap(heap, i, largest);
            maxHeapify(heap, heapSize, largest);
        }
    }

    public static void createMaxHeap(int[] heap, int heapSize) {
        for (int i = heapSize / 2 - 1; i >= 0; i--) {
            maxHeapify(heap, heapSize, i);
        }
    }

    public static int deleteMax(int[] heap, int heapSize) {
        int maxVal = heap[0];
        heap[0] = heap[heapSize - 1];
        maxHeapify(heap, heapSize - 1, 0);
        return maxVal;
    }

    public static int findKthLargest(int[] arr, int k) {
        int n = arr.length;
        if (k < 1 || k > n) {
            throw new IllegalArgumentException("k must be between 1 and " + n);
        }

        int heapSize = n;
        createMaxHeap(arr, heapSize);

        for (int step = 1; step < k; step++) {
            deleteMax(arr, heapSize);
            heapSize--;
        }

        return arr[0];
    }

    public static void main(String[] args) {
        int[] arr = {15, 7, 22, 9, 18, 4};
        int k = 3;

        int result = findKthLargest(arr, k);
        System.out.println(k + "rd largest element: " + result);
    }
}`,
    expectedConsoleOutput: `3rd largest element: 15`,
    timeComplexity: 'O(n + k log n) — O(n) CREATE-HEAP + (k - 1) deletions in O(log n)',
    spaceComplexity: 'O(log n) recursive heapify stack (in-place array)',
    approach: 'Floyd bottom-up CREATE-HEAP followed by k - 1 Delete-Max operations',
    dataStructure: 'Binary Max-Heap',
    notes: 'For [15, 7, 22, 9, 18, 4], deleting max twice removes 22 and 18, leaving 15 at the root.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Array of integers (comma-separated)', placeholder: '15, 7, 22, 9, 18, 4', defaultValue: '15, 7, 22, 9, 18, 4' },
      { key: 'k', label: 'k (1-based largest rank)', placeholder: '3', defaultValue: '3', type: 'number' },
    ],
    runnerPresets: [
      { label: 'Example (k = 3)', values: { arr: '15, 7, 22, 9, 18, 4', k: '3' } },
      { label: 'Largest (k = 1)', values: { arr: '15, 7, 22, 9, 18, 4', k: '1' } },
      { label: '2nd Largest (k = 2)', values: { arr: '15, 7, 22, 9, 18, 4', k: '2' } },
    ],
  },
  {
    id: 's6-q4',
    sheetNumber: 6,
    questionNumber: 4,
    title: 'Heap-Sort in Descending Order',
    fileName: 'Lab6_Q4_HeapSortDescending.java',
    className: 'Lab6_Q4_HeapSortDescending',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Given an array of positive integers, write a program to sort it in descending order using the HEAP-SORT algorithm.',
    samples: [
      {
        label: 'Example',
        input: '12, 11, 13, 5, 6, 7',
        output: 'Sorted (descending): [13, 12, 11, 7, 6, 5]',
      },
    ],
    algorithm: [
      'Build a MIN-Heap from the input array (i = n / 2 - 1 down to 0, calling minHeapify).',
      'For i = n - 1 down to 1:',
      '    Swap the root arr[0] (the smallest remaining element) with arr[i].',
      '    Call minHeapify(arr, i, 0) on the reduced heap of size i.',
      'The smallest elements accumulate from the back to the front, yielding descending order.',
    ],
    javaCode: `public class Lab6_Q4_HeapSortDescending {

    private static void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }

    private static void minHeapify(int[] arr, int heapSize, int i) {
        int smallest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < heapSize && arr[left] < arr[smallest]) {
            smallest = left;
        }
        if (right < heapSize && arr[right] < arr[smallest]) {
            smallest = right;
        }
        if (smallest != i) {
            swap(arr, i, smallest);
            minHeapify(arr, heapSize, smallest);
        }
    }

    public static void heapSortDescending(int[] arr) {
        int n = arr.length;

        // Step 1: Build Min-Heap
        for (int i = n / 2 - 1; i >= 0; i--) {
            minHeapify(arr, n, i);
        }

        // Step 2: Extract minimum one by one and place at the end
        for (int i = n - 1; i > 0; i--) {
            swap(arr, 0, i);
            minHeapify(arr, i, 0);
        }
    }

    private static void printArray(int[] arr) {
        System.out.print("[");
        for (int i = 0; i < arr.length; i++) {
            System.out.print(arr[i]);
            if (i < arr.length - 1) System.out.print(", ");
        }
        System.out.println("]");
    }

    public static void main(String[] args) {
        int[] arr = {12, 11, 13, 5, 6, 7};

        System.out.print("Original array: ");
        printArray(arr);

        heapSortDescending(arr);

        System.out.print("Sorted (descending): ");
        printArray(arr);
    }
}`,
    expectedConsoleOutput: `Original array: [12, 11, 13, 5, 6, 7]
Sorted (descending): [13, 12, 11, 7, 6, 5]`,
    timeComplexity: 'O(n log n) in best, average, and worst cases',
    spaceComplexity: 'O(log n) recursive heapify stack (O(1) if iterative)',
    approach: 'Min-Heap construction followed by repeated root extraction to the tail',
    dataStructure: 'Binary Min-Heap (in-place array)',
    notes: 'Building a Min-Heap produces descending order directly in-place without needing a second reversal pass.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Positive integers (comma-separated)', placeholder: '12, 11, 13, 5, 6, 7', defaultValue: '12, 11, 13, 5, 6, 7' },
    ],
    runnerPresets: [
      { label: 'Example 1', values: { arr: '12, 11, 13, 5, 6, 7' } },
      { label: 'With Duplicates', values: { arr: '4, 10, 3, 5, 1, 10' } },
    ],
  },
];
