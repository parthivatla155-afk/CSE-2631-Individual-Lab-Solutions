import { Problem } from './types';

export const SHEET_4_PROBLEMS: Problem[] = [
  {
    id: 's4-q1',
    sheetNumber: 4,
    questionNumber: 1,
    title: 'Create a Sorted Singly Linked List (Ascending)',
    fileName: 'Lab4_Q1_SortedSinglyLinkedList.java',
    className: 'Lab4_Q1_SortedSinglyLinkedList',
    courseOutcome: 'CO3',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Given a list of integers. Create a linked list such that the linked list will be sorted in ascending order. Display the linked list after considering all the integers in the list. Use a Singly Linked List.',
    samples: [
      {
        label: 'Example',
        input: 'Input list: 34, 12, 56, 7, 23, 19',
        output: 'Sorted Singly Linked List: 7 -> 12 -> 19 -> 23 -> 34 -> 56 -> null',
      },
    ],
    algorithm: [
      'Define a Node class with fields int data and Node next.',
      'Start with head = null.',
      'For each integer value in the input list, call insertSorted(value):',
      '    Create newNode = new Node(value).',
      '    If head == null or value < head.data, insert at the front (newNode.next = head; head = newNode).',
      '    Otherwise walk pointer curr from head while curr.next != null and curr.next.data <= value.',
      '    Link newNode after curr (newNode.next = curr.next; curr.next = newNode).',
      'Traverse from head to null and print each node value.',
    ],
    javaCode: `public class Lab4_Q1_SortedSinglyLinkedList {

    static class Node {
        int data;
        Node next;

        Node(int data) {
            this.data = data;
            this.next = null;
        }
    }

    private Node head;

    public void insertSorted(int value) {
        Node newNode = new Node(value);

        if (head == null || value < head.data) {
            newNode.next = head;
            head = newNode;
            return;
        }

        Node current = head;
        while (current.next != null && current.next.data <= value) {
            current = current.next;
        }

        newNode.next = current.next;
        current.next = newNode;
    }

    public void display() {
        Node current = head;
        while (current != null) {
            System.out.print(current.data + " -> ");
            current = current.next;
        }
        System.out.println("null");
    }

    public static void main(String[] args) {
        int[] values = {34, 12, 56, 7, 23, 19};
        Lab4_Q1_SortedSinglyLinkedList list = new Lab4_Q1_SortedSinglyLinkedList();

        for (int i = 0; i < values.length; i++) {
            list.insertSorted(values[i]);
        }

        System.out.print("Sorted Singly Linked List: ");
        list.display();
    }
}`,
    expectedConsoleOutput: `Sorted Singly Linked List: 7 -> 12 -> 19 -> 23 -> 34 -> 56 -> null`,
    timeComplexity: 'O(n²) total to insert n elements in sorted order (O(n) per insertion)',
    spaceComplexity: 'O(n) for n linked list nodes',
    approach: 'Sorted insertion maintaining ascending invariant on every node addition',
    dataStructure: 'Singly Linked List (custom Node)',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Integers to insert (comma-separated)', placeholder: '34, 12, 56, 7, 23, 19', defaultValue: '34, 12, 56, 7, 23, 19' },
    ],
    runnerPresets: [
      { label: 'Example 1', values: { arr: '34, 12, 56, 7, 23, 19' } },
      { label: 'With Duplicates', values: { arr: '5, 2, 5, 1, 9, 2' } },
    ],
  },
  {
    id: 's4-q2',
    sheetNumber: 4,
    questionNumber: 2,
    title: 'Print Singly Linked List in Reverse Order (Recursion)',
    fileName: 'Lab4_Q2_ReversePrintSLLRecursive.java',
    className: 'Lab4_Q2_ReversePrintSLLRecursive',
    courseOutcome: 'CO3',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Print the Singly Linked List content in reverse order. Hint: Use recursion.',
    samples: [
      {
        label: 'Example',
        input: '10 -> 20 -> 30 -> 40 -> 50 -> null',
        output: 'Reverse order: 50 40 30 20 10',
      },
    ],
    algorithm: [
      'Define a Singly Linked List Node class with int data and Node next.',
      'Build the list by appending each input integer at the tail.',
      'Define recursive function printReverse(Node node):',
      '    Base case: if node == null, return immediately.',
      '    Recursive step: call printReverse(node.next) first.',
      '    Post-order action: print node.data after returning from the deeper call.',
      'Invoke printReverse(head) to display values from tail back to head without modifying links.',
    ],
    javaCode: `public class Lab4_Q2_ReversePrintSLLRecursive {

    static class Node {
        int data;
        Node next;

        Node(int data) {
            this.data = data;
            this.next = null;
        }
    }

    private Node head;

    public void append(int value) {
        Node newNode = new Node(value);
        if (head == null) {
            head = newNode;
            return;
        }
        Node current = head;
        while (current.next != null) {
            current = current.next;
        }
        current.next = newNode;
    }

    public void displayForward() {
        Node current = head;
        while (current != null) {
            System.out.print(current.data + " -> ");
            current = current.next;
        }
        System.out.println("null");
    }

    public void printReverse(Node node) {
        if (node == null) {
            return;
        }
        printReverse(node.next);
        System.out.print(node.data + " ");
    }

    public static void main(String[] args) {
        int[] values = {10, 20, 30, 40, 50};
        Lab4_Q2_ReversePrintSLLRecursive list = new Lab4_Q2_ReversePrintSLLRecursive();

        for (int i = 0; i < values.length; i++) {
            list.append(values[i]);
        }

        System.out.print("Original list: ");
        list.displayForward();

        System.out.print("Reverse order: ");
        list.printReverse(list.head);
        System.out.println();
    }
}`,
    expectedConsoleOutput: `Original list: 10 -> 20 -> 30 -> 40 -> 50 -> null
Reverse order: 50 40 30 20 10 `,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n) recursion call stack',
    approach: 'Post-order recursive traversal (head links remain untouched)',
    dataStructure: 'Singly Linked List',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Node values in order (comma-separated)', placeholder: '10, 20, 30, 40, 50', defaultValue: '10, 20, 30, 40, 50' },
    ],
    runnerPresets: [
      { label: 'Example 1', values: { arr: '10, 20, 30, 40, 50' } },
      { label: 'Short List', values: { arr: '3, 7, 1' } },
    ],
  },
  {
    id: 's4-q3',
    sheetNumber: 4,
    questionNumber: 3,
    title: 'Reverse a Doubly Linked List (Iterative)',
    fileName: 'Lab4_Q3_ReverseDoublyLinkedList.java',
    className: 'Lab4_Q3_ReverseDoublyLinkedList',
    courseOutcome: 'CO3',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Reverse the contents of a Doubly Linked List without using recursion.',
    samples: [
      {
        label: 'Example',
        input: '10 <-> 20 <-> 30 <-> 40 <-> 50 <-> null',
        output: '50 <-> 40 <-> 30 <-> 20 <-> 10 <-> null',
      },
    ],
    algorithm: [
      'If head == null or head.next == null, the list is already reversed.',
      'Initialize current = head and temp = null.',
      'While current != null:',
      '    Save temp = current.prev.',
      '    Swap pointers: current.prev = current.next and current.next = temp.',
      '    Move forward along the original list using current = current.prev (which now points to the old next).',
      'After the loop, if temp != null, update head = temp.prev (the former tail node).',
    ],
    javaCode: `public class Lab4_Q3_ReverseDoublyLinkedList {

    static class DNode {
        int data;
        DNode prev;
        DNode next;

        DNode(int data) {
            this.data = data;
            this.prev = null;
            this.next = null;
        }
    }

    private DNode head;

    public void append(int value) {
        DNode newNode = new DNode(value);
        if (head == null) {
            head = newNode;
            return;
        }
        DNode current = head;
        while (current.next != null) {
            current = current.next;
        }
        current.next = newNode;
        newNode.prev = current;
    }

    public void reverseIterative() {
        if (head == null || head.next == null) {
            return;
        }

        DNode current = head;
        DNode temp = null;

        while (current != null) {
            temp = current.prev;
            current.prev = current.next;
            current.next = temp;
            current = current.prev;
        }

        if (temp != null) {
            head = temp.prev;
        }
    }

    public void display() {
        DNode current = head;
        while (current != null) {
            System.out.print(current.data);
            if (current.next != null) {
                System.out.print(" <-> ");
            }
            current = current.next;
        }
        System.out.println(" <-> null");
    }

    public static void main(String[] args) {
        int[] values = {10, 20, 30, 40, 50};
        Lab4_Q3_ReverseDoublyLinkedList list = new Lab4_Q3_ReverseDoublyLinkedList();

        for (int i = 0; i < values.length; i++) {
            list.append(values[i]);
        }

        System.out.print("Original DLL: ");
        list.display();

        list.reverseIterative();

        System.out.print("Reversed DLL: ");
        list.display();
    }
}`,
    expectedConsoleOutput: `Original DLL: 10 <-> 20 <-> 30 <-> 40 <-> 50 <-> null
Reversed DLL: 50 <-> 40 <-> 30 <-> 20 <-> 10 <-> null`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    approach: 'Iterative in-place swap of prev and next pointers on every node',
    dataStructure: 'Doubly Linked List (custom DNode)',
    notes: 'Reverses links completely without recursion or extra node allocation.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Node values in order (comma-separated)', placeholder: '10, 20, 30, 40, 50', defaultValue: '10, 20, 30, 40, 50' },
    ],
    runnerPresets: [
      { label: 'Example 1', values: { arr: '10, 20, 30, 40, 50' } },
      { label: 'Two Nodes', values: { arr: '1, 2' } },
    ],
  },
  {
    id: 's4-q4',
    sheetNumber: 4,
    questionNumber: 4,
    title: 'Convert Undirected Graph Adjacency Matrix to Adjacency List',
    fileName: 'Lab4_Q4_AdjMatrixToAdjList.java',
    className: 'Lab4_Q4_AdjMatrixToAdjList',
    courseOutcome: 'CO3',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Given the adjacency matrix representation of an Undirected graph, construct the adjacency list representation of the graph.',
    samples: [
      {
        label: '4-Vertex Undirected Graph',
        input: '0 1 1 0\n1 0 1 1\n1 1 0 0\n0 1 0 0',
        output: '0 -> 1 -> 2\n1 -> 0 -> 2 -> 3\n2 -> 0 -> 1\n3 -> 1',
      },
    ],
    algorithm: [
      'Let V be the number of vertices (number of rows in the adjacency matrix).',
      'Allocate an array of linked-list head pointers: Node[] adjList = new Node[V].',
      'For each row u from 0 to V - 1:',
      '    For each column v from 0 to V - 1:',
      '        If matrix[u][v] != 0, append vertex v to the linked list at adjList[u].',
      'Traverse each adjList[u] from head to null and print its neighbors.',
    ],
    javaCode: `public class Lab4_Q4_AdjMatrixToAdjList {

    static class AdjNode {
        int vertex;
        AdjNode next;

        AdjNode(int vertex) {
            this.vertex = vertex;
            this.next = null;
        }
    }

    private static void appendNeighbor(AdjNode[] adjList, int u, int v) {
        AdjNode newNode = new AdjNode(v);
        if (adjList[u] == null) {
            adjList[u] = newNode;
            return;
        }
        AdjNode current = adjList[u];
        while (current.next != null) {
            current = current.next;
        }
        current.next = newNode;
    }

    public static AdjNode[] convertMatrixToList(int[][] matrix) {
        int vertices = matrix.length;
        AdjNode[] adjList = new AdjNode[vertices];

        for (int u = 0; u < vertices; u++) {
            for (int v = 0; v < vertices; v++) {
                if (matrix[u][v] != 0) {
                    appendNeighbor(adjList, u, v);
                }
            }
        }
        return adjList;
    }

    public static void printAdjList(AdjNode[] adjList) {
        for (int u = 0; u < adjList.length; u++) {
            System.out.print(u + ": ");
            AdjNode current = adjList[u];
            if (current == null) {
                System.out.println("(none)");
                continue;
            }
            while (current != null) {
                System.out.print(current.vertex);
                if (current.next != null) {
                    System.out.print(" -> ");
                }
                current = current.next;
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        int[][] matrix = {
            {0, 1, 1, 0},
            {1, 0, 1, 1},
            {1, 1, 0, 0},
            {0, 1, 0, 0}
        };

        AdjNode[] adjList = convertMatrixToList(matrix);
        System.out.println("Adjacency List Representation:");
        printAdjList(adjList);
    }
}`,
    expectedConsoleOutput: `Adjacency List Representation:
0: 1 -> 2
1: 0 -> 2 -> 3
2: 0 -> 1
3: 1`,
    timeComplexity: 'O(V²) to scan the matrix (or O(V² + V*E) with tail append; O(V²) with tail pointer)',
    spaceComplexity: 'O(V + E) for the adjacency list',
    approach: 'Custom linked-list adjacency list built directly from the V×V matrix (zero ArrayList/LinkedList)',
    dataStructure: 'Array of Singly Linked Lists',
    noJavaCollections: true,
    runnerFields: [
      {
        key: 'matrix',
        label: 'Adjacency matrix (one row per line, space- or comma-separated)',
        placeholder: '0 1 1 0\n1 0 1 1\n1 1 0 0\n0 1 0 0',
        defaultValue: '0 1 1 0\n1 0 1 1\n1 1 0 0\n0 1 0 0',
        type: 'textarea',
      },
    ],
    runnerPresets: [
      { label: '4-Vertex Graph', values: { matrix: '0 1 1 0\n1 0 1 1\n1 1 0 0\n0 1 0 0' } },
      { label: 'Complete K4', values: { matrix: '0 1 1 1\n1 0 1 1\n1 1 0 1\n1 1 1 0' } },
    ],
  },
  {
    id: 's4-q5',
    sheetNumber: 4,
    questionNumber: 5,
    title: 'Add Edges to an Undirected Graph Adjacency List',
    fileName: 'Lab4_Q5_AddEdgeAdjList.java',
    className: 'Lab4_Q5_AddEdgeAdjList',
    courseOutcome: 'CO3',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Write a method to add edges to a graph, considering the given adjacency list representation of the graph. Note: It is an extension to Que-4.',
    samples: [
      {
        label: 'Add Edge (2, 3) & (0, 3)',
        input: 'Base graph: (0,1), (0,2), (1,2), (1,3) | New edges: (2,3), (0,3)',
        output: '0: 1 -> 2 -> 3\n1: 0 -> 2 -> 3\n2: 0 -> 1 -> 3\n3: 1 -> 2 -> 0',
      },
    ],
    algorithm: [
      'Construct the standalone Graph class holding vertices count V and custom Node[] adjList.',
      'In addEdge(u, v):',
      '    Validate that 0 <= u < V and 0 <= v < V.',
      '    Check if v is already present in adjList[u] to prevent duplicate parallel edges.',
      '    Append v to adjList[u].',
      '    If u != v (not a self-loop), append u to adjList[v] so the undirected edge is symmetric.',
      'Print the adjacency list before and after adding the new edges.',
    ],
    javaCode: `public class Lab4_Q5_AddEdgeAdjList {

    static class AdjNode {
        int vertex;
        AdjNode next;

        AdjNode(int vertex) {
            this.vertex = vertex;
            this.next = null;
        }
    }

    private int vertices;
    private AdjNode[] adjList;

    public Lab4_Q5_AddEdgeAdjList(int[][] matrix) {
        this.vertices = matrix.length;
        this.adjList = new AdjNode[vertices];

        for (int u = 0; u < vertices; u++) {
            for (int v = 0; v < vertices; v++) {
                if (matrix[u][v] != 0) {
                    appendIfAbsent(u, v);
                }
            }
        }
    }

    private void appendIfAbsent(int u, int v) {
        AdjNode newNode = new AdjNode(v);
        if (adjList[u] == null) {
            adjList[u] = newNode;
            return;
        }
        AdjNode current = adjList[u];
        while (true) {
            if (current.vertex == v) {
                return; // edge already exists
            }
            if (current.next == null) {
                break;
            }
            current = current.next;
        }
        current.next = newNode;
    }

    public void addEdge(int u, int v) {
        if (u < 0 || u >= vertices || v < 0 || v >= vertices) {
            System.out.println("Invalid edge (" + u + ", " + v + "): vertex out of bounds.");
            return;
        }

        appendIfAbsent(u, v);
        if (u != v) {
            appendIfAbsent(v, u);
        }
        System.out.println("Added undirected edge: (" + u + ", " + v + ")");
    }

    public void printAdjList() {
        for (int u = 0; u < vertices; u++) {
            System.out.print(u + ": ");
            AdjNode current = adjList[u];
            if (current == null) {
                System.out.println("(none)");
                continue;
            }
            while (current != null) {
                System.out.print(current.vertex);
                if (current.next != null) {
                    System.out.print(" -> ");
                }
                current = current.next;
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        int[][] initialMatrix = {
            {0, 1, 1, 0},
            {1, 0, 1, 1},
            {1, 1, 0, 0},
            {0, 1, 0, 0}
        };

        Lab4_Q5_AddEdgeAdjList graph = new Lab4_Q5_AddEdgeAdjList(initialMatrix);

        System.out.println("Initial Adjacency List:");
        graph.printAdjList();

        System.out.println();
        graph.addEdge(2, 3);
        graph.addEdge(0, 3);

        System.out.println();
        System.out.println("Updated Adjacency List:");
        graph.printAdjList();
    }
}`,
    expectedConsoleOutput: `Initial Adjacency List:
0: 1 -> 2
1: 0 -> 2 -> 3
2: 0 -> 1
3: 1

Added undirected edge: (2, 3)
Added undirected edge: (0, 3)

Updated Adjacency List:
0: 1 -> 2 -> 3
1: 0 -> 2 -> 3
2: 0 -> 1 -> 3
3: 1 -> 2 -> 0`,
    timeComplexity: 'O(deg(u) + deg(v)) per addEdge (due to duplicate check)',
    spaceComplexity: 'O(1) extra space per new undirected edge (2 nodes)',
    approach: 'Standalone adjacency list graph with bounds-checked, duplicate-safe addEdge(u, v)',
    dataStructure: 'Array of Singly Linked Lists',
    notes: 'Completely standalone file — includes its own AdjNode and matrix-to-list constructor so it compiles and runs independently without needing Lab4_Q4.',
    noJavaCollections: true,
    runnerFields: [
      {
        key: 'matrix',
        label: 'Initial adjacency matrix',
        placeholder: '0 1 1 0\n1 0 1 1\n1 1 0 0\n0 1 0 0',
        defaultValue: '0 1 1 0\n1 0 1 1\n1 1 0 0\n0 1 0 0',
        type: 'textarea',
      },
      {
        key: 'edges',
        label: 'New edges to add (one "u v" pair per line)',
        placeholder: '2 3\n0 3',
        defaultValue: '2 3\n0 3',
        type: 'textarea',
      },
    ],
    runnerPresets: [
      { label: 'Add (2,3) & (0,3)', values: { matrix: '0 1 1 0\n1 0 1 1\n1 1 0 0\n0 1 0 0', edges: '2 3\n0 3' } },
      { label: 'Try Duplicate (0,1)', values: { matrix: '0 1 1 0\n1 0 1 1\n1 1 0 0\n0 1 0 0', edges: '0 1\n2 3' } },
    ],
  },
];
