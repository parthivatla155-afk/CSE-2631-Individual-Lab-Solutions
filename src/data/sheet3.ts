import { Problem } from './types';

export const SHEET_3_PROBLEMS: Problem[] = [
  {
    id: 's3-q1',
    sheetNumber: 3,
    questionNumber: 1,
    title: 'Selection Sort (Non-Decreasing Order)',
    fileName: 'Lab3_Q1_SelectionSort.java',
    className: 'Lab3_Q1_SelectionSort',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Implement Selection sort to sort a given list of integers in non-decreasing order.',
    samples: [
      { label: 'Example', input: '64, 25, 12, 22, 11', output: 'Sorted array: [11, 12, 22, 25, 64]' },
    ],
    algorithm: [
      'For i = 0 to n - 2:',
      '    Assume minIndex = i.',
      '    For j = i + 1 to n - 1:',
      '        If arr[j] < arr[minIndex], update minIndex = j.',
      '    If minIndex != i, swap arr[i] and arr[minIndex].',
      'After the outer loop finishes, the array is sorted in non-decreasing order.',
    ],
    javaCode: `public class Lab3_Q1_SelectionSort {

    public static void selectionSort(int[] arr) {
        int n = arr.length;

        for (int i = 0; i < n - 1; i++) {
            int minIndex = i;
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIndex]) {
                    minIndex = j;
                }
            }

            if (minIndex != i) {
                int temp = arr[i];
                arr[i] = arr[minIndex];
                arr[minIndex] = temp;
            }
        }
    }

    private static void printArray(int[] arr) {
        System.out.print("[");
        for (int i = 0; i < arr.length; i++) {
            System.out.print(arr[i]);
            if (i < arr.length - 1) {
                System.out.print(", ");
            }
        }
        System.out.println("]");
    }

    public static void main(String[] args) {
        int[] arr = {64, 25, 12, 22, 11};

        System.out.print("Original array: ");
        printArray(arr);

        selectionSort(arr);

        System.out.print("Sorted array: ");
        printArray(arr);
    }
}`,
    expectedConsoleOutput: `Original array: [64, 25, 12, 22, 11]
Sorted array: [11, 12, 22, 25, 64]`,
    timeComplexity: 'O(n²) in best, average, and worst cases',
    spaceComplexity: 'O(1) in-place',
    approach: 'Repeatedly select the minimum element from the unsorted suffix and swap it forward',
    dataStructure: 'Integer Array',
    notes: 'Performs at most n - 1 swaps, which makes it useful when memory writes are expensive.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'List of integers (comma-separated)', placeholder: '64, 25, 12, 22, 11', defaultValue: '64, 25, 12, 22, 11' },
    ],
    runnerPresets: [
      { label: 'Example 1', values: { arr: '64, 25, 12, 22, 11' } },
      { label: 'With Duplicates', values: { arr: '5, 2, 8, 2, 1, 5' } },
    ],
  },
  {
    id: 's3-q2',
    sheetNumber: 3,
    questionNumber: 2,
    title: 'Array Reduction Problem',
    fileName: 'Lab3_Q2_ArrayReduction.java',
    className: 'Lab3_Q2_ArrayReduction',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Given an array of positive elements. You need to perform reduction operation. In each reduction operation smallest positive element value is picked and all the elements are subtracted by that value. You need to print the number of non-zero elements left after each reduction process.',
    samples: [
      {
        label: 'Sheet Sample',
        input: '[5, 1, 1, 1, 2, 3, 5]',
        output:
          'After Iteration 1 : 4 corresponds to [4, 1, 2, 4] after subtraction\nAfter Iteration 2 : 3 corresponds to [3, 1, 3] after subtraction\nAfter Iteration 3 : 2 corresponds to [2, 2] after subtraction\nAfter Iteration 4 : 0 corresponds to [0] after subtraction',
      },
    ],
    algorithm: [
      'Initialize iteration = 1 and track activeCount = number of positive elements in the array.',
      'While activeCount > 0:',
      '    Find minVal, the smallest positive element currently in the array.',
      '    Create a temporary count nextCount = 0.',
      '    For each positive element: subtract minVal; if the result is > 0, keep it and increment nextCount.',
      '    If nextCount > 0, print the iteration number, nextCount, and the remaining positive elements.',
      '    Else print the iteration number with 0 and [0].',
      '    Update activeCount = nextCount and increment iteration.',
    ],
    javaCode: `public class Lab3_Q2_ArrayReduction {

    public static void reduceArray(int[] arr) {
        int n = arr.length;
        int iteration = 1;

        while (true) {
            int minVal = Integer.MAX_VALUE;
            for (int i = 0; i < n; i++) {
                if (arr[i] > 0 && arr[i] < minVal) {
                    minVal = arr[i];
                }
            }

            if (minVal == Integer.MAX_VALUE) {
                break;
            }

            int[] remaining = new int[n];
            int count = 0;

            for (int i = 0; i < n; i++) {
                if (arr[i] > 0) {
                    arr[i] -= minVal;
                    if (arr[i] > 0) {
                        remaining[count++] = arr[i];
                    }
                }
            }

            System.out.print("After Iteration " + iteration + " : " + count + " corresponds to [");
            if (count == 0) {
                System.out.print("0");
            } else {
                for (int i = 0; i < count; i++) {
                    System.out.print(remaining[i]);
                    if (i < count - 1) {
                        System.out.print(", ");
                    }
                }
            }
            System.out.println("] after subtraction");

            iteration++;
        }
    }

    public static void main(String[] args) {
        int[] arr = {5, 1, 1, 1, 2, 3, 5};
        reduceArray(arr);
    }
}`,
    expectedConsoleOutput: `After Iteration 1 : 4 corresponds to [4, 1, 2, 4] after subtraction
After Iteration 2 : 3 corresponds to [3, 1, 3] after subtraction
After Iteration 3 : 2 corresponds to [2, 2] after subtraction
After Iteration 4 : 0 corresponds to [0] after subtraction`,
    timeComplexity: 'O(n²) worst case (O(n) per iteration, up to n distinct values)',
    spaceComplexity: 'O(n) for tracking remaining values to display',
    approach: 'Iterative smallest-positive subtraction preserving original relative order',
    dataStructure: 'Integer Array',
    notes: 'Matches the exact iteration output order shown on the lab sheet because it does not reorder the remaining elements.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Positive integers (comma-separated)', placeholder: '5, 1, 1, 1, 2, 3, 5', defaultValue: '5, 1, 1, 1, 2, 3, 5' },
    ],
    runnerPresets: [
      { label: 'Sheet Sample', values: { arr: '5, 1, 1, 1, 2, 3, 5' } },
      { label: 'Custom Input', values: { arr: '4, 2, 6, 2, 8' } },
    ],
  },
  {
    id: 's3-q3',
    sheetNumber: 3,
    questionNumber: 3,
    title: 'Merge Two Sorted Arrays (Partition Into First & Second Half)',
    fileName: 'Lab3_Q3_MergeTwoSortedArrays.java',
    className: 'Lab3_Q3_MergeTwoSortedArrays',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Merging two sorted arrays: Given two sorted arrays. Sort the elements of these arrays so that first half of sorted elements will lie in first array and second half lies in second array.',
    samples: [
      {
        label: 'Sheet Sample',
        input: 'A = [5, 7, 11, 19, 23], B = [6, 13, 20]',
        output: 'A = [5, 6, 7, 11, 13], B = [19, 20, 23], C = [5, 6, 7, 11, 13, 19, 20, 23]',
      },
    ],
    algorithm: [
      'Given sorted arrays A (size n) and B (size m).',
      'For i = 0 to n - 1:',
      '    If A[i] > B[0]: swap A[i] and B[0].',
      '    Insert the new B[0] into its correct sorted position in B (like one pass of insertion sort).',
      'Now A holds the first n sorted elements and B holds the remaining m sorted elements.',
      'Optionally copy A followed by B into C to display the combined sorted sequence.',
    ],
    javaCode: `public class Lab3_Q3_MergeTwoSortedArrays {

    public static void mergeInPlace(int[] a, int[] b) {
        int n = a.length;
        int m = b.length;
        if (n == 0 || m == 0) {
            return;
        }

        for (int i = 0; i < n; i++) {
            if (a[i] > b[0]) {
                int temp = a[i];
                a[i] = b[0];
                b[0] = temp;

                int first = b[0];
                int k = 1;
                while (k < m && b[k] < first) {
                    b[k - 1] = b[k];
                    k++;
                }
                b[k - 1] = first;
            }
        }
    }

    public static int[] combine(int[] a, int[] b) {
        int[] c = new int[a.length + b.length];
        int idx = 0;
        for (int i = 0; i < a.length; i++) c[idx++] = a[i];
        for (int j = 0; j < b.length; j++) c[idx++] = b[j];
        return c;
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
        int[] a = {5, 7, 11, 19, 23};
        int[] b = {6, 13, 20};

        mergeInPlace(a, b);
        int[] c = combine(a, b);

        System.out.print("A = ");
        printArray(a);
        System.out.print("B = ");
        printArray(b);
        System.out.print("C = ");
        printArray(c);
    }
}`,
    expectedConsoleOutput: `A = [5, 6, 7, 11, 13]
B = [19, 20, 23]
C = [5, 6, 7, 11, 13, 19, 20, 23]`,
    timeComplexity: 'O(n * m) for in-place partitioning; O(n + m) to build C',
    spaceComplexity: 'O(1) for in-place partitioning (O(n + m) only for display array C)',
    approach: 'In-place swap with insertion re-positioning in B',
    dataStructure: 'Two Sorted Integer Arrays',
    notes: 'Satisfies both the problem description (A holds first half, B holds second half) and the printed sample C = [5, 6, 7, 11, 13, 19, 20, 23].',
    noJavaCollections: true,
    runnerFields: [
      { key: 'a', label: 'Sorted array A (comma-separated)', placeholder: '5, 7, 11, 19, 23', defaultValue: '5, 7, 11, 19, 23' },
      { key: 'b', label: 'Sorted array B (comma-separated)', placeholder: '6, 13, 20', defaultValue: '6, 13, 20' },
    ],
    runnerPresets: [
      { label: 'Sheet Sample', values: { a: '5, 7, 11, 19, 23', b: '6, 13, 20' } },
      { label: 'Interleaved Halves', values: { a: '1, 5, 9, 10', b: '2, 3, 8, 13' } },
    ],
  },
  {
    id: 's3-q4',
    sheetNumber: 3,
    questionNumber: 4,
    title: 'Check If Reversing a Sub-Array Sorts the Array',
    fileName: 'Lab3_Q4_CheckReverseSubarray.java',
    className: 'Lab3_Q4_CheckReverseSubarray',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Check reverse: Given an array of integers, find if reversing a sub-array makes the array sorted.',
    samples: [
      {
        label: 'Sheet Sample',
        input: 'A = [1, 2, 6, 5, 4, 7]',
        output: 'True (Reversing sub-array [6, 5, 4] sorts the whole array)',
      },
    ],
    algorithm: [
      'Find the first index start where arr[start] > arr[start + 1].',
      'If no such index exists, the array is already sorted -> return true.',
      'Find the last index end where arr[end - 1] > arr[end].',
      'Reverse the sub-array from start to end.',
      'Check if the entire array is now non-decreasing.',
      'If yes, return true (and report the reversed slice); otherwise return false.',
    ],
    javaCode: `public class Lab3_Q4_CheckReverseSubarray {

    private static void reverse(int[] arr, int left, int right) {
        while (left < right) {
            int temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
    }

    private static boolean isSorted(int[] arr) {
        for (int i = 0; i < arr.length - 1; i++) {
            if (arr[i] > arr[i + 1]) {
                return false;
            }
        }
        return true;
    }

    public static void checkReverse(int[] arr) {
        int n = arr.length;
        if (n <= 1) {
            System.out.println("Output: True");
            return;
        }

        int start = -1;
        for (int i = 0; i < n - 1; i++) {
            if (arr[i] > arr[i + 1]) {
                start = i;
                break;
            }
        }

        if (start == -1) {
            System.out.println("Output: True (Array is already sorted)");
            return;
        }

        int end = -1;
        for (int i = n - 1; i > 0; i--) {
            if (arr[i - 1] > arr[i]) {
                end = i;
                break;
            }
        }

        System.out.print("Sub-array to reverse: [");
        for (int i = start; i <= end; i++) {
            System.out.print(arr[i]);
            if (i < end) System.out.print(", ");
        }
        System.out.println("]");

        reverse(arr, start, end);

        if (isSorted(arr)) {
            System.out.println("Output: True");
        } else {
            reverse(arr, start, end); // restore original array
            System.out.println("Output: False");
        }
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 6, 5, 4, 7};
        checkReverse(arr);
    }
}`,
    expectedConsoleOutput: `Sub-array to reverse: [6, 5, 4]
Output: True`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    approach: 'Locate outermost inversion bounds [start, end], reverse slice, verify monotonicity',
    dataStructure: 'Integer Array',
    notes: 'Works cleanly for already-sorted arrays, fully reversed arrays, and arrays containing duplicates.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Array A (comma-separated)', placeholder: '1, 2, 6, 5, 4, 7', defaultValue: '1, 2, 6, 5, 4, 7' },
    ],
    runnerPresets: [
      { label: 'Sheet Sample (True)', values: { arr: '1, 2, 6, 5, 4, 7' } },
      { label: 'Not Possible (False)', values: { arr: '1, 5, 2, 6, 3, 7' } },
      { label: 'Fully Reversed (True)', values: { arr: '9, 7, 5, 3, 1' } },
    ],
  },
];
