import { Problem } from './types';

export const SHEET_1_PROBLEMS: Problem[] = [
  {
    id: 's1-q1',
    sheetNumber: 1,
    questionNumber: 1,
    title: 'Check If List Is Sorted (Ascending or Descending)',
    fileName: 'Lab1_Q1_CheckSorted.java',
    className: 'Lab1_Q1_CheckSorted',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Write an efficient algorithm and subsequently a program to determine whether a given list of integers is sorted or not. If the answer is "YES", then say whether the list is sorted in ascending or descending order.',
    samples: [
      { label: 'Case 1', input: '12, 23, 34, 56, 78', output: 'Yes ascending' },
      { label: 'Case 2', input: '12, 23, 45, 32, 56, 78', output: 'No' },
      { label: 'Case 3', input: '78, 56, 34, 23, 12', output: 'Yes descending' },
    ],
    algorithm: [
      'If the array has 0 or 1 element, report it as sorted (ascending by convention).',
      'Initialize two boolean flags: isAscending = true and isDescending = true.',
      'Traverse the array once for i = 0 to n - 2.',
      'If arr[i] > arr[i + 1], set isAscending = false.',
      'If arr[i] < arr[i + 1], set isDescending = false.',
      'Stop early if both isAscending and isDescending become false.',
      'After the loop: if isAscending is true print "Yes ascending"; else if isDescending is true print "Yes descending"; else print "No".',
    ],
    javaCode: `public class Lab1_Q1_CheckSorted {

    public static String checkOrder(int[] arr) {
        int n = arr.length;
        if (n <= 1) {
            return "Yes ascending";
        }

        boolean isAscending = true;
        boolean isDescending = true;

        for (int i = 0; i < n - 1; i++) {
            if (arr[i] > arr[i + 1]) {
                isAscending = false;
            }
            if (arr[i] < arr[i + 1]) {
                isDescending = false;
            }
            if (!isAscending && !isDescending) {
                return "No";
            }
        }

        if (isAscending) {
            return "Yes ascending";
        } else {
            return "Yes descending";
        }
    }

    private static void printArray(int[] arr) {
        for (int i = 0; i < arr.length; i++) {
            System.out.print(arr[i]);
            if (i < arr.length - 1) {
                System.out.print(", ");
            }
        }
    }

    public static void main(String[] args) {
        int[] case1 = {12, 23, 34, 56, 78};
        int[] case2 = {12, 23, 45, 32, 56, 78};
        int[] case3 = {78, 56, 34, 23, 12};

        System.out.print("Input: ");
        printArray(case1);
        System.out.println(" -> Output: " + checkOrder(case1));

        System.out.print("Input: ");
        printArray(case2);
        System.out.println(" -> Output: " + checkOrder(case2));

        System.out.print("Input: ");
        printArray(case3);
        System.out.println(" -> Output: " + checkOrder(case3));
    }
}`,
    expectedConsoleOutput: `Input: 12, 23, 34, 56, 78 -> Output: Yes ascending
Input: 12, 23, 45, 32, 56, 78 -> Output: No
Input: 78, 56, 34, 23, 12 -> Output: Yes descending`,
    timeComplexity: 'O(n) worst case, O(1) best case with early exit',
    spaceComplexity: 'O(1)',
    approach: 'Single-pass dual-flag scan with early termination',
    dataStructure: 'Integer Array',
    notes: 'Handles duplicates cleanly (e.g. [5, 5, 5] reports ascending; [2, 2, 1] reports descending).',
    noJavaCollections: true,
    runnerFields: [
      {
        key: 'arr',
        label: 'List of integers (comma-separated)',
        placeholder: '12, 23, 34, 56, 78',
        defaultValue: '12, 23, 34, 56, 78',
      },
    ],
    runnerPresets: [
      { label: 'Sample 1 (Ascending)', values: { arr: '12, 23, 34, 56, 78' } },
      { label: 'Sample 2 (Unsorted)', values: { arr: '12, 23, 45, 32, 56, 78' } },
      { label: 'Sample 3 (Descending)', values: { arr: '78, 56, 34, 23, 12' } },
    ],
  },
  {
    id: 's1-q2',
    sheetNumber: 1,
    questionNumber: 2,
    title: 'Pairs Between Two Lists With Given Absolute Difference',
    fileName: 'Lab1_Q2_PairWithDiff.java',
    className: 'Lab1_Q2_PairWithDiff',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Given a VALUE and two lists of integers X and Y. Find all pairs of elements (X[i], Y[j]) such that the absolute difference of X[i] and Y[j] is the VALUE, where i = j or i != j.',
    samples: [
      {
        label: 'Sheet Sample',
        input: 'VALUE: 4 | X: 1, 5, 4, 3, 7 | Y: 2, 9, 6, 7, 8',
        output: '(5,9), (4,8), (3,7)',
      },
    ],
    algorithm: [
      'Read target integer VALUE and the two arrays X (length m) and Y (length n).',
      'Set a boolean flag found = false.',
      'For each index i from 0 to m - 1:',
      '    For each index j from 0 to n - 1:',
      '        Compute diff = X[i] - Y[j]; if diff < 0, set diff = -diff.',
      '        If diff == VALUE, print the pair (X[i], Y[j]) and set found = true.',
      'If found remains false after both loops, print "No pairs found".',
    ],
    javaCode: `public class Lab1_Q2_PairWithDiff {

    private static int absDiff(int a, int b) {
        return (a >= b) ? (a - b) : (b - a);
    }

    public static void findPairs(int[] x, int[] y, int value) {
        boolean found = false;
        boolean firstPrinted = false;

        for (int i = 0; i < x.length; i++) {
            for (int j = 0; j < y.length; j++) {
                if (absDiff(x[i], y[j]) == value) {
                    if (firstPrinted) {
                        System.out.print(", ");
                    }
                    System.out.print("(" + x[i] + "," + y[j] + ")");
                    firstPrinted = true;
                    found = true;
                }
            }
        }

        if (!found) {
            System.out.print("No pairs found");
        }
        System.out.println();
    }

    public static void main(String[] args) {
        int value = 4;
        int[] x = {1, 5, 4, 3, 7};
        int[] y = {2, 9, 6, 7, 8};

        System.out.print("Output: ");
        findPairs(x, y, value);
    }
}`,
    expectedConsoleOutput: `Output: (5,9), (4,8), (3,7)`,
    timeComplexity: 'O(m * n) where m = |X|, n = |Y|',
    spaceComplexity: 'O(1)',
    approach: 'Exhaustive pair search preserving original order of X and Y',
    dataStructure: 'Two Integer Arrays',
    notes: 'Preserves the exact order in which pairs appear on the sheet without using any HashSet or ArrayList. If sorting + binary search is desired, Y can be sorted first for O((m + n) log n).',
    noJavaCollections: true,
    runnerFields: [
      { key: 'value', label: 'VALUE (target absolute difference)', placeholder: '4', defaultValue: '4', type: 'number' },
      { key: 'x', label: 'Array X (comma-separated)', placeholder: '1, 5, 4, 3, 7', defaultValue: '1, 5, 4, 3, 7' },
      { key: 'y', label: 'Array Y (comma-separated)', placeholder: '2, 9, 6, 7, 8', defaultValue: '2, 9, 6, 7, 8' },
    ],
    runnerPresets: [
      { label: 'Sheet Sample (VALUE = 4)', values: { value: '4', x: '1, 5, 4, 3, 7', y: '2, 9, 6, 7, 8' } },
      { label: 'Difference = 2', values: { value: '2', x: '1, 5, 4, 3, 7', y: '2, 9, 6, 7, 8' } },
    ],
  },
  {
    id: 's1-q3',
    sheetNumber: 1,
    questionNumber: 3,
    title: 'Find the k-th Smallest Element',
    fileName: 'Lab1_Q3_KthSmallest.java',
    className: 'Lab1_Q3_KthSmallest',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Write a program to find the k-th smallest element from a given list of n integers. (Note: k < n).',
    samples: [
      { label: 'Sheet Sample', input: '15, 7, 22, 9, 18, 4 | k = 3', output: '9' },
    ],
    algorithm: [
      'Validate that 1 <= k <= n (sheet notes k < n).',
      'Use Quickselect on target index target = k - 1 with bounds low = 0, high = n - 1.',
      'Partition arr[low..high] around pivot = arr[high], placing elements <= pivot to the left.',
      'Let p be the final index of the pivot.',
      'If p == target, return arr[p].',
      'If p > target, narrow search to the left subarray (high = p - 1).',
      'Else narrow search to the right subarray (low = p + 1).',
    ],
    javaCode: `public class Lab1_Q3_KthSmallest {

    private static void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }

    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low;

        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                swap(arr, i, j);
                i++;
            }
        }
        swap(arr, i, high);
        return i;
    }

    public static int kthSmallest(int[] arr, int k) {
        if (k < 1 || k > arr.length) {
            throw new IllegalArgumentException("k must be between 1 and " + arr.length);
        }

        int low = 0;
        int high = arr.length - 1;
        int target = k - 1;

        while (low <= high) {
            int p = partition(arr, low, high);
            if (p == target) {
                return arr[p];
            } else if (p > target) {
                high = p - 1;
            } else {
                low = p + 1;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {15, 7, 22, 9, 18, 4};
        int k = 3;

        int result = kthSmallest(arr, k);
        System.out.println("Output: " + result);
    }
}`,
    expectedConsoleOutput: `Output: 9`,
    timeComplexity: 'O(n) average, O(n²) worst case',
    spaceComplexity: 'O(1) iterative Quickselect',
    approach: 'Iterative Lomuto-partition Quickselect',
    dataStructure: 'Integer Array',
    notes: 'Sorted order of the sample is [4, 7, 9, 15, 18, 22], so the 3rd smallest element is indeed 9.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Array of integers (comma-separated)', placeholder: '15, 7, 22, 9, 18, 4', defaultValue: '15, 7, 22, 9, 18, 4' },
      { key: 'k', label: 'k (1-based rank)', placeholder: '3', defaultValue: '3', type: 'number' },
    ],
    runnerPresets: [
      { label: 'Sheet Sample (k = 3)', values: { arr: '15, 7, 22, 9, 18, 4', k: '3' } },
      { label: '1st Smallest (k = 1)', values: { arr: '15, 7, 22, 9, 18, 4', k: '1' } },
      { label: '5th Smallest (k = 5)', values: { arr: '15, 7, 22, 9, 18, 4', k: '5' } },
    ],
  },
  {
    id: 's1-q4',
    sheetNumber: 1,
    questionNumber: 4,
    title: 'Pair Whose Sum Equals Sum of Remaining Elements',
    fileName: 'Lab1_Q4_PairSumEqualsRest.java',
    className: 'Lab1_Q4_PairSumEqualsRest',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Given an array, find if there is a pair whose sum is equal to the sum of the rest of the elements of the array.',
    samples: [
      { label: 'Sheet Sample', input: '4, 8, 1, 2, 16, 15', output: '8, 15' },
    ],
    algorithm: [
      'Compute totalSum of all elements in the array (use long to avoid overflow).',
      'If totalSum is odd, no pair can split the total into two equal halves; stop and print no pair.',
      'Set target = totalSum / 2.',
      'Sort a copy of the array using custom Merge Sort (no Arrays.sort).',
      'Place two pointers left = 0 and right = n - 1.',
      'While left < right: compute current = arr[left] + arr[right].',
      'If current == target, print arr[left] and arr[right] and stop; if current < target increment left; else decrement right.',
    ],
    javaCode: `public class Lab1_Q4_PairSumEqualsRest {

    private static void mergeSort(int[] arr, int left, int right) {
        if (left >= right) {
            return;
        }
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }

    private static void merge(int[] arr, int left, int mid, int right) {
        int n1 = mid - left + 1;
        int n2 = right - mid;
        int[] L = new int[n1];
        int[] R = new int[n2];

        for (int i = 0; i < n1; i++) L[i] = arr[left + i];
        for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

        int i = 0, j = 0, k = left;
        while (i < n1 && j < n2) {
            if (L[i] <= R[j]) arr[k++] = L[i++];
            else arr[k++] = R[j++];
        }
        while (i < n1) arr[k++] = L[i++];
        while (j < n2) arr[k++] = R[j++];
    }

    public static void findPair(int[] arr) {
        int n = arr.length;
        if (n < 2) {
            System.out.println("No such pair exists");
            return;
        }

        long totalSum = 0;
        for (int i = 0; i < n; i++) {
            totalSum += arr[i];
        }

        if (totalSum % 2 != 0) {
            System.out.println("No such pair exists");
            return;
        }

        long target = totalSum / 2;
        mergeSort(arr, 0, n - 1);

        int left = 0;
        int right = n - 1;
        while (left < right) {
            long sum = (long) arr[left] + arr[right];
            if (sum == target) {
                System.out.println("Output: " + arr[left] + ", " + arr[right]);
                return;
            } else if (sum < target) {
                left++;
            } else {
                right--;
            }
        }

        System.out.println("No such pair exists");
    }

    public static void main(String[] args) {
        int[] arr = {4, 8, 1, 2, 16, 15};
        findPair(arr);
    }
}`,
    expectedConsoleOutput: `Output: 8, 15`,
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n) for Merge Sort auxiliary arrays',
    approach: 'Parity check + Merge Sort + Two-Pointer search for totalSum / 2',
    dataStructure: 'Integer Array',
    notes: 'For [4, 8, 1, 2, 16, 15], total sum is 46, half is 23, and 8 + 15 = 23 while 4 + 1 + 2 + 16 = 23.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Array of integers (comma-separated)', placeholder: '4, 8, 1, 2, 16, 15', defaultValue: '4, 8, 1, 2, 16, 15' },
    ],
    runnerPresets: [
      { label: 'Sheet Sample', values: { arr: '4, 8, 1, 2, 16, 15' } },
      { label: 'No Valid Pair (Odd Sum)', values: { arr: '1, 2, 3, 5' } },
    ],
  },
  {
    id: 's1-q5',
    sheetNumber: 1,
    questionNumber: 5,
    title: 'Count Number of Valid Triangles From Array Edges',
    fileName: 'Lab1_Q5_CountTriangles.java',
    className: 'Lab1_Q5_CountTriangles',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Given an array of positive integers representing the edges of a triangle. Find the number of triangles that can be formed from these elements, representing the sides of a triangle. For a triangle, the sum of two edges is always greater than the third edge.',
    samples: [
      { label: 'Sheet Sample', input: '1, 2, 3, 4, 5', output: '3' },
    ],
    algorithm: [
      'If n < 3, return 0.',
      'Sort the array in non-decreasing order using custom Merge Sort.',
      'Initialize count = 0.',
      'Fix the largest side index k from n - 1 down to 2.',
      'Set two pointers i = 0 and j = k - 1.',
      'While i < j: if arr[i] + arr[j] > arr[k], then every pair (i..j-1, j) with arr[k] forms a valid triangle, so add (j - i) to count and decrement j; else increment i.',
      'Return count.',
    ],
    javaCode: `public class Lab1_Q5_CountTriangles {

    private static void mergeSort(int[] arr, int left, int right) {
        if (left >= right) {
            return;
        }
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }

    private static void merge(int[] arr, int left, int mid, int right) {
        int n1 = mid - left + 1;
        int n2 = right - mid;
        int[] L = new int[n1];
        int[] R = new int[n2];

        for (int i = 0; i < n1; i++) L[i] = arr[left + i];
        for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

        int i = 0, j = 0, k = left;
        while (i < n1 && j < n2) {
            if (L[i] <= R[j]) arr[k++] = L[i++];
            else arr[k++] = R[j++];
        }
        while (i < n1) arr[k++] = L[i++];
        while (j < n2) arr[k++] = R[j++];
    }

    public static int countTriangles(int[] arr) {
        int n = arr.length;
        if (n < 3) {
            return 0;
        }

        mergeSort(arr, 0, n - 1);
        int count = 0;

        for (int k = n - 1; k >= 2; k--) {
            int i = 0;
            int j = k - 1;
            while (i < j) {
                if ((long) arr[i] + arr[j] > arr[k]) {
                    count += (j - i);
                    j--;
                } else {
                    i++;
                }
            }
        }
        return count;
    }

    public static void main(String[] args) {
        int[] edges = {1, 2, 3, 4, 5};
        System.out.println("Output: " + countTriangles(edges));
    }
}`,
    expectedConsoleOutput: `Output: 3`,
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n) for Merge Sort auxiliary arrays',
    approach: 'Sort + fixed largest side with two pointers',
    dataStructure: 'Integer Array',
    notes: 'For [1, 2, 3, 4, 5], the 3 valid triangles are (2, 3, 4), (2, 4, 5), and (3, 4, 5).',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Positive edge lengths (comma-separated)', placeholder: '1, 2, 3, 4, 5', defaultValue: '1, 2, 3, 4, 5' },
    ],
    runnerPresets: [
      { label: 'Sheet Sample', values: { arr: '1, 2, 3, 4, 5' } },
      { label: 'Larger Set', values: { arr: '4, 6, 3, 7' } },
    ],
  },
];
