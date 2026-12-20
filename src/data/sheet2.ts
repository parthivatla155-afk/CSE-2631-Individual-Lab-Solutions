import { Problem } from './types';

export const SHEET_2_PROBLEMS: Problem[] = [
  {
    id: 's2-q1',
    sheetNumber: 2,
    questionNumber: 1,
    title: 'Find the Missing Number in Range 1 to n',
    fileName: 'Lab2_Q1_MissingNumber.java',
    className: 'Lab2_Q1_MissingNumber',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Find the missing number in an array. Problem: In a given list of n-1 elements, which are in the range of 1 to n. There are no duplicates in the array. One of the integers is missing. Find the missing element.',
    samples: [
      { label: 'Example 1', input: '1, 2, 4, 5, 6 (n = 6)', output: 'Missing element: 3' },
      { label: 'Example 2', input: '3, 1, 5, 2 (n = 5)', output: 'Missing element: 4' },
    ],
    algorithm: [
      'Compute n = arr.length + 1.',
      'Initialize xorAll = 0 and xorArr = 0.',
      'XOR every integer from 1 to n into xorAll.',
      'XOR every element of arr into xorArr.',
      'Return xorAll ^ xorArr (all present numbers cancel out, leaving only the missing number).',
    ],
    javaCode: `public class Lab2_Q1_MissingNumber {

    public static int findMissing(int[] arr) {
        int n = arr.length + 1;
        int xorAll = 0;
        int xorArr = 0;

        for (int i = 1; i <= n; i++) {
            xorAll ^= i;
        }

        for (int i = 0; i < arr.length; i++) {
            xorArr ^= arr[i];
        }

        return xorAll ^ xorArr;
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 4, 5, 6};
        System.out.println("Missing element: " + findMissing(arr));
    }
}`,
    expectedConsoleOutput: `Missing element: 3`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    approach: 'Bitwise XOR cancellation (immune to integer overflow)',
    dataStructure: 'Integer Array',
    notes: 'Using XOR avoids the overflow risk of n * (n + 1) / 2 when n is large. Both methods run in O(n) time and O(1) space.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'n - 1 distinct numbers from 1..n (comma-separated)', placeholder: '1, 2, 4, 5, 6', defaultValue: '1, 2, 4, 5, 6' },
    ],
    runnerPresets: [
      { label: 'Example 1 (n = 6)', values: { arr: '1, 2, 4, 5, 6' } },
      { label: 'Example 2 (n = 5)', values: { arr: '3, 1, 5, 2' } },
    ],
  },
  {
    id: 's2-q2',
    sheetNumber: 2,
    questionNumber: 2,
    title: 'Element Pairs With Minimum and Maximum Difference',
    fileName: 'Lab2_Q2_MinMaxDifferencePair.java',
    className: 'Lab2_Q2_MinMaxDifferencePair',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Given an array of integers, find the element pair with minimum difference and maximum difference.',
    samples: [
      {
        label: 'Example',
        input: '12, 3, 19, 7, 1, 14',
        output: 'Min difference pair: (1, 3) with diff = 2 | Max difference pair: (1, 19) with diff = 18',
      },
    ],
    algorithm: [
      'Ensure the array has at least 2 elements.',
      'Sort the array in non-decreasing order using custom Merge Sort.',
      'The maximum difference pair is always the first and last elements: (arr[0], arr[n - 1]) with diff = arr[n - 1] - arr[0].',
      'Initialize minDiff = arr[1] - arr[0], minA = arr[0], minB = arr[1].',
      'Scan adjacent elements for i = 1 to n - 2; if arr[i + 1] - arr[i] < minDiff, update minDiff, minA, and minB.',
      'Print both pairs and their differences.',
    ],
    javaCode: `public class Lab2_Q2_MinMaxDifferencePair {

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

    public static void findMinMaxPairs(int[] arr) {
        int n = arr.length;
        if (n < 2) {
            System.out.println("Need at least two elements.");
            return;
        }

        mergeSort(arr, 0, n - 1);

        int maxA = arr[0];
        int maxB = arr[n - 1];
        int maxDiff = maxB - maxA;

        int minDiff = arr[1] - arr[0];
        int minA = arr[0];
        int minB = arr[1];

        for (int i = 1; i < n - 1; i++) {
            int diff = arr[i + 1] - arr[i];
            if (diff < minDiff) {
                minDiff = diff;
                minA = arr[i];
                minB = arr[i + 1];
            }
        }

        System.out.println("Minimum difference pair: (" + minA + ", " + minB + ") -> diff = " + minDiff);
        System.out.println("Maximum difference pair: (" + maxA + ", " + maxB + ") -> diff = " + maxDiff);
    }

    public static void main(String[] args) {
        int[] arr = {12, 3, 19, 7, 1, 14};
        findMinMaxPairs(arr);
    }
}`,
    expectedConsoleOutput: `Minimum difference pair: (1, 3) -> diff = 2
Maximum difference pair: (1, 19) -> diff = 18`,
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n) for Merge Sort auxiliary arrays',
    approach: 'Sort first, then check adjacent pairs for minimum and endpoints for maximum',
    dataStructure: 'Integer Array',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Array of integers (comma-separated)', placeholder: '12, 3, 19, 7, 1, 14', defaultValue: '12, 3, 19, 7, 1, 14' },
    ],
    runnerPresets: [
      { label: 'Example 1', values: { arr: '12, 3, 19, 7, 1, 14' } },
      { label: 'With Negatives', values: { arr: '-10, 4, 2, 15, -8' } },
    ],
  },
  {
    id: 's2-q3',
    sheetNumber: 2,
    questionNumber: 3,
    title: 'Find Element Appearing Maximum Number of Times',
    fileName: 'Lab2_Q3_MaxFrequencyElement.java',
    className: 'Lab2_Q3_MaxFrequencyElement',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Given a list of n numbers, find the element which appears maximum number of times.',
    samples: [
      {
        label: 'Example',
        input: '2, 4, 2, 6, 3, 2, 4, 4, 2',
        output: 'Most frequent element: 2 (frequency: 4)',
      },
    ],
    algorithm: [
      'Sort the array in non-decreasing order using custom Merge Sort (so equal elements are grouped consecutively without HashMap).',
      'Initialize bestElement = arr[0], maxCount = 1, currentCount = 1.',
      'For i = 1 to n - 1: if arr[i] == arr[i - 1], increment currentCount; else reset currentCount = 1.',
      'If currentCount > maxCount, update maxCount = currentCount and bestElement = arr[i].',
      'Print bestElement and maxCount.',
    ],
    javaCode: `public class Lab2_Q3_MaxFrequencyElement {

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

    public static void findMostFrequent(int[] arr) {
        int n = arr.length;
        if (n == 0) {
            System.out.println("Array is empty.");
            return;
        }

        mergeSort(arr, 0, n - 1);

        int bestElement = arr[0];
        int maxCount = 1;
        int currentCount = 1;

        for (int i = 1; i < n; i++) {
            if (arr[i] == arr[i - 1]) {
                currentCount++;
            } else {
                currentCount = 1;
            }

            if (currentCount > maxCount) {
                maxCount = currentCount;
                bestElement = arr[i];
            }
        }

        System.out.println("Most frequent element: " + bestElement + " (frequency: " + maxCount + ")");
    }

    public static void main(String[] args) {
        int[] arr = {2, 4, 2, 6, 3, 2, 4, 4, 2};
        findMostFrequent(arr);
    }
}`,
    expectedConsoleOutput: `Most frequent element: 2 (frequency: 4)`,
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n) for Merge Sort auxiliary arrays',
    approach: 'Sort + linear run-length counting (no HashMap needed)',
    dataStructure: 'Integer Array',
    notes: 'Works for negative integers and arbitrarily large values without relying on HashMap or frequency array bounds.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Array of integers (comma-separated)', placeholder: '2, 4, 2, 6, 3, 2, 4, 4, 2', defaultValue: '2, 4, 2, 6, 3, 2, 4, 4, 2' },
    ],
    runnerPresets: [
      { label: 'Example 1', values: { arr: '2, 4, 2, 6, 3, 2, 4, 4, 2' } },
      { label: 'With Negatives', values: { arr: '-3, 5, -3, 2, 5, -3, 1' } },
    ],
  },
  {
    id: 's2-q4',
    sheetNumber: 2,
    questionNumber: 4,
    title: 'Sum of Distinct Elements in an Array',
    fileName: 'Lab2_Q4_SumDistinctElements.java',
    className: 'Lab2_Q4_SumDistinctElements',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Given an array of size N. The elements in the array may be repeated. You need to find the sum of distinct elements of the array. If there is some value repeated then they should be added once.',
    samples: [
      { label: 'Sheet Sample', input: 'A = [1, 2, 3, 1, 1, 4, 5, 6, 5]', output: 'Sum= 21' },
    ],
    algorithm: [
      'If the array is empty, return 0.',
      'Sort the array using custom Merge Sort so duplicates are adjacent.',
      'Initialize sum = arr[0].',
      'Traverse i from 1 to n - 1: if arr[i] != arr[i - 1], add arr[i] to sum.',
      'Print "Sum= " followed by sum.',
    ],
    javaCode: `public class Lab2_Q4_SumDistinctElements {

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

    public static long sumDistinct(int[] arr) {
        if (arr.length == 0) {
            return 0;
        }

        mergeSort(arr, 0, arr.length - 1);
        long sum = arr[0];

        for (int i = 1; i < arr.length; i++) {
            if (arr[i] != arr[i - 1]) {
                sum += arr[i];
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 1, 1, 4, 5, 6, 5};
        System.out.println("Sum= " + sumDistinct(arr));
    }
}`,
    expectedConsoleOutput: `Sum= 21`,
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n) for Merge Sort auxiliary arrays',
    approach: 'Sort + accumulate unique adjacent runs (no HashSet)',
    dataStructure: 'Integer Array',
    notes: 'Distinct elements of [1, 2, 3, 1, 1, 4, 5, 6, 5] are {1, 2, 3, 4, 5, 6}, whose sum is 21.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Array A (comma-separated)', placeholder: '1, 2, 3, 1, 1, 4, 5, 6, 5', defaultValue: '1, 2, 3, 1, 1, 4, 5, 6, 5' },
    ],
    runnerPresets: [
      { label: 'Sheet Sample', values: { arr: '1, 2, 3, 1, 1, 4, 5, 6, 5' } },
      { label: 'All Duplicates', values: { arr: '7, 7, 7, 7' } },
    ],
  },
];
