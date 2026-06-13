/* Tutorial-style metadata overlay — merges into CODE_EXAMPLES after part1/part2 load */
(function () {
  const OVERLAY = {
  "phase-1": {
    "1.1": {
      "title": "Example: What Programming Actually Is",
      "intro": "This example demonstrates **What Programming Actually Is** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.2": {
      "title": "Example: Computational Thinking",
      "intro": "This example demonstrates **Computational Thinking** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.3": {
      "title": "Example: Problem Solving",
      "intro": "This example demonstrates **Problem Solving** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.4": {
      "title": "Example: Algorithms",
      "intro": "This example demonstrates **Algorithms** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.5": {
      "title": "Example: Flowcharts",
      "intro": "This example demonstrates **Flowcharts** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.6": {
      "title": "Example: Pseudocode",
      "intro": "This example demonstrates **Pseudocode** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.7": {
      "title": "Example: Variables",
      "intro": "This example demonstrates **Variables** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.8": {
      "title": "Example: Data Types",
      "intro": "This example demonstrates **Data Types** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.9": {
      "title": "Example: Operators",
      "intro": "This example demonstrates **Operators** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.10": {
      "title": "Example: Input / Output",
      "intro": "This example demonstrates **Input / Output** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.11": {
      "title": "Example: Conditions",
      "intro": "This example demonstrates **Conditions** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.12": {
      "title": "Example: Loops",
      "intro": "This example demonstrates **Loops** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.13": {
      "title": "Example: Functions",
      "intro": "This example demonstrates **Functions** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.14": {
      "title": "Example: Scope",
      "intro": "This example demonstrates **Scope** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.15": {
      "title": "Example: Arrays",
      "intro": "This example demonstrates **Arrays** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.16": {
      "title": "Example: Strings",
      "intro": "This example demonstrates **Strings** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.17": {
      "title": "Example: Basic Debugging",
      "intro": "This example demonstrates **Basic Debugging** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.18": {
      "title": "Example: Error Handling",
      "intro": "This example demonstrates **Error Handling** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.19": {
      "title": "Example: Code Organization",
      "intro": "This example demonstrates **Code Organization** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "1.20": {
      "title": "Example: Coding Standards",
      "intro": "This example demonstrates **Coding Standards** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    }
  },
  "phase-2": {
    "2.1": {
      "title": "Example: C++ Language Architecture",
      "intro": "This example demonstrates **C++ Language Architecture** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "2.2": {
      "title": "Example: The Compilation Process",
      "intro": "This example demonstrates **The Compilation Process** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "2.3": {
      "title": "Example: The Memory Model (Stack vs Heap)",
      "intro": "This example demonstrates **The Memory Model (Stack vs Heap)** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "2.4 & 2.5": {
      "title": "Example: Header Files & Source Files",
      "intro": "This example demonstrates **Header Files & Source Files** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "2.6": {
      "title": "Example: The Build Process",
      "intro": "This example demonstrates **The Build Process** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "2.7–2.9": {
      "title": "Example: Variables (deeper), References & Pointers",
      "intro": "This example demonstrates **Variables (deeper), References & Pointers** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "2.10": {
      "title": "Example: Dynamic Memory",
      "intro": "This example demonstrates **Dynamic Memory** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "2.11": {
      "title": "Example: Functions (advanced)",
      "intro": "This example demonstrates **Functions (advanced)** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "2.12–2.14": {
      "title": "Example: Classes, Structs, Enums",
      "intro": "This example demonstrates **Classes, Structs, Enums** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "2.15 & 2.16": {
      "title": "Example: Constructors & Destructors",
      "intro": "This example demonstrates **Constructors & Destructors** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "2.17–2.20": {
      "title": "Example: The Four Pillars: Encapsulation, Inheritance, Polymorphism, Abstraction",
      "intro": "This example demonstrates **The Four Pillars: Encapsulation, Inheritance, Polymorphism, Abstraction** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "2.21": {
      "title": "Example: Operator Overloading",
      "intro": "This example demonstrates **Operator Overloading** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "2.22": {
      "title": "Example: Templates",
      "intro": "This example demonstrates **Templates** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "2.23": {
      "title": "Example: Namespaces",
      "intro": "This example demonstrates **Namespaces** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "2.24": {
      "title": "Example: Exception Handling",
      "intro": "This example demonstrates **Exception Handling** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    }
  },
  "phase-3": {
    "3.1": {
      "title": "Example: Arrays",
      "intro": "This example demonstrates **Arrays** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.2": {
      "title": "Example: Linked Lists",
      "intro": "This example demonstrates **Linked Lists** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.3": {
      "title": "Example: Stacks (LIFO)",
      "intro": "This example demonstrates **Stacks (LIFO)** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.4": {
      "title": "Example: Queues (FIFO)",
      "intro": "This example demonstrates **Queues (FIFO)** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.5": {
      "title": "Example: Hash Tables",
      "intro": "This example demonstrates **Hash Tables** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.6": {
      "title": "Example: Trees",
      "intro": "This example demonstrates **Trees** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.7": {
      "title": "Example: Graphs",
      "intro": "This example demonstrates **Graphs** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.8": {
      "title": "Example: Heaps / Priority Queues",
      "intro": "This example demonstrates **Heaps / Priority Queues** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.9": {
      "title": "Example: Searching",
      "intro": "This example demonstrates **Searching** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.10": {
      "title": "Example: Sorting",
      "intro": "This example demonstrates **Sorting** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.11": {
      "title": "Example: Recursion",
      "intro": "This example demonstrates **Recursion** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.12–3.14": {
      "title": "Example: Time & Space Complexity, Big-O Notation",
      "intro": "This example demonstrates **Time & Space Complexity, Big-O Notation** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.15": {
      "title": "Example: SOLID Principles",
      "intro": "This example demonstrates **SOLID Principles** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.16": {
      "title": "Example: DRY (Don\\",
      "intro": "This example demonstrates **DRY (Don\\** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.17": {
      "title": "Example: KISS (Keep It Simple)",
      "intro": "This example demonstrates **KISS (Keep It Simple)** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.18": {
      "title": "Example: YAGNI (You Aren\\",
      "intro": "This example demonstrates **YAGNI (You Aren\\** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.19": {
      "title": "Example: Design Patterns",
      "intro": "This example demonstrates **Design Patterns** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.20": {
      "title": "Example: Layered Architecture",
      "intro": "This example demonstrates **Layered Architecture** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.21": {
      "title": "Example: Event-Driven Systems",
      "intro": "This example demonstrates **Event-Driven Systems** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "3.22": {
      "title": "Example: Component-Based Architecture",
      "intro": "This example demonstrates **Component-Based Architecture** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    }
  },
  "phase-4": {
    "4.1": {
      "title": "Example: auto",
      "intro": "This example demonstrates **auto** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "4.2": {
      "title": "Example: nullptr",
      "intro": "This example demonstrates **nullptr** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "4.3": {
      "title": "Example: Smart Pointers (RAII ownership)",
      "intro": "This example demonstrates **Smart Pointers (RAII ownership)** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "4.4 & 4.5": {
      "title": "Example: Move Semantics & Rvalue References",
      "intro": "This example demonstrates **Move Semantics & Rvalue References** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "4.6": {
      "title": "Example: Lambdas",
      "intro": "This example demonstrates **Lambdas** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "4.7": {
      "title": "Example: Range-based for loops",
      "intro": "This example demonstrates **Range-based for loops** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "4.8": {
      "title": "Example: constexpr",
      "intro": "This example demonstrates **constexpr** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "4.9–4.11": {
      "title": "Example: STL: Containers & Algorithms Library",
      "intro": "This example demonstrates **STL: Containers & Algorithms Library** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "4.12": {
      "title": "Example: Multithreading Fundamentals",
      "intro": "This example demonstrates **Multithreading Fundamentals** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "4.13": {
      "title": "Example: Unreal Coding Standards (reinforce)",
      "intro": "This example demonstrates **Unreal Coding Standards (reinforce)** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    }
  },
  "phase-5": {
    "5.1": {
      "title": "Example: Unreal Architecture (the big picture)",
      "intro": "This example demonstrates **Unreal Architecture (the big picture)** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "5.2": {
      "title": "Example: UObject",
      "intro": "This example demonstrates **UObject** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "5.3 & 5.6": {
      "title": "Example: UClass & Reflection System",
      "intro": "This example demonstrates **UClass & Reflection System** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "5.4 & 5.5": {
      "title": "Example: UPROPERTY & UFUNCTION",
      "intro": "This example demonstrates **UPROPERTY & UFUNCTION** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "5.7": {
      "title": "Example: Garbage Collection",
      "intro": "This example demonstrates **Garbage Collection** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "5.8 & 5.9": {
      "title": "Example: Actors & Components",
      "intro": "This example demonstrates **Actors & Components** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "5.10": {
      "title": "Example: Subsystems",
      "intro": "This example demonstrates **Subsystems** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "5.11–5.15": {
      "title": "Example: Game Framework: Game Modes, Player Controllers, Pawns, Characters",
      "intro": "This example demonstrates **Game Framework: Game Modes, Player Controllers, Pawns, Characters** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    }
  },
  "phase-6": {
    "6.1": {
      "title": "Example: Gameplay Ability System (GAS)",
      "intro": "This example demonstrates **Gameplay Ability System (GAS)** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "6.2–6.4": {
      "title": "Example: Networking, Replication, Multiplayer Architecture",
      "intro": "This example demonstrates **Networking, Replication, Multiplayer Architecture** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "6.5": {
      "title": "Example: Save Systems",
      "intro": "This example demonstrates **Save Systems** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "6.6–6.8": {
      "title": "Example: Asset Management, Data Assets, Gameplay Tags",
      "intro": "This example demonstrates **Asset Management, Data Assets, Gameplay Tags** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "6.9–6.12": {
      "title": "Example: AI Systems, Behavior Trees, EQS",
      "intro": "This example demonstrates **AI Systems, Behavior Trees, EQS** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "6.13 & 6.14": {
      "title": "Example: Animation Systems, State Machines",
      "intro": "This example demonstrates **Animation Systems, State Machines** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    }
  },
  "phase-7": {
    "7.1–7.4": {
      "title": "Example: Git, GitHub, Branching, Pull Requests",
      "intro": "This example demonstrates **Git, GitHub, Branching, Pull Requests** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "7.5": {
      "title": "Example: Code Reviews",
      "intro": "This example demonstrates **Code Reviews** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "7.6": {
      "title": "Example: Refactoring",
      "intro": "This example demonstrates **Refactoring** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "7.7–7.9": {
      "title": "Example: Unit Testing, Integration Testing, CI/CD",
      "intro": "This example demonstrates **Unit Testing, Integration Testing, CI/CD** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "7.10": {
      "title": "Example: Build Systems",
      "intro": "This example demonstrates **Build Systems** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "7.11–7.13": {
      "title": "Example: Profiling, Performance & Memory Optimization",
      "intro": "This example demonstrates **Profiling, Performance & Memory Optimization** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    }
  },
  "phase-8": {
    "8.1": {
      "title": "Example: Large-Scale Software Design",
      "intro": "This example demonstrates **Large-Scale Software Design** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "8.2": {
      "title": "Example: Game Architecture",
      "intro": "This example demonstrates **Game Architecture** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "8.3": {
      "title": "Example: Plugin Architecture",
      "intro": "This example demonstrates **Plugin Architecture** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "8.4": {
      "title": "Example: Modular Architecture",
      "intro": "This example demonstrates **Modular Architecture** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "8.5": {
      "title": "Example: Event Systems",
      "intro": "This example demonstrates **Event Systems** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "8.6": {
      "title": "Example: Dependency Management",
      "intro": "This example demonstrates **Dependency Management** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "8.7": {
      "title": "Example: Service-Oriented Thinking",
      "intro": "This example demonstrates **Service-Oriented Thinking** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "8.8": {
      "title": "Example: Scalable Gameplay Systems",
      "intro": "This example demonstrates **Scalable Gameplay Systems** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    }
  },
  "phase-9": {
    "9.1": {
      "title": "Example: Engine Programming",
      "intro": "This example demonstrates **Engine Programming** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "9.2": {
      "title": "Example: Rendering Pipeline Basics",
      "intro": "This example demonstrates **Rendering Pipeline Basics** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "9.3": {
      "title": "Example: Memory Allocators",
      "intro": "This example demonstrates **Memory Allocators** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "9.4 & 9.5": {
      "title": "Example: Concurrency & Multithreading (advanced)",
      "intro": "This example demonstrates **Concurrency & Multithreading (advanced)** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "9.6": {
      "title": "Example: ECS Concepts",
      "intro": "This example demonstrates **ECS Concepts** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "9.7": {
      "title": "Example: Network Architecture (advanced)",
      "intro": "This example demonstrates **Network Architecture (advanced)** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "9.8–9.10": {
      "title": "Example: Backend Integration, Cloud Services, Dedicated Servers",
      "intro": "This example demonstrates **Backend Integration, Cloud Services, Dedicated Servers** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    }
  },
  "phase-10": {
    "P1": {
      "title": "Example: Beginner C++ Console Game",
      "intro": "This example demonstrates **Beginner C++ Console Game** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "P2": {
      "title": "Example: Object-Oriented C++ Project",
      "intro": "This example demonstrates **Object-Oriented C++ Project** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "P3": {
      "title": "Example: Hybrid Blueprint + C++ Unreal Project",
      "intro": "This example demonstrates **Hybrid Blueprint + C++ Unreal Project** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "P4": {
      "title": "Example: Single-Player Production-Level Game (vertical slice)",
      "intro": "This example demonstrates **Single-Player Production-Level Game (vertical slice)** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "P5": {
      "title": "Example: Multiplayer Game",
      "intro": "This example demonstrates **Multiplayer Game** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    },
    "P6": {
      "title": "Example: Architect-Level Modular System",
      "intro": "This example demonstrates **Architect-Level Modular System** with a small, runnable snippet. Read the code, check the output, then follow the step-by-step breakdown below.",
      "steps": [
        "Read the code from top to bottom — each line runs in order.",
        "Look at the **Example Output** to see what the program prints or returns.",
        "Change one value at a time and re-run to see how behavior changes."
      ]
    }
  }
};

  function applyOverlay() {
    const CE = window.CODE_EXAMPLES;
    if (!CE) return;
    for (const [page, topics] of Object.entries(OVERLAY)) {
      const pmap = CE[page];
      if (!pmap) continue;
      for (const [num, meta] of Object.entries(topics)) {
        if (num === "_phase") continue;
        const ex = pmap[num];
        if (!ex) continue;
        if (!ex.title) ex.title = meta.title;
        if (!ex.intro) ex.intro = meta.intro;
        if (!ex.steps || !ex.steps.length) ex.steps = meta.steps;
        if (!ex.output && ex.lang !== "text" && ex.code && (ex.code.includes("std::cout") || ex.code.includes("cout"))) {
          ex.output = "(Run in your IDE — console output will appear in the terminal)";
        }
      }
      if (pmap._phase) {
        if (!pmap._phase.title) pmap._phase.title = "Phase Code Showcase";
        if (!pmap._phase.intro) pmap._phase.intro = pmap._phase.lead || "A complete example combining several topics from this phase.";
        if (!pmap._phase.steps || !pmap._phase.steps.length) {
          pmap._phase.steps = [
            "Read the code top to bottom — each section maps to a topic in this phase.",
            "Run it in a C++ IDE or Unreal project to see it work.",
            "Extend it with one small feature as practice.",
          ];
        }
      }
    }
  }

  applyOverlay();
})();
