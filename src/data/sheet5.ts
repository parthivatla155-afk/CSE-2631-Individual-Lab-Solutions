import { Problem } from './types';

export const SHEET_5_PROBLEMS: Problem[] = [
  {
    id: 's5-q1',
    sheetNumber: 5,
    questionNumber: 1,
    title: 'Implement Stack of Integers Using Linked List',
    fileName: 'Lab5_Q1_StackUsingLinkedList.java',
    className: 'Lab5_Q1_StackUsingLinkedList',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Write a program to implement a stack of integers using linked list. (NOTE: All problems on this sheet must be implemented without Java Collection.)',
    samples: [
      {
        label: 'Example Operations',
        input: 'push(10), push(20), push(30), peek(), pop(), display()',
        output: 'Stack [TOP -> bottom]: [30, 20, 10] | Peek: 30 | Popped: 30 | Stack: [20, 10]',
      },
    ],
    algorithm: [
      'Define a Node class with int data and Node next.',
      'Maintain a top pointer (initially null) and integer size (initially 0).',
      'push(val): create newNode, set newNode.next = top, update top = newNode, increment size.',
      'pop(): if top == null throw/report underflow; save val = top.data, move top = top.next, decrement size, return val.',
      'peek(): if top == null report empty; else return top.data.',
      'isEmpty(): return top == null.',
      'display(): traverse from top to null printing each element.',
    ],
    javaCode: `public class Lab5_Q1_StackUsingLinkedList {

    static class Node {
        int data;
        Node next;

        Node(int data) {
            this.data = data;
            this.next = null;
        }
    }

    private Node top;
    private int size;

    public Lab5_Q1_StackUsingLinkedList() {
        this.top = null;
        this.size = 0;
    }

    public boolean isEmpty() {
        return top == null;
    }

    public int size() {
        return size;
    }

    public void push(int value) {
        Node newNode = new Node(value);
        newNode.next = top;
        top = newNode;
        size++;
    }

    public int pop() {
        if (isEmpty()) {
            throw new IllegalStateException("Stack Underflow: stack is empty.");
        }
        int value = top.data;
        top = top.next;
        size--;
        return value;
    }

    public int peek() {
        if (isEmpty()) {
            throw new IllegalStateException("Stack is empty.");
        }
        return top.data;
    }

    public void display() {
        System.out.print("[");
        Node current = top;
        while (current != null) {
            System.out.print(current.data);
            if (current.next != null) {
                System.out.print(", ");
            }
            current = current.next;
        }
        System.out.println("]");
    }

    public static void main(String[] args) {
        Lab5_Q1_StackUsingLinkedList stack = new Lab5_Q1_StackUsingLinkedList();
        stack.push(10);
        stack.push(20);
        stack.push(30);

        System.out.print("Stack [TOP -> bottom]: ");
        stack.display();
        System.out.println("Peek: " + stack.peek());
        System.out.println("Popped: " + stack.pop());
        System.out.print("After pop [TOP -> bottom]: ");
        stack.display();
        System.out.println("Size: " + stack.size());
    }
}`,
    expectedConsoleOutput: `Stack [TOP -> bottom]: [30, 20, 10]
Peek: 30
Popped: 30
After pop [TOP -> bottom]: [20, 10]
Size: 2`,
    timeComplexity: 'O(1) for push, pop, peek, isEmpty, size; O(n) for display',
    spaceComplexity: 'O(n) for n stack elements',
    approach: 'Custom singly linked list where head serves as TOP of stack',
    dataStructure: 'Singly Linked List Stack (no Java Collections)',
    notes: 'Implemented purely with a custom Node class and pointer updates — zero java.util imports.',
    noJavaCollections: true,
    runnerFields: [
      {
        key: 'ops',
        label: 'Operations (one per line: push X, pop, peek)',
        placeholder: 'push 10\npush 20\npush 30\npeek\npop',
        defaultValue: 'push 10\npush 20\npush 30\npeek\npop',
        type: 'textarea',
      },
    ],
    runnerPresets: [
      { label: 'Default Sequence', values: { ops: 'push 10\npush 20\npush 30\npeek\npop' } },
      { label: 'Test Underflow', values: { ops: 'push 5\npop\npop' } },
    ],
  },
  {
    id: 's5-q2',
    sheetNumber: 5,
    questionNumber: 2,
    title: 'Reverse the Elements in a Linked-List Stack',
    fileName: 'Lab5_Q2_ReverseStack.java',
    className: 'Lab5_Q2_ReverseStack',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Extend the program in Q-1 (sheet prints "Q-2") and define a method to reverse the elements in the stack. (NOTE: Implemented without Java Collection.)',
    samples: [
      {
        label: 'Sheet Sample',
        input: 'Let the stack content = [1, 2, 3, 4]',
        output: 'Content of stack after reversal = [4, 3, 2, 1]',
      },
    ],
    algorithm: [
      'Represent the stack using a singly linked list with pointer top (leftmost element is TOP).',
      'To build [1, 2, 3, 4] with 1 at TOP, push 4, then 3, then 2, then 1.',
      'In reverse(): initialize prev = null, current = top, next = null.',
      'While current != null:',
      '    Save next = current.next.',
      '    Reverse link: current.next = prev.',
      '    Advance prev = current and current = next.',
      'Set top = prev. The stack is now [4, 3, 2, 1].',
    ],
    javaCode: `public class Lab5_Q2_ReverseStack {

    static class Node {
        int data;
        Node next;

        Node(int data) {
            this.data = data;
            this.next = null;
        }
    }

    private Node top;

    public void push(int value) {
        Node newNode = new Node(value);
        newNode.next = top;
        top = newNode;
    }

    public int pop() {
        if (top == null) {
            throw new IllegalStateException("Stack Underflow");
        }
        int value = top.data;
        top = top.next;
        return value;
    }

    public void reverse() {
        Node prev = null;
        Node current = top;
        Node next = null;

        while (current != null) {
            next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }

        top = prev;
    }

    public void display() {
        System.out.print("[");
        Node current = top;
        while (current != null) {
            System.out.print(current.data);
            if (current.next != null) {
                System.out.print(", ");
            }
            current = current.next;
        }
        System.out.println("]");
    }

    public static void main(String[] args) {
        // Build stack = [1, 2, 3, 4] where 1 (leftmost) is TOP
        Lab5_Q2_ReverseStack stack = new Lab5_Q2_ReverseStack();
        int[] initialTopToBottom = {1, 2, 3, 4};
        for (int i = initialTopToBottom.length - 1; i >= 0; i--) {
            stack.push(initialTopToBottom[i]);
        }

        System.out.print("Stack content = ");
        stack.display();

        stack.reverse();

        System.out.print("Content of stack after reversal = ");
        stack.display();
    }
}`,
    expectedConsoleOutput: `Stack content = [1, 2, 3, 4]
Content of stack after reversal = [4, 3, 2, 1]`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) in-place pointer reversal',
    approach: 'Three-pointer iterative linked-list reversal directly on the stack nodes',
    dataStructure: 'Singly Linked List Stack (no Java Collections)',
    notes: 'The printed sheet has a small typo saying "Extend the program in Q-2" — it refers to Q-1. This file is completely standalone.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Stack content [TOP -> bottom] (comma-separated)', placeholder: '1, 2, 3, 4', defaultValue: '1, 2, 3, 4' },
    ],
    runnerPresets: [
      { label: 'Sheet Sample', values: { arr: '1, 2, 3, 4' } },
      { label: 'Five Elements', values: { arr: '9, 7, 5, 3, 1' } },
    ],
  },
  {
    id: 's5-q3',
    sheetNumber: 5,
    questionNumber: 3,
    title: 'Insert an Element at the Bottom of a Linked-List Stack',
    fileName: 'Lab5_Q3_InsertAtBottom.java',
    className: 'Lab5_Q3_InsertAtBottom',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Extend the program in Q-1 (sheet prints "Q-2") and define a method to insert an element at the bottom of the stack. Note: Left most is TOP of stack. (Implemented without Java Collection.)',
    samples: [
      {
        label: 'Sheet Sample',
        input: 'Stack = [4, 2, 1, 5] (4 is TOP) | New element: 7',
        output: 'Content of stack after insertion = [4, 2, 1, 5, 7]',
      },
    ],
    algorithm: [
      'Define recursive method insertAtBottom(int value):',
      '    Base case: if isEmpty(), call push(value) and return.',
      '    Pop the current top element and store it in local variable popped.',
      '    Recursively call insertAtBottom(value).',
      '    Push popped back onto the stack.',
      'This places the new element below all existing elements while preserving the exact order above it.',
    ],
    javaCode: `public class Lab5_Q3_InsertAtBottom {

    static class Node {
        int data;
        Node next;

        Node(int data) {
            this.data = data;
            this.next = null;
        }
    }

    private Node top;

    public boolean isEmpty() {
        return top == null;
    }

    public void push(int value) {
        Node newNode = new Node(value);
        newNode.next = top;
        top = newNode;
    }

    public int pop() {
        if (isEmpty()) {
            throw new IllegalStateException("Stack Underflow");
        }
        int value = top.data;
        top = top.next;
        return value;
    }

    public void insertAtBottom(int value) {
        if (isEmpty()) {
            push(value);
            return;
        }
        int popped = pop();
        insertAtBottom(value);
        push(popped);
    }

    public void display() {
        System.out.print("[");
        Node current = top;
        while (current != null) {
            System.out.print(current.data);
            if (current.next != null) {
                System.out.print(", ");
            }
            current = current.next;
        }
        System.out.println("]");
    }

    public static void main(String[] args) {
        // Build stack = [4, 2, 1, 5] where 4 (leftmost) is TOP
        Lab5_Q3_InsertAtBottom stack = new Lab5_Q3_InsertAtBottom();
        int[] initialTopToBottom = {4, 2, 1, 5};
        for (int i = initialTopToBottom.length - 1; i >= 0; i--) {
            stack.push(initialTopToBottom[i]);
        }

        int newElement = 7;
        System.out.print("Original stack = ");
        stack.display();

        stack.insertAtBottom(newElement);

        System.out.print("Content of stack after insertion = ");
        stack.display();
    }
}`,
    expectedConsoleOutput: `Original stack = [4, 2, 1, 5]
Content of stack after insertion = [4, 2, 1, 5, 7]`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n) recursion stack',
    approach: 'Pure stack ADT recursion using only push, pop, and isEmpty',
    dataStructure: 'Singly Linked List Stack (no Java Collections)',
    notes: 'The printed sheet says "Extend the program in Q-2" — it refers to Q-1. This solution is standalone and uses zero Java Collections.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Stack [TOP -> bottom] (comma-separated)', placeholder: '4, 2, 1, 5', defaultValue: '4, 2, 1, 5' },
      { key: 'val', label: 'New element to insert at bottom', placeholder: '7', defaultValue: '7', type: 'number' },
    ],
    runnerPresets: [
      { label: 'Sheet Sample (insert 7)', values: { arr: '4, 2, 1, 5', val: '7' } },
      { label: 'Insert 99', values: { arr: '10, 20, 30', val: '99' } },
    ],
  },
  {
    id: 's5-q4',
    sheetNumber: 5,
    questionNumber: 4,
    title: 'Stack With Elements Pushed in Sorted Order',
    fileName: 'Lab5_Q4_SortedPushStack.java',
    className: 'Lab5_Q4_SortedPushStack',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Write a program to implement a stack where elements are pushed on to the stack in sorted order. The expected order of elements in the stack: "highest element is at the top and lowest at the bottom".',
    samples: [
      {
        label: 'Sheet Sample',
        input: 'Sequence of elements: 4, 2, 1, 3',
        output: 'Stack content = [4, 3, 2, 1] {Note: Left most is TOP of stack}',
      },
    ],
    algorithm: [
      'Maintain a linked-list stack where top holds the largest value.',
      'Define recursive sortedPush(int value):',
      '    If isEmpty() or value >= peek(), call push(value) and return.',
      '    Otherwise pop the top element into temp.',
      '    Recursively call sortedPush(value).',
      '    Push temp back on top.',
      'Call sortedPush for each input integer in sequence.',
    ],
    javaCode: `public class Lab5_Q4_SortedPushStack {

    static class Node {
        int data;
        Node next;

        Node(int data) {
            this.data = data;
            this.next = null;
        }
    }

    private Node top;

    public boolean isEmpty() {
        return top == null;
    }

    public int peek() {
        if (isEmpty()) {
            throw new IllegalStateException("Stack is empty");
        }
        return top.data;
    }

    private void pushRaw(int value) {
        Node newNode = new Node(value);
        newNode.next = top;
        top = newNode;
    }

    private int popRaw() {
        if (isEmpty()) {
            throw new IllegalStateException("Stack Underflow");
        }
        int value = top.data;
        top = top.next;
        return value;
    }

    public void sortedPush(int value) {
        if (isEmpty() || value >= peek()) {
            pushRaw(value);
            return;
        }
        int temp = popRaw();
        sortedPush(value);
        pushRaw(temp);
    }

    public void display() {
        System.out.print("[");
        Node current = top;
        while (current != null) {
            System.out.print(current.data);
            if (current.next != null) {
                System.out.print(", ");
            }
            current = current.next;
        }
        System.out.println("]");
    }

    public static void main(String[] args) {
        int[] sequence = {4, 2, 1, 3};
        Lab5_Q4_SortedPushStack stack = new Lab5_Q4_SortedPushStack();

        for (int i = 0; i < sequence.length; i++) {
            stack.sortedPush(sequence[i]);
        }

        System.out.print("Stack content = ");
        stack.display();
    }
}`,
    expectedConsoleOutput: `Stack content = [4, 3, 2, 1]`,
    timeComplexity: 'O(n) per sortedPush; O(n²) to insert n elements',
    spaceComplexity: 'O(n) stack nodes + O(n) recursion stack',
    approach: 'Recursive ordered insertion keeping highest value at TOP',
    dataStructure: 'Singly Linked List Stack (no Java Collections)',
    notes: 'Leftmost printed element is TOP, so [4, 3, 2, 1] has 4 (highest) at TOP and 1 (lowest) at bottom.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Insertion sequence (comma-separated)', placeholder: '4, 2, 1, 3', defaultValue: '4, 2, 1, 3' },
    ],
    runnerPresets: [
      { label: 'Sheet Sample', values: { arr: '4, 2, 1, 3' } },
      { label: 'With Duplicates', values: { arr: '5, 1, 4, 4, 2, 9' } },
    ],
  },
  {
    id: 's5-q5',
    sheetNumber: 5,
    questionNumber: 5,
    title: 'Sort a Stack So Largest Value Is at the Top',
    fileName: 'Lab5_Q5_SortStack.java',
    className: 'Lab5_Q5_SortStack',
    courseOutcome: 'CO2',
    learningLevel: 'L3',
    marks: 5,
    statement:
      'Given a stack, sort the elements on the stack such that the largest value is at the top. (Implemented without Java Collection.)',
    samples: [
      {
        label: 'Sheet Sample',
        input: 'stack = [3, 1, 4, 2] [bottom->top]',
        output: '[1, 2, 3, 4] [bottom->top]',
      },
    ],
    algorithm: [
      'Create a temporary auxiliary linked-list stack tempStack.',
      'While the original stack is not empty:',
      '    Pop current = stack.pop().',
      '    While tempStack is not empty AND tempStack.peek() > current:',
      '        Pop from tempStack and push back onto stack.',
      '    Push current onto tempStack.',
      'Now tempStack holds elements sorted with the largest value at TOP (so [bottom->top] is [1, 2, 3, 4]).',
      'Assign original stack top = tempStack.top.',
    ],
    javaCode: `public class Lab5_Q5_SortStack {

    static class Node {
        int data;
        Node next;

        Node(int data) {
            this.data = data;
            this.next = null;
        }
    }

    private Node top;

    public boolean isEmpty() {
        return top == null;
    }

    public void push(int value) {
        Node newNode = new Node(value);
        newNode.next = top;
        top = newNode;
    }

    public int pop() {
        if (isEmpty()) {
            throw new IllegalStateException("Stack Underflow");
        }
        int value = top.data;
        top = top.next;
        return value;
    }

    public int peek() {
        if (isEmpty()) {
            throw new IllegalStateException("Stack is empty");
        }
        return top.data;
    }

    public void sortStack() {
        Lab5_Q5_SortStack tempStack = new Lab5_Q5_SortStack();

        while (!this.isEmpty()) {
            int current = this.pop();

            while (!tempStack.isEmpty() && tempStack.peek() > current) {
                this.push(tempStack.pop());
            }

            tempStack.push(current);
        }

        // tempStack has largest at TOP -> bottom->top is ascending
        this.top = tempStack.top;
    }

    private void printBottomToTopHelper(Node node, boolean isTop) {
        if (node == null) {
            return;
        }
        printBottomToTopHelper(node.next, false);
        System.out.print(node.data);
        if (!isTop) {
            System.out.print(", ");
        }
    }

    public void displayBottomToTop() {
        System.out.print("[");
        printBottomToTopHelper(top, true);
        System.out.println("] [bottom->top]");
    }

    public static void main(String[] args) {
        Lab5_Q5_SortStack stack = new Lab5_Q5_SortStack();
        // Push in bottom->top order: 3, 1, 4, 2 (2 is TOP)
        int[] bottomToTop = {3, 1, 4, 2};
        for (int i = 0; i < bottomToTop.length; i++) {
            stack.push(bottomToTop[i]);
        }

        System.out.print("Original stack = ");
        stack.displayBottomToTop();

        stack.sortStack();

        System.out.print("Output = ");
        stack.displayBottomToTop();
    }
}`,
    expectedConsoleOutput: `Original stack = [3, 1, 4, 2] [bottom->top]
Output = [1, 2, 3, 4] [bottom->top]`,
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n) for the auxiliary linked-list stack',
    approach: 'Iterative insertion sort using one auxiliary custom linked-list stack',
    dataStructure: 'Two Singly Linked List Stacks (no Java Collections)',
    notes: 'Matches the exact [bottom->top] display format on the lab sheet.',
    noJavaCollections: true,
    runnerFields: [
      { key: 'arr', label: 'Stack [bottom -> top] (comma-separated)', placeholder: '3, 1, 4, 2', defaultValue: '3, 1, 4, 2' },
    ],
    runnerPresets: [
      { label: 'Sheet Sample', values: { arr: '3, 1, 4, 2' } },
      { label: 'Larger Stack', values: { arr: '34, 3, 31, 98, 92, 23' } },
    ],
  },
];
