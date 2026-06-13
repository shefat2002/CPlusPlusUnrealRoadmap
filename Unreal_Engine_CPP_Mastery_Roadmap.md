# The Complete Unreal Engine C++ & Software Engineering Mastery Roadmap
### From Blueprint Developer → Expert Unreal Engineer → Senior Software Engineer → Technical Lead → Solution Architect

> **Who this is for:** A non-CS graduate who is already a strong Unreal Engine *Blueprint* developer, understands game development conceptually, but is weak in core programming fundamentals and Computer Science theory — and wants to become a professional Unreal Engine **C++** developer and, eventually, a software architect.

> **The core philosophy of this roadmap:**
> You will **not** "learn C++ then learn Unreal." You will learn to *think like an engineer*. Syntax is the easy part. The hard part — and the part that separates a $40k contractor from a $200k architect — is **judgment**: knowing *what* to build, *why*, *when*, and *what trade-offs* you are accepting. Every phase below trains judgment, not memorization.

---

## How To Read This Document

```
PHASE  →  big block of capability (e.g. "Programming Foundations")
TOPIC  →  a single concept inside a phase
For every topic you get:
   • WHAT it is        (the concept, plainly)
   • WHY it exists     (the problem it solves)
   • UNREAL link       (how it shows up in UE)
   • SWE link          (how it shows up in professional engineering)
   • EXAMPLE           (concrete, often game-flavored)
   • EXERCISES         (drills to build muscle)
   • MINI-PROJECT      (integrate the skill)
   • MISTAKES          (what beginners get wrong)
```

**A hard rule before you start:** Do not skip Phases 1–4 because you "already make games in Blueprint." Blueprint hides exactly the things that make you weak: memory, types, pointers, lifetime, and complexity management. This roadmap deliberately makes those visible.

---

## Table of Contents

1. [Phase 1 — Programming Foundations (Structured Programming)](#phase-1--programming-foundations-structured-programming)
2. [Phase 2 — Core C++ Fundamentals](#phase-2--core-c-fundamentals)
3. [Phase 3 — Computer Science Foundations](#phase-3--computer-science-foundations)
4. [Phase 4 — Modern C++](#phase-4--modern-c)
5. [Phase 5 — Unreal Engine C++ Foundations](#phase-5--unreal-engine-c-foundations)
6. [Phase 6 — Professional Unreal Development](#phase-6--professional-unreal-development)
7. [Phase 7 — Software Engineering for Unreal Developers](#phase-7--software-engineering-for-unreal-developers)
8. [Phase 8 — System Design & Architecture](#phase-8--system-design--architecture)
9. [Phase 9 — Advanced Engineering Topics](#phase-9--advanced-engineering-topics)
10. [Phase 10 — Portfolio & Career Roadmap](#phase-10--portfolio--career-roadmap)
11. [Learning Schedules (3/6/12/24 Month)](#learning-schedules)
12. [Resource Recommendations](#resource-recommendations)
13. [Final Deliverables](#final-deliverables)

---
---

# PHASE 1 — Programming Foundations (Structured Programming)

**Estimated study hours:** 80–120 hours
**Language to use:** C++ in a plain console project (no engine). You may prototype logic in Python first if it helps, but commit the habit of using C++ early so syntax stops being scary.
**Expected outcome:** You can take a problem stated in English, decompose it, design an algorithm, and implement it correctly in code — with clean structure, basic error handling, and the ability to debug it yourself.

> **Why this phase first?** Blueprint gave you *intuition* about flow (execution wires = control flow, variables = data). But it hid **rigor**: exact types, what a variable really is in memory, how errors propagate, and how to reason about correctness. This phase converts your visual intuition into precise mental models. Skipping it is the #1 reason Blueprint devs stall in C++.

---

### 1.1 What Programming Actually Is

- **WHAT:** Programming is the act of expressing a precise, unambiguous set of instructions that a deterministic machine executes. It is *communication with a machine that has zero common sense*.
- **WHY it exists:** Computers are fast but literal. They do exactly what you say, not what you mean. Programming is the discipline of being exact.
- **UNREAL link:** Every Blueprint node you've placed *is* a program. `Event BeginPlay → Branch → Set Variable` is structured programming with a visual skin. You already program; you just haven't done it in text.
- **SWE link:** The entire industry exists because being precise at scale is hard. Most bugs are gaps between "what I meant" and "what I said."
- **EXAMPLE:** "Make the door open when the player is near" → must become: *every frame, measure distance from player to door; if distance < 200 units AND door is closed, play open animation and set state = Open.* Notice how much you had to specify.
- **EXERCISES:**
  1. Write English instructions to make a peanut butter sandwich so literal a robot couldn't fail. Have someone follow them adversarially.
  2. Describe, step by step, what happens when a player presses "jump" in a game.
- **MINI-PROJECT:** Write a one-page "spec" for a number-guessing game in plain English, precise enough that two different people would build the same thing.
- **MISTAKES:** Assuming the machine "understands intent"; describing the *what* but not the *how*.

---

### 1.2 Computational Thinking

- **WHAT:** Four mental tools: **Decomposition** (break big into small), **Pattern Recognition** (spot repetition), **Abstraction** (ignore irrelevant detail), **Algorithm Design** (define steps).
- **WHY it exists:** Human working memory is tiny (~4–7 items). Computational thinking is how we tame complexity bigger than our heads.
- **UNREAL link:** Decomposing "an enemy" into *perception + movement + attack + health* is exactly how you'll design components and classes later.
- **SWE link:** This *is* senior engineering. Architects are paid to decompose ambiguous problems into clean pieces.
- **EXAMPLE:** "Build an inventory system" → decompose into: data model (items), storage (slots), operations (add/remove/stack), UI binding, persistence.
- **EXERCISES:**
  1. Decompose "matchmaking for a 5v5 game" into 6–10 sub-problems.
  2. Find the repeating pattern across: health bar, mana bar, stamina bar. (Answer: a generic "depletable resource.")
- **MINI-PROJECT:** Take any game you love; on paper, decompose one core system into a tree of sub-systems 3 levels deep.
- **MISTAKES:** Jumping to code before decomposing; over-decomposing trivial problems.

---

### 1.3 Problem Solving

- **WHAT:** A repeatable method: Understand → Plan → Execute → Review (Polya's method).
- **WHY it exists:** Random trial-and-error wastes time and produces fragile code. A method makes you reliable.
- **UNREAL link:** When a Blueprint "doesn't work," you currently poke at it. Engineers form a hypothesis, test it, and isolate the cause.
- **SWE link:** Interviews and the job itself test *process*, not just answers.
- **EXAMPLE:** Bug: "enemy walks through walls." Understand (when? all enemies?), Plan (check collision channel, nav mesh, capsule), Execute, Review.
- **EXERCISES:** Solve 10 easy problems on a judge site (e.g., FizzBuzz, reverse a string, sum digits) writing the plan *before* coding.
- **MINI-PROJECT:** Keep a "bug journal" for one week: for every problem, write Understand/Plan/Execute/Review.
- **MISTAKES:** Coding before understanding; changing 3 things at once so you can't tell what fixed it.

---

### 1.4 Algorithms

- **WHAT:** A finite, ordered sequence of unambiguous steps that solves a class of problems and terminates.
- **WHY it exists:** It separates *the idea of a solution* from *the code*, so you can reason about correctness before typing.
- **UNREAL link:** AI "find nearest cover," "patrol a route," and pathfinding are all algorithms; Unreal ships some (A* in navmesh) and you'll write others.
- **SWE link:** Algorithmic literacy is a hiring gate and the basis of performance.
- **EXAMPLE:** Algorithm to find the largest number in a list: assume first is largest; scan the rest; if any is bigger, remember it; return remembered value.
- **EXERCISES:** Write algorithms (in words) for: find min, count even numbers, check if a string is a palindrome.
- **MINI-PROJECT:** Design (no code) an algorithm for a turn-based combat resolver: given two units' stats, decide the outcome of one exchange.
- **MISTAKES:** Algorithms that never terminate; ignoring edge cases (empty list, ties).

---

### 1.5 Flowcharts

- **WHAT:** A visual notation for control flow: start/end, process, decision (diamond), I/O, arrows.
- **WHY it exists:** Humans reason about branching/looping better visually before committing to syntax.
- **UNREAL link:** Blueprint *is* a flowchart that executes. You already think this way — now make it deliberate.
- **SWE link:** Used for onboarding docs, designing state machines, and communicating logic to non-programmers.
- **EXAMPLE:** Flowchart for login: Start → input → valid? (yes→welcome / no→retry) → End.
- **EXERCISES:** Flowchart: ATM withdrawal; traffic light cycle; "should the boss enrage?" logic.
- **MINI-PROJECT:** Flowchart the full game loop of Pong before coding it.
- **MISTAKES:** Decisions with missing branches; flowcharts so detailed they're slower than code.

---

### 1.6 Pseudocode

- **WHAT:** Language-agnostic, human-readable code-like description of logic.
- **WHY it exists:** Lets you design logic without fighting syntax; bridges flowchart and real code.
- **UNREAL link:** You'll pseudocode a system in a design doc, then implement it as C++ and/or Blueprint.
- **SWE link:** Standard in design reviews and whiteboard interviews.
- **EXAMPLE:**
  ```
  function isPlayerAlive(health):
      if health > 0: return true
      else: return false
  ```
- **EXERCISES:** Pseudocode: damage with armor reduction; inventory "add item if space."
- **MINI-PROJECT:** Pseudocode an entire "wave spawner" before implementing.
- **MISTAKES:** Pseudocode that's secretly just one language; being so vague it hides the hard part.

---

### 1.7 Variables

- **WHAT:** A named, typed storage location holding a value that can change.
- **WHY it exists:** Programs need memory to track state.
- **UNREAL link:** Blueprint variables map directly. The new idea in C++: a variable has a precise *type* and lives somewhere specific in memory.
- **SWE link:** Naming variables well is a genuine senior skill (readability = maintainability).
- **EXAMPLE:** `int playerScore = 0;` — name `playerScore`, type `int`, value `0`.
- **EXERCISES:** Declare/initialize variables for a character: name, level, health, isAlive. Print them.
- **MINI-PROJECT:** "Character sheet" console program that stores and prints stats.
- **MISTAKES:** Uninitialized variables (garbage values); cryptic names (`x`, `temp2`); reusing one variable for two meanings.

---

### 1.8 Data Types

- **WHAT:** The kind of value a variable holds: `int`, `float`, `double`, `bool`, `char`, `std::string`, plus the *idea* that types determine size, operations, and memory.
- **WHY it exists:** Types let the compiler catch errors, allocate the right memory, and choose correct operations.
- **UNREAL link:** UE has its own type vocabulary (`int32`, `float`, `bool`, `FString`, `FName`, `FText`) for portability/perf — but the *concept* is identical.
- **SWE link:** Type systems are a primary defense against bugs; strong typing scales.
- **EXAMPLE:** `5 / 2 == 2` (int division!) vs `5.0 / 2.0 == 2.5`. Type changes meaning.
- **EXERCISES:** Predict outputs of mixed int/float math; convert temperature C↔F (watch precision).
- **MINI-PROJECT:** Unit converter (meters/feet, kg/lb) demonstrating int vs float pitfalls.
- **MISTAKES:** Integer division surprises; float equality (`==`) comparisons; overflow.

---

### 1.9 Operators

- **WHAT:** Symbols that compute: arithmetic (`+ - * / %`), comparison (`== != < >`), logical (`&& || !`), assignment (`= += `), and the idea of precedence.
- **WHY it exists:** To express computation concisely.
- **UNREAL link:** Same operators in C++; in Blueprint these were nodes.
- **SWE link:** Operator precedence/short-circuit bugs are common; clarity beats cleverness.
- **EXAMPLE:** `if (isAlive && health > 0)` short-circuits: if `isAlive` is false, the right side isn't evaluated.
- **EXERCISES:** Use `%` to detect even/odd; build a boolean "can the player attack?" from 3 conditions.
- **MINI-PROJECT:** Simple calculator (+, −, ×, ÷, modulo) with operator selection.
- **MISTAKES:** Confusing `=` (assign) with `==` (compare); precedence assumptions without parentheses.

---

### 1.10 Input / Output

- **WHAT:** Reading data in (`std::cin`) and writing out (`std::cout`); the boundary between program and world.
- **WHY it exists:** A program with no I/O is invisible and useless.
- **UNREAL link:** Input → player controller/Enhanced Input; output → UI, logs (`UE_LOG`), screen.
- **SWE link:** All systems are I/O at boundaries (network, files, users). Validating input is security 101.
- **EXAMPLE:** Ask the player's name, greet them.
- **EXERCISES:** Read two numbers, print their sum; read a sentence, print word count.
- **MINI-PROJECT:** Interactive "text adventure room" — read commands, print responses.
- **MISTAKES:** Trusting input blindly (crashes on letters where a number is expected); no prompts.

---

### 1.11 Conditions

- **WHAT:** `if / else if / else`, `switch`; branching based on truth values.
- **WHY it exists:** Programs must react differently to different situations.
- **UNREAL link:** Blueprint `Branch` and `Switch on` nodes.
- **SWE link:** Deeply nested conditionals are a code-smell; flattening them is core refactoring.
- **EXAMPLE:** Difficulty selection with `switch (choice)`.
- **EXERCISES:** Grade calculator; "is leap year"; classify damage as critical/normal/blocked.
- **MINI-PROJECT:** Rock–Paper–Scissors vs the computer.
- **MISTAKES:** `switch` fallthrough (missing `break`); deep nesting instead of early returns; comparing floats with `==`.

---

### 1.12 Loops

- **WHAT:** `for`, `while`, `do-while`; repeating work.
- **WHY it exists:** Repetition without copy-paste; processing collections.
- **UNREAL link:** `ForEach`, `While`, and Tick (a loop the engine runs for you every frame).
- **SWE link:** Loop performance (nested loops = O(n²)) is where many perf bugs live.
- **EXAMPLE:** Print 1..10; sum a list; retry until valid input.
- **EXERCISES:** Multiplication table; factorial; FizzBuzz; find max in a sequence.
- **MINI-PROJECT:** Number-guessing game with limited attempts (loop + condition + I/O).
- **MISTAKES:** Off-by-one errors; infinite loops (forgot to update the counter); modifying a collection while iterating.

---

### 1.13 Functions

- **WHAT:** Named, reusable, parameterized blocks of logic that may return a value.
- **WHY it exists:** DRY (don't repeat), naming = documentation, testability, decomposition.
- **UNREAL link:** Blueprint Functions/Macros; later, `UFUNCTION`s.
- **SWE link:** "Functions should do one thing" is foundational to clean code.
- **EXAMPLE:** `int Add(int a, int b) { return a + b; }`
- **EXERCISES:** Functions for `Max`, `IsPrime`, `CalculateDamage(base, armor)`.
- **MINI-PROJECT:** Refactor your earlier calculator so each operation is its own function.
- **MISTAKES:** Giant "do-everything" functions; side effects hidden inside "pure-looking" functions; unclear names.

---

### 1.14 Scope

- **WHAT:** The region where a name is valid: block, function, global; lifetime of variables.
- **WHY it exists:** Limits blast radius, prevents name clashes, enables reasoning.
- **UNREAL link:** Local vs member variables in a class; why a local in `BeginPlay` is gone in `Tick`.
- **SWE link:** Minimizing scope minimizes bugs; globals are an anti-pattern.
- **EXAMPLE:** A variable declared in a `for` loop doesn't exist after it.
- **EXERCISES:** Predict which variables are accessible where in nested blocks; deliberately trigger a "not declared in this scope" error and fix it.
- **MINI-PROJECT:** Demonstrate shadowing (a local hiding an outer variable) and explain the output.
- **MISTAKES:** Overusing globals; returning a pointer/reference to a local (dangling — preview of Phase 2 pain).

---

### 1.15 Arrays

- **WHAT:** A contiguous, fixed-size collection of same-typed elements indexed from 0.
- **WHY it exists:** Store and process many values uniformly.
- **UNREAL link:** `TArray` is UE's dynamic array — same concept, safer & resizable.
- **SWE link:** Foundation of all data structures (Phase 3).
- **EXAMPLE:** `int scores[5] = {10, 20, 30, 40, 50};`
- **EXERCISES:** Sum an array; find max/min; reverse it; count items above a threshold.
- **MINI-PROJECT:** "High score table" — store 10 scores, sort, print top 3.
- **MISTAKES:** Out-of-bounds access (undefined behavior!); off-by-one; forgetting 0-indexing.

---

### 1.16 Strings

- **WHAT:** Sequences of characters; `std::string` and its operations.
- **WHY it exists:** Text is everywhere — names, commands, files, UI.
- **UNREAL link:** `FString` (mutable), `FName` (fast, hashed identifiers), `FText` (localized display). Choosing among them is a real UE skill.
- **SWE link:** String handling is a classic bug/security source (parsing, encoding).
- **EXAMPLE:** Concatenate first + last name; uppercase a string; find a substring.
- **EXERCISES:** Count vowels; reverse a string; check palindrome; split a CSV line.
- **MINI-PROJECT:** Simple command parser ("move north", "take key") for a text game.
- **MISTAKES:** Assuming ASCII-only; expensive string copies in loops; confusing char and string.

---

### 1.17 Basic Debugging

- **WHAT:** Locating and understanding defects: print debugging, reading errors, breakpoints, stepping.
- **WHY it exists:** You spend more time reading/fixing code than writing it.
- **UNREAL link:** `UE_LOG`, on-screen debug messages, Visual Studio breakpoints attached to the editor, Blueprint debugger.
- **SWE link:** Debugging skill is a top differentiator between juniors and seniors.
- **EXAMPLE:** Add prints around a suspicious loop to see the actual values.
- **EXERCISES:** Take 5 intentionally-broken snippets; fix each using only the debugger.
- **MINI-PROJECT:** Set up a debugger in your IDE; step through your guessing game line by line and narrate state.
- **MISTAKES:** Guess-and-check instead of forming hypotheses; deleting code instead of understanding it; ignoring the actual error message.

---

### 1.18 Error Handling

- **WHAT:** Anticipating and responding to failure: validation, return codes, and (later) exceptions.
- **WHY it exists:** The real world breaks your assumptions (bad input, missing files, nulls).
- **UNREAL link:** `check()`, `ensure()`, `IsValid()`, null-guarding pointers — UE's defensive style.
- **SWE link:** Robustness = handling the unhappy path; "fail loud in dev, fail safe in prod."
- **EXAMPLE:** Before dividing, check the divisor isn't zero.
- **EXERCISES:** Add input validation to all prior projects; handle "file not found" gracefully.
- **MINI-PROJECT:** Make your calculator bulletproof against any keyboard input.
- **MISTAKES:** Swallowing errors silently; validating too late; treating every error the same.

---

### 1.19 Code Organization

- **WHAT:** Structuring code into functions, files, and folders with a clear, predictable layout.
- **WHY it exists:** You (and teammates) must find and change things quickly; the brain favors locality.
- **UNREAL link:** Source modules, Public/Private folders, one class per file convention.
- **SWE link:** Project structure is the first thing reviewers judge; it signals seniority.
- **EXAMPLE:** Split a 300-line `main.cpp` into `math.cpp/.h`, `io.cpp/.h`, `main.cpp`.
- **EXERCISES:** Reorganize an earlier project into multiple files with headers.
- **MINI-PROJECT:** Multi-file console "RPG stats" app with clean separation.
- **MISTAKES:** One enormous file; circular dependencies; mixing unrelated concerns.

---

### 1.20 Coding Standards

- **WHAT:** Agreed conventions: naming, formatting, comments, file layout.
- **WHY it exists:** Consistency makes code readable across a team and over years.
- **UNREAL link:** Epic's [Coding Standard](https://docs.unrealengine.com/coding-standard) (prefixes `A`/`U`/`F`/`E`, PascalCase, etc.) — learn it *now* so it's a habit.
- **SWE link:** Linters/formatters enforce this; code review depends on it.
- **EXAMPLE:** `bIsAlive` (bool prefix), `PlayerHealth` (PascalCase) per UE style.
- **EXERCISES:** Reformat an old project to match Epic's standard.
- **MINI-PROJECT:** Write a personal "style guide" cheat-sheet aligned to Epic's; apply it everywhere going forward.
- **MISTAKES:** Inconsistent style; over-commenting obvious code; comments that lie because code changed.

---

### ✅ Phase 1 Milestone Assessment

You pass Phase 1 when you can, **from a blank file, without copying:**

- [ ] Build a **console "Mini RPG"**: create a character, fight enemies in a loop, use functions for combat math, arrays for an inventory, input validation, and clean multi-file organization following Epic's naming style.
- [ ] Explain *out loud* the difference between a variable's value, type, and scope.
- [ ] Debug a stranger's broken program using breakpoints, not guessing.
- [ ] Read a problem, write pseudocode, then implement and test it.

> **Common Phase-1 trap for Blueprint devs:** Underestimating this phase because "I already make games." The rigor here is what Blueprint protected you from. Master it and Phase 2 becomes 3× easier.

---
---

# PHASE 2 — Core C++ Fundamentals

**Estimated study hours:** 120–180 hours
**Environment:** Console C++ (Visual Studio on Windows recommended, since that's the UE workflow). No engine yet.
**Expected outcome:** You understand how C++ programs are built and run, you have a *mental model of memory* (stack/heap, pointers, references, ownership), and you can design programs with classes using OOP correctly. You will understand *why* Unreal does many of the "weird" things it does.

> **Why before Unreal?** Unreal's C++ is C++ *plus* a giant framework. If you learn them together, you'll never know which rules are "C++" and which are "Unreal." Learn the language clean first; then Unreal's choices will make sense (and you'll know what UE *replaces*).

---

### 2.1 C++ Language Architecture

- **WHAT:** C++ as a multi-paradigm, compiled, statically-typed language with manual memory control and zero-overhead abstractions.
- **WHY it exists:** Performance + control + abstraction. Games need all three.
- **UNREAL link:** The engine is C++ for exactly these reasons; Blueprint compiles down to run on top of it.
- **SWE link:** Understanding *why* a language exists guides when to use it.
- **EXAMPLE:** Same logic in Python (slow, easy) vs C++ (fast, explicit) — feel the trade-off.
- **EXERCISES:** Write a short essay (for yourself) on C++'s trade-offs vs a managed language like C#.
- **MISTAKES:** Treating C++ like a scripting language; ignoring that *you* manage memory.

---

### 2.2 The Compilation Process

- **WHAT:** Preprocess → Compile (→ object files) → Link (→ executable). Plus the role of the compiler, linker, and headers.
- **WHY it exists:** Translating human code to machine code in stages enables modularity and reuse.
- **UNREAL link:** UE adds **UnrealBuildTool (UBT)** and **UnrealHeaderTool (UHT)** on top — understanding base compilation makes UBT comprehensible.
- **SWE link:** Build errors vs link errors require different fixes; knowing the pipeline saves hours.
- **EXAMPLE:** A "function not declared" (compile) vs "unresolved external symbol" (link) error.
- **EXERCISES:** Cause and fix one compile error and one linker error deliberately.
- **MINI-PROJECT:** Compile a 3-file program by hand on the command line (`g++`/`cl`) to *see* the stages.
- **MISTAKES:** Confusing compile vs link errors; not understanding why headers are `#include`d.

---

### 2.3 The Memory Model (Stack vs Heap)

- **WHAT:** Stack (fast, automatic, scoped) vs Heap (manual, dynamic, long-lived); addresses; object lifetime.
- **WHY it exists:** Different lifetimes/sizes need different storage strategies.
- **UNREAL link:** UObjects live on the heap and are managed by UE's garbage collector — you must understand the heap to understand GC.
- **SWE link:** Memory bugs (leaks, dangling, corruption) are the most expensive class of bugs.
- **EXAMPLE:** Local `int` (stack) vs `new int` (heap, must be freed).
- **EXERCISES:** Draw stack/heap diagrams for several small programs.
- **MINI-PROJECT:** Implement a tiny program that intentionally leaks, then fix it with proper deletion (and detect with tools).
- **MISTAKES:** Returning addresses of stack locals; forgetting to free heap; double-free.

---

### 2.4 Header Files & 2.5 Source Files

- **WHAT:** `.h` declares (the interface), `.cpp` defines (the implementation); include guards / `#pragma once`.
- **WHY it exists:** Separation of interface and implementation enables modular compilation and reuse.
- **UNREAL link:** Every UE class is split into `.h`/`.cpp`; UHT parses headers for reflection macros.
- **SWE link:** Clean interfaces are the contract; minimizing header dependencies speeds builds (forward declarations).
- **EXAMPLE:** Declare `class Weapon;` in `.h`, implement methods in `.cpp`.
- **EXERCISES:** Split a class into header/source; use forward declarations to cut includes.
- **MINI-PROJECT:** A small multi-class library (`Weapon`, `Inventory`, `Character`) with clean headers.
- **MISTAKES:** Defining functions in headers (linker errors / bloat); missing include guards; over-including.

---

### 2.6 The Build Process

- **WHAT:** How a project goes from sources to a runnable binary; configurations (Debug/Release); dependencies.
- **WHY it exists:** Real projects have many files and external libs.
- **UNREAL link:** `.Build.cs`, `.Target.cs`, modules, and UBT orchestrate this for UE.
- **SWE link:** Reliable builds = reliable teams; "works on my machine" is a build-config failure.
- **EXAMPLE:** Why Debug builds are slow but debuggable; Release is fast but optimized away.
- **EXERCISES:** Build the same project in Debug and Release; compare.
- **MISTAKES:** Shipping Debug; not understanding why a clean rebuild "fixes" stale-build issues.

---

### 2.7 Variables (revisited, deeper) & 2.8 References & 2.9 Pointers

- **WHAT:** `const`, value vs reference semantics. **Reference** = an alias to an existing object. **Pointer** = a variable holding an address; can be null, reseated, and do arithmetic.
- **WHY it exists:** To pass big objects cheaply, share/modify data, and build dynamic structures.
- **UNREAL link:** This is *the* concept that breaks Blueprint devs. UE uses pointers everywhere (`AActor*`), plus smart pointers (`TWeakObjectPtr`, `TSharedPtr`) and `UPROPERTY()` to keep raw UObject pointers alive.
- **SWE link:** Pointer/reference fluency is non-negotiable in systems programming.
- **EXAMPLE:**
  ```cpp
  void Heal(int& health) { health += 10; }  // reference: modifies caller's variable
  int* p = &score;                          // pointer: holds address of score
  *p = 100;                                 // dereference: change the value there
  ```
- **EXERCISES:** Swap two ints via references; via pointers; write a function that returns `nullptr` to signal "not found" and handle it.
- **MINI-PROJECT:** A linked list of nodes built with raw pointers (you'll *feel* why smart pointers exist).
- **MISTAKES:** Null-pointer dereference (crash); dangling pointers; confusing `*` and `&`; forgetting that references can't be null/reseated.

> 🔑 **This is the single most important sub-section in Phase 2.** Spend extra time here. If pointers click, Unreal C++ becomes approachable.

---

### 2.10 Dynamic Memory

- **WHAT:** `new`/`delete`, `new[]`/`delete[]`, ownership, leaks.
- **WHY it exists:** When size/lifetime isn't known at compile time.
- **UNREAL link:** You rarely call `new` for UObjects (use `NewObject`/`SpawnActor` + GC); but you must understand it to understand what UE automates.
- **SWE link:** Manual memory → RAII and smart pointers (Phase 4) exist to tame this.
- **EXAMPLE:** Allocate an array whose size the user chooses; free it correctly.
- **EXERCISES:** Build a dynamic array that grows (mini `TArray`).
- **MISTAKES:** Leaks; mismatched `delete`/`delete[]`; using after free.

---

### 2.11 Functions (advanced)

- **WHAT:** Overloading, default args, pass-by-value/reference/const-reference, inline, return semantics.
- **WHY it exists:** Expressiveness and performance control.
- **UNREAL link:** UE prefers `const FType&` params for non-trivial types; understand why (avoid copies).
- **SWE link:** API design = function signatures; good signatures are self-documenting.
- **EXAMPLE:** `void Print(const FString& s)` vs `void Print(FString s)` — copy vs no copy.
- **EXERCISES:** Overload a `Damage` function for different parameter sets; measure copy costs.
- **MISTAKES:** Passing large objects by value; unclear overload sets.

---

### 2.12 Classes, 2.13 Structs, 2.14 Enums

- **WHAT:** Classes/structs bundle data + behavior (class defaults private, struct public). Enums name a set of related constants (`enum class` preferred).
- **WHY it exists:** Model real-world concepts; group state with the operations on it.
- **UNREAL link:** `UCLASS`, `USTRUCT`, `UENUM` are reflected versions. In UE, `struct` = data (`FVector`), `class` = behavior (`AActor`). Use `enum class` with `UENUM(BlueprintType)`.
- **SWE link:** OOP modeling is core to large systems.
- **EXAMPLE:** `class Weapon { float Damage; public: void Fire(); };`
- **EXERCISES:** Model `Item`, `Weapon`, `Armor` as classes; an `EWeaponType` enum class.
- **MINI-PROJECT:** Console inventory system with class hierarchy.
- **MISTAKES:** Public data members everywhere (no encapsulation); plain `enum` name clashes; god-classes.

---

### 2.15 Constructors & 2.16 Destructors

- **WHAT:** Special functions for initialization and cleanup; initializer lists; the Rule of 0/3/5 (preview).
- **WHY it exists:** Guarantee valid state on creation and proper release on destruction (RAII).
- **UNREAL link:** UObject construction is special (`NewObject`, not `new`); UE has `BeginPlay`/`EndPlay` lifecycle on top; constructors run at CDO creation time — a common gotcha.
- **SWE link:** RAII is C++'s superpower for resource safety.
- **EXAMPLE:** Initialize all members in the constructor's init list.
- **EXERCISES:** Add constructors/destructors to your inventory classes; log lifecycle.
- **MISTAKES:** Uninitialized members; doing heavy work in UE constructors; forgetting virtual destructors in base classes.

---

### 2.17 Encapsulation, 2.18 Inheritance, 2.19 Polymorphism, 2.20 Abstraction (The Four Pillars)

- **WHAT:**
  - **Encapsulation:** hide internals behind a controlled interface.
  - **Inheritance:** derive specialized types from general ones (`is-a`).
  - **Polymorphism:** one interface, many behaviors (`virtual` functions, dynamic dispatch).
  - **Abstraction:** expose *what*, hide *how* (abstract base classes / pure virtual).
- **WHY it exists:** Manage complexity and enable extension without modification.
- **UNREAL link:** UE is built on this: `AActor → APawn → ACharacter`. `virtual` overrides (`BeginPlay`, `Tick`). Interfaces via `UINTERFACE`. Blueprint "child class of" = inheritance you already use.
- **SWE link:** These pillars underlie SOLID, design patterns, and frameworks.
- **EXAMPLE:**
  ```cpp
  class Enemy { public: virtual void Attack() = 0; };          // abstraction
  class Orc : public Enemy { public: void Attack() override; }; // inheritance + polymorphism
  ```
- **EXERCISES:** Build an `Enemy` base with `Goblin`/`Dragon` overriding `Attack()`; call via base pointer.
- **MINI-PROJECT:** A small "combat arena" where a `vector<Enemy*>` of mixed types all `Attack()` polymorphically.
- **MISTAKES:** Deep inheritance trees (prefer composition); missing `virtual` destructor (slicing/leaks); object slicing when passing by value; overusing inheritance where a component fits better.

> ⚠️ **Unreal-specific lesson:** UE favors **composition (Components)** over deep inheritance. Learn the pillars, but internalize "prefer composition" — it's how UE and modern engines scale.

---

### 2.21 Operator Overloading

- **WHAT:** Giving operators meaning for your types (`+`, `==`, `<<`).
- **WHY it exists:** Natural syntax for math-like types.
- **UNREAL link:** `FVector + FVector`, `==` on structs; UE overloads heavily for math types.
- **SWE link:** Powerful but easy to abuse; keep semantics intuitive.
- **EXAMPLE:** `Vector2D operator+(const Vector2D& a, const Vector2D& b);`
- **EXERCISES:** Implement a `Vector2D` with `+ - * == ` and stream output.
- **MISTAKES:** Surprising semantics; forgetting `const`/by-ref; overloading where a named function is clearer.

---

### 2.22 Templates

- **WHAT:** Compile-time generic programming; function and class templates.
- **WHY it exists:** Write once, work for many types, with zero runtime cost.
- **UNREAL link:** `TArray<T>`, `TMap<K,V>`, `TSubclassOf<T>`, `Cast<T>()` are all templates.
- **SWE link:** Generics power reusable libraries (STL, UE containers).
- **EXAMPLE:** `template<typename T> T Max(T a, T b);`
- **EXERCISES:** Write a generic `Swap`, a generic `Stack<T>`.
- **MISTAKES:** Cryptic template error messages overwhelming you; over-templating simple code.

---

### 2.23 Namespaces

- **WHAT:** Named scopes to avoid identifier collisions.
- **WHY it exists:** Large codebases reuse common names.
- **UNREAL link:** UE uses prefixes more than namespaces, but you'll see `namespace` in plugins/libs; `using namespace std;` is discouraged in UE.
- **SWE link:** Essential for libraries and modular code.
- **EXAMPLE:** `namespace Combat { int CalcDamage(); }`
- **EXERCISES:** Put utilities in a namespace; resolve a deliberate name clash.
- **MISTAKES:** `using namespace std;` in headers; polluting the global namespace.

---

### 2.24 Exception Handling

- **WHAT:** `try`/`catch`/`throw` for exceptional control flow.
- **WHY it exists:** Separate error-handling from normal logic for truly exceptional cases.
- **UNREAL link:** **Important:** UE largely **disables/avoids C++ exceptions** for performance/console reasons. UE uses `check`, `ensure`, error codes, and `TOptional`/`TValueOrError` instead. Learn exceptions as a concept, but know UE's alternative style.
- **SWE link:** Exception-safety and error-strategy choices are architectural.
- **EXAMPLE:** `throw std::runtime_error("file missing");` then catch it.
- **EXERCISES:** Add exception handling to a file-reading routine; then rewrite it UE-style with return codes.
- **MISTAKES:** Using exceptions for normal flow; assuming UE uses them like standard C++.

---

### Phase 2 — What UE Uses Heavily vs Can Ignore Initially

| Use **heavily** | Can **defer** initially |
|---|---|
| Pointers/references, classes, inheritance, virtual/polymorphism | Advanced template metaprogramming |
| Const-correctness, RAII, constructors | Custom operator overloading (UE provides math types) |
| Headers/source split, build basics | Heavy manual `new`/`delete` (GC handles UObjects) |
| Enums (`enum class`), structs vs classes | C++ exceptions (UE avoids them) |
| Composition mindset | Multiple inheritance (UE limits it) |

### Common Mistakes Unreal Devs Make (Phase 2 lens)
- Calling `new`/`delete` on UObjects (must use `NewObject`/`SpawnActor` + GC + `UPROPERTY`).
- Forgetting `UPROPERTY()` on UObject pointers → GC deletes them → crash.
- Deep inheritance instead of components.
- Storing raw pointers without lifetime awareness → dangling.
- Heavy logic in constructors instead of `BeginPlay`.

### ✅ Phase 2 Milestone Assessment
- [ ] Build a **console "Dungeon Crawler"** using OOP: a class hierarchy (`Entity → Player/Enemy`), polymorphic combat, an inventory with dynamic memory, multi-file structure, const-correctness, and at least one template container you wrote.
- [ ] Draw the stack/heap state at any line of your program on demand.
- [ ] Explain pointers vs references vs values to a beginner, with examples.
- [ ] Explain *why* UE uses `UPROPERTY()` and `NewObject` instead of raw `new`.

---
---

# PHASE 3 — Computer Science Foundations

**Estimated study hours:** 100–150 hours
**Expected outcome:** You can choose the right data structure, reason about performance with Big-O, apply design principles, and recognize patterns — the knowledge self-taught devs most often lack and the thing interviews test hardest.

> **Why now (before Modern C++ and Unreal)?** These ideas are *language-independent truths*. They make you choose `TMap` vs `TArray` correctly, write AI that scales, and pass interviews. Unreal's containers and systems are direct applications of this theory.

## Data Structures

For each: WHAT, WHY, **game example**, Big-O of key ops, UE equivalent, when to use, exercises.

### 3.1 Arrays
- Contiguous, O(1) index, O(n) insert/delete-middle. **Game:** spawn lists, particle pools. **UE:** `TArray`. Use when you iterate a lot and index by position.

### 3.2 Linked Lists
- Nodes with pointers; O(1) insert/remove given the node, O(n) search. **Game:** ordered effect chains, undo history. **UE:** `TDoubleLinkedList` (rare; `TArray` usually wins due to cache locality). Teaches pointers deeply.

### 3.3 Stacks (LIFO)
- Push/pop O(1). **Game:** undo, UI screen stack, AI state stack, expression eval. **UE:** `TArray` as a stack. 

### 3.4 Queues (FIFO)
- Enqueue/dequeue O(1). **Game:** task/command queues, spawn waves, network message buffers, BFS frontier. **UE:** `TQueue` (lock-free SPSC variant exists for threads).

### 3.5 Hash Tables
- Average O(1) lookup/insert. **Game:** ID→Actor maps, gameplay tag lookups, caches. **UE:** `TMap`/`TSet`. *The* workhorse — learn collisions, load factor, hashing.

### 3.6 Trees
- Hierarchical; balanced search trees O(log n). **Game:** scene/transform hierarchy, behavior trees, BSP, spatial partition (quad/oct-trees). **UE:** Behavior Trees, scene graph, octrees in culling.

### 3.7 Graphs
- Nodes + edges; BFS/DFS, Dijkstra/A*. **Game:** pathfinding (navmesh = graph), quest dependency, dialogue trees, ability prerequisite graphs. **UE:** Navigation system is graph search under the hood.

### 3.8 Heaps / Priority Queues
- O(log n) insert/extract-min. **Game:** A* open set, event scheduling, timed abilities. **UE:** `TArray::Heapify`/`HeapPush`.

**Data Structures exercises:**
1. Implement stack, queue, singly linked list, and a simple hash map from scratch in plain C++.
2. For 10 game scenarios, pick the best structure and justify with Big-O.
**Mini-project:** Build an A* pathfinder on a 2D grid using your own priority queue (graph + heap + algorithm in one).

---

## Algorithms

### 3.9 Searching
- Linear O(n) vs Binary O(log n) (sorted only). **Game:** finding an item, range queries. Practice both.

### 3.10 Sorting
- Bubble/selection/insertion O(n²) (teaching), merge/quick O(n log n) (real). **Game:** sort scores, draw order, loot rarity. **UE:** `Algo::Sort`, `TArray::Sort`. Understand stability and when each is used.

### 3.11 Recursion
- A function calling itself with a base case. **Game:** tree traversal (scene graph, BT), flood fill, procedural generation. Master base case + progress + call stack cost.

### 3.12 Time Complexity, 3.13 Space Complexity, 3.14 Big-O Notation
- **WHAT:** A vocabulary (O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ)) for how cost grows with input.
- **WHY:** "Works on my 5-enemy test, dies at 5000 enemies" is a complexity failure.
- **UNREAL link:** Tick logic that's O(n²) over actors tanks frame rate; choosing `TMap` over nested loops is Big-O in action.
- **SWE link:** Universal performance language; required in interviews.
- **EXAMPLE:** Nested loops over all actors = O(n²); spatial hashing makes it ~O(n).
- **EXERCISES:** Label the Big-O of 20 snippets; optimize an O(n²) collision check to O(n).
- **MISTAKES:** Premature optimization; ignoring constants when n is tiny; assuming hash is always O(1).

**Algorithms mini-project:** Implement and benchmark bubble vs merge vs quick sort on 100k elements; graph the timings to *see* Big-O.

---

## Software Design

### 3.15 SOLID Principles
- **S**ingle Responsibility — one reason to change. **Game:** separate `HealthComponent` from `MovementComponent`.
- **O**pen/Closed — open to extend, closed to modify. **Game:** add new weapon types via subclasses/data, not by editing a switch.
- **L**iskov Substitution — subtypes must honor the base contract. **Game:** any `AEnemy` usable wherever base is expected.
- **I**nterface Segregation — small focused interfaces. **Game:** `IInteractable`, `IDamageable` separate.
- **D**ependency Inversion — depend on abstractions. **Game:** systems depend on `IInventory`, not a concrete class.
- **UE link:** Components, interfaces (`UINTERFACE`), subsystems embody SOLID.

### 3.16 DRY (Don't Repeat Yourself)
- One source of truth. **Game:** centralize damage formula; don't copy it into every weapon.

### 3.17 KISS (Keep It Simple)
- Simplest thing that works. **Game:** don't build an ECS for a 3-enemy jam game.

### 3.18 YAGNI (You Aren't Gonna Need It)
- Don't build for imagined futures. **Game:** don't add multiplayer hooks to a single-player prototype "just in case."

### 3.19 Design Patterns
- **WHAT:** Named, reusable solutions to recurring problems.
- **Most relevant to games/UE:**
  - **Observer** (events/delegates) → UE `Delegates`/`Multicast`.
  - **State** → AI/animation state machines.
  - **Component** → UE `UActorComponent`.
  - **Factory** → spawning systems, `SpawnActor`.
  - **Singleton** (use sparingly) → managers; UE prefers **Subsystems**.
  - **Command** → input/undo/replay.
  - **Object Pool** → bullets/particles (perf).
  - **Strategy** → swappable AI behaviors.
  - **Flyweight** → shared item data → UE **Data Assets**.
- **MISTAKES:** Pattern-itis (forcing patterns); singletons everywhere; not recognizing UE already gives you the pattern.

---

## Software Architecture (intro)

### 3.20 Layered Architecture
- Separate concerns into layers (presentation/logic/data). **Game:** UI ↔ gameplay ↔ data layers; don't let UI mutate core state directly.

### 3.21 Event-Driven Systems
- Components communicate via events, not direct calls → loose coupling. **UE:** delegates, Gameplay Events, Gameplay Tags. **Game:** "OnEnemyDied" event many systems react to (score, loot, quests).

### 3.22 Component-Based Architecture
- Build entities by composing reusable components. **UE:** the entire Actor-Component model. **Game:** `Health + Movement + Inventory + AI` composed onto one Actor.

### ✅ Phase 3 Milestone Assessment
- [ ] Implement core data structures from scratch and explain each one's Big-O.
- [ ] Build a **grid-based A* pathfinding visualizer** (console or simple) using your own structures.
- [ ] Refactor a messy 500-line class into SOLID-compliant pieces and write *why* each change helps.
- [ ] Given 10 game features, name the data structure + pattern you'd use and defend it.

---
---

# PHASE 4 — Modern C++ (C++11 → C++20 for Unreal Devs)

**Estimated study hours:** 80–120 hours
**Expected outcome:** You write idiomatic modern C++, understand smart pointers and move semantics, and crucially **know which standard-library features UE replaces with its own** — so you write *Unreal-idiomatic* code, not generic C++.

> **Why now?** Old C++ is dangerous (manual memory everywhere). Modern C++ (RAII + smart pointers + move semantics) is how professionals avoid whole bug classes. And UE has *its own* modern-C++ flavored toolset; you need both views.

### 4.1 `auto`
- Type inference. **UE:** used, but UE style prefers explicit types in many places for clarity (esp. in headers/APIs). Use `auto` for obvious/iterator cases.

### 4.2 `nullptr`
- Type-safe null. Always use over `NULL`/`0`. **UE:** `nullptr` everywhere; pair with `IsValid()` for UObjects.

### 4.3 Smart Pointers (RAII ownership)
- `unique_ptr` (sole owner), `shared_ptr` (ref-counted), `weak_ptr` (non-owning). **WHY:** automatic, exception-safe cleanup.
- **UE equivalents (critical):**
  - For **UObjects**: do **not** use std smart pointers. Use `UPROPERTY()` raw pointers (GC-tracked), `TObjectPtr<T>` (modern editor-friendly), `TWeakObjectPtr<T>`, `TSoftObjectPtr<T>`.
  - For **non-UObjects**: `TUniquePtr`, `TSharedPtr`, `TSharedRef`, `TWeakPtr` (UE's versions).
- **MISTAKES:** Using `std::shared_ptr` for UObjects; using raw UObject pointers without `UPROPERTY` (dangling after GC).

### 4.4 Move Semantics & 4.5 Rvalue References
- Transfer resources instead of copying (`std::move`, `&&`). **WHY:** huge perf wins for big objects/containers. **UE:** `MoveTemp` is UE's `std::move`; `TArray` move-appends. Understand Rule of 5.

### 4.6 Lambdas
- Inline anonymous functions with captures. **UE:** used in async tasks, `AsyncTask`, delegates (`BindLambda`), `Algo::` calls. **MISTAKES:** capturing `this`/`&` into async work that outlives the object → dangling.

### 4.7 Range-based for loops
- `for (auto& x : container)`. **UE:** works with `TArray`/`TMap`. Prefer `const auto&` to avoid copies.

### 4.8 `constexpr`
- Compile-time computation. **UE:** used for compile-time constants; complements UE's macros.

### 4.9–4.11 STL: Containers & Algorithms Library
- `vector, map, unordered_map, set, string, array`, plus `<algorithm>` (`sort, find, transform, accumulate`).
- **CRITICAL UE replacement table:**

| STL | UE equivalent | Why UE has its own |
|---|---|---|
| `std::vector` | `TArray` | Engine integration, serialization, allocators |
| `std::map` | `TMap` | Reflection, perf, allocator control |
| `std::unordered_map` | `TMap` (hashed) / `TSet` | Same |
| `std::string` | `FString`/`FName`/`FText` | Localization, hashing, perf |
| `std::shared_ptr` | `TSharedPtr` / GC `UPROPERTY` | GC integration |
| `std::function` | `TFunction`/delegates | Reflection, networking |
| `std::sort` | `Algo::Sort`/`TArray::Sort` | Container integration |

- **Rule of thumb in UE code:** use UE containers/strings, not STL, for engine-facing code. Use STL only in isolated, non-engine modules if ever.

### 4.12 Multithreading Fundamentals
- Threads, data races, mutexes, atomics, the idea of thread-safety. **UE:** `FRunnable`, `AsyncTask`, `TaskGraph`, `ParallelFor`, `FCriticalSection`. **Rule:** most gameplay/UObject work must stay on the **game thread**; offload heavy compute carefully.
- **MISTAKES:** Touching UObjects/AActors from worker threads; data races; deadlocks.

### Unreal Coding Standards (reinforce)
- Prefixes (`A`, `U`, `F`, `E`, `I`, `T`, `b` for bools), PascalCase, `UPROPERTY/UFUNCTION` macros, no `using namespace std`, prefer UE types. Read Epic's standard end-to-end.

### ✅ Phase 4 Milestone Assessment
- [ ] Rewrite a Phase-2 manual-memory project using smart pointers + move semantics (zero leaks under a sanitizer).
- [ ] Produce a personal "STL → UE equivalents" cheat-sheet from memory.
- [ ] Write a small multithreaded program (e.g., parallel sum) with correct synchronization.
- [ ] Explain when to use `TObjectPtr` vs `TWeakObjectPtr` vs `TSoftObjectPtr`.

---
---

# PHASE 5 — Unreal Engine C++ Foundations

**Estimated study hours:** 150–220 hours
**Expected outcome:** You translate your Blueprint intuition into C++: you understand UObject, the reflection/GC system, and the Gameplay Framework, and you can build Actors, Components, and Subsystems in C++ and expose them to Blueprint correctly.

> **The mindset shift:** In Blueprint you *placed nodes*. In C++ you *define the types and rules* that Blueprint (and designers) build on. You're moving from "user of the framework" to "author of the framework."

For each topic: **Blueprint equivalent → C++ equivalent → when to use each.**

### 5.1 Unreal Architecture (the big picture)
- Engine → Modules → GameInstance → World → Levels → Actors → Components. Understand the object ownership/lifetime graph.
- **When C++ vs BP:** C++ for core systems, performance, base classes; BP for content, tweaking, designer iteration. **Best practice: C++ base classes + Blueprint subclasses.**

### 5.2 UObject
- **WHAT:** The base of UE's object system — gives reflection, serialization, GC, networking hooks.
- **BP↔C++:** Every Blueprint-spawnable thing derives from UObject. In C++ you derive `UCLASS()` types.
- **Use:** UObjects for managed game objects; plain C++ structs/classes for pure data/algorithms.

### 5.3 UClass & 5.6 Reflection System
- **WHAT:** UE's reflection (powered by UHT) makes C++ types visible to the editor, Blueprint, serialization, and networking via macros.
- **BP↔C++:** This is *why* your C++ shows up in Blueprint at all.
- **Use:** Always, for engine-facing types.

### 5.4 UPROPERTY & 5.5 UFUNCTION
- **WHAT:** Macros exposing members/functions to reflection (editor visibility, BP access, replication, GC tracking).
- **BP↔C++:** `UPROPERTY(EditAnywhere, BlueprintReadWrite)` = a Blueprint-editable variable; `UFUNCTION(BlueprintCallable)` = a node designers can call.
- **Use:** `UPROPERTY` on *every* UObject pointer you want GC to keep; specifiers control exposure.
- **MISTAKES:** Forgetting `UPROPERTY` → GC nukes your pointer; wrong specifiers; exposing too much to BP.

### 5.7 Garbage Collection
- **WHAT:** UE periodically frees UObjects no longer referenced by any `UPROPERTY`/root.
- **BP↔C++:** Hidden in BP; explicit concern in C++.
- **Use:** Rely on it for UObjects; use `TWeakObjectPtr` to reference without keeping alive; never `delete` UObjects.

### 5.8 Actors & 5.9 Components
- **WHAT:** `AActor` = something placeable in a level; `UActorComponent`/`USceneComponent` = reusable behavior/transform attached to actors.
- **BP↔C++:** You already add components in BP; in C++ you `CreateDefaultSubobject` in the constructor.
- **Use:** Actor for world entities; Components for composable behavior (favor composition!).

### 5.10 Subsystems
- **WHAT:** Engine-managed singletons with defined lifetimes (Game Instance, World, Local Player, Editor subsystems).
- **BP↔C++:** Modern, clean replacement for manual singletons/managers.
- **Use:** Global services (save manager, audio director, matchmaking) → Subsystems, *not* hand-rolled singletons.

### 5.11 Game Framework, 5.12 Game Modes, 5.13 Player Controllers, 5.14 Pawns, 5.15 Character Classes
- **WHAT:** The skeleton of every UE game:
  - `AGameModeBase` — rules (server-only).
  - `AGameStateBase` / `APlayerState` — replicated game/player data.
  - `APlayerController` — the player's intent/input, possesses pawns.
  - `APawn` — a controllable entity; `ACharacter` — pawn + movement + capsule + mesh.
- **BP↔C++:** You've used these in BP; in C++ you define base classes and override `BeginPlay`, `Tick`, `SetupPlayerInputComponent`, etc.
- **Use:** GameMode for rules; Controller for input/possession; Character for player/NPC bodies. Know the **possession** and **replication ownership** rules early (saves multiplayer pain later).

**Per-topic exercises (do all in C++ with BP subclasses):**
1. Create an `AActor` in C++ with a mesh + a custom `UActorComponent` you wrote.
2. Expose `UPROPERTY`/`UFUNCTION` and drive them from a Blueprint child.
3. Make a `UGameInstanceSubsystem` "GameEventBus" with a multicast delegate.
4. Build a `ACharacter` with Enhanced Input bindings set up in C++.
5. Implement a `UInterface` (`IInteractable`) and call it polymorphically.

### ✅ Phase 5 Milestone Assessment
- [ ] Build a **C++-first "Interaction System"**: base `AActor` + `UInteractableComponent` + `IInteractable` interface, exposed to BP, used by a `ACharacter` you wrote in C++.
- [ ] Explain GC + `UPROPERTY` to a Blueprint dev and demonstrate a dangling-pointer crash, then fix it.
- [ ] For 8 features, decide C++ vs Blueprint and justify.
- [ ] Convert one of your existing Blueprint-only systems into a C++ base class + BP subclass.

---
---

# PHASE 6 — Professional Unreal Development

**Estimated study hours:** 250–400 hours
**Expected outcome:** You build production-grade gameplay systems: ability systems, networked multiplayer, save/load, data-driven content, and AI — the systems shipped games are made of.

> **Why now?** You finally have the language + CS + framework foundations to build *real* systems correctly, not just make them "work." This is where you become genuinely employable.

### 6.1 Gameplay Ability System (GAS)
- **WHAT:** Epic's framework for abilities, attributes, effects, cooldowns, and tags — built for scalable, networked gameplay.
- **WHY:** Standardizes complex, replicated gameplay logic; used in many AAA titles.
- **Topics:** `AbilitySystemComponent`, `GameplayAbility`, `AttributeSet`, `GameplayEffect`, `GameplayCue`, prediction.
- **MISTAKES:** Using GAS for trivial games (overkill); ignoring its replication/prediction model; fighting tags instead of embracing them.

### 6.2–6.4 Networking, Replication, Multiplayer Architecture
- **WHAT:** Client-server model, authority, `Replicated`/`RepNotify`, RPCs (`Server`/`Client`/`Multicast`), relevancy, prediction, lag compensation.
- **WHY:** Multiplayer is a top industry demand and the hardest gameplay domain.
- **UE:** `UPROPERTY(Replicated)`, `GetLifetimeReplicatedProps`, `DOREPLIFETIME`, `bReplicates`, network roles.
- **MISTAKES:** Trusting clients (cheating/security); replicating everything (bandwidth); doing authoritative logic on clients; not thinking about "who owns this."

### 6.5 Save Systems
- **WHAT:** Persisting game state. **UE:** `USaveGame`, `SaveGameToSlot`, serialization, versioning.
- **WHY:** Players expect persistence; versioning prevents save-breaking on updates.
- **MISTAKES:** Saving raw pointers; no version migration; saving on the game thread causing hitches.

### 6.6–6.8 Asset Management, Data Assets, Gameplay Tags
- **WHAT:** Async loading, soft references, the Asset Manager; **Data Assets / Data Tables** for data-driven design; **Gameplay Tags** for hierarchical labeling.
- **WHY:** Memory budgets, scalability, and designer-friendly content pipelines.
- **UE:** `UPrimaryDataAsset`, `TSoftObjectPtr`, `FGameplayTag`.
- **MISTAKES:** Hard-referencing huge assets (memory bloat); hardcoding data that should be in tables; stringly-typed code instead of tags.

### 6.9–6.12 AI Systems, Behavior Trees, EQS
- **WHAT:** `AAIController`, **Behavior Trees** + **Blackboard**, **Environment Query System** (spatial reasoning), Perception (sight/hearing), navmesh.
- **WHY:** Believable NPCs; reuses your trees/graphs/state knowledge from Phase 3.
- **MISTAKES:** Logic-bombing one giant BT; ignoring EQS for positioning; expensive perception ticking.

### 6.13–6.14 Animation Systems, State Machines
- **WHAT:** AnimBlueprints, AnimGraph, state machines, blend spaces, **Animation Blueprint in C++** (`UAnimInstance`), Motion Matching (modern), control rig basics.
- **WHY:** Movement/animation feel is central to game quality.
- **MISTAKES:** Heavy logic in AnimBP event graph; not separating animation *data* from gameplay *state*.

**Professional project examples (pick 2–3):**
- A **GAS-based ability prototype** (dash, fireball with cooldown, a shield that absorbs damage via GameplayEffects).
- A **2–4 player co-op** prototype with replicated movement, pickup, and a shared objective.
- A **data-driven enemy system**: enemy stats/abilities defined in Data Assets, spawned by waves, with BT/EQS AI.

### ✅ Phase 6 Milestone Assessment
- [ ] Ship a **vertical slice**: a playable level with a C++ gameplay system, AI enemies (BT+EQS), save/load, and data-driven content.
- [ ] Build and explain a **listen-server multiplayer** prototype with correct authority and replication.
- [ ] Justify when GAS is worth it vs a custom ability component.

---
---

# PHASE 7 — Software Engineering for Unreal Developers

**Estimated study hours:** 100–150 hours (ongoing)
**Expected outcome:** You work like a professional engineer on a team: version control, reviews, testing, CI/CD, and profiling — the difference between "can code" and "is hireable on a team."

> **Why now?** You can build systems; now build them *the way studios do*. These skills are what get you promoted from junior to mid/senior.

### 7.1–7.4 Git, GitHub, Branching, Pull Requests
- **WHAT:** Version control, branching strategies (trunk-based, GitFlow), PR workflow.
- **UE specifics:** Large binary assets → **Git LFS**, or **Perforce** (industry standard for AAA). `.gitignore`/`.gitattributes` for UE; never commit `Binaries/Intermediate/Saved`.
- **MISTAKES:** Committing the whole `Saved`/`Intermediate`; binary merge conflicts (use file locking/Perforce); giant unfocused PRs.

### 7.5 Code Reviews
- **WHAT:** Structured peer feedback; giving and receiving it well.
- **WHY:** Catches bugs, spreads knowledge, enforces standards.
- **MISTAKES:** Nitpicking style a linter should catch; ego over correctness; rubber-stamping.

### 7.6 Refactoring
- **WHAT:** Improving structure without changing behavior; done continuously, backed by tests.
- **WHY:** Code rots; refactoring keeps it changeable.
- **MISTAKES:** Refactor + feature in one PR; refactoring without tests.

### 7.7–7.9 Unit Testing, Integration Testing, CI/CD
- **WHAT:** **Automation:** UE **Automation Spec** / `FAutomationTestBase`, functional tests, Gauntlet. CI runs builds + tests automatically (Jenkins, GitHub Actions, TeamCity).
- **WHY:** Confidence to change code; catch regressions early.
- **MISTAKES:** No tests for gameplay-critical math; flaky tests; no automated build.

### 7.10 Build Systems
- **WHAT:** UBT/UHT, modules, `.Build.cs`/`.Target.cs`, packaging, cooking.
- **WHY:** You must control how the game builds and ships across platforms.
- **MISTAKES:** Monolithic single module; not understanding cook/package failures.

### 7.11–7.13 Profiling, Performance & Memory Optimization
- **WHAT:** **Unreal Insights**, `stat` commands, `STAT`/`SCOPE_CYCLE_COUNTER`, GPU/CPU profiling, memory profiling (LLM), draw calls, tick optimization.
- **WHY:** "Make it work, make it right, make it fast" — perf is a senior skill and shipping requirement.
- **MISTAKES:** Optimizing without profiling first; everything on Tick; ignoring memory; micro-optimizing cold paths.

**Real-world AAA workflow to internalize:**
`Task (Jira) → branch → implement with tests → self-review → PR → code review → CI green → merge → QA → profile → ship`. Daily standups, milestone builds, and certification for consoles.

### ✅ Phase 7 Milestone Assessment
- [ ] Set up a UE project on Git/Perforce with correct ignore rules and LFS.
- [ ] Write automation tests for a gameplay system and wire a CI pipeline that builds + runs them.
- [ ] Profile a deliberately slow scene with Unreal Insights and document the fixes + before/after numbers.
- [ ] Run a real PR review cycle (even solo: review your own diff critically).

---
---

# PHASE 8 — System Design & Architecture

**Estimated study hours:** 120–180 hours (mostly reading, designing, reviewing)
**Expected outcome:** You design large systems, reason about trade-offs explicitly, and communicate architecture clearly. You think like a Tech Lead/Architect, not just a coder.

> **The shift:** Juniors ask "how do I implement X?" Architects ask "what *should* X be, how will it change, who depends on it, and what does it cost?" This phase trains that.

### 8.1 Large-Scale Software Design
- Decomposition into modules with clear boundaries and contracts; managing coupling/cohesion; designing for change.
- **Trade-off thinking:** every decision is a trade (flexibility vs simplicity, perf vs readability, build time vs modularity). Always name the trade.

### 8.2 Game Architecture
- High-level structure of a game: core loop, systems, data flow, ownership. Example layered view:

```
            ┌──────────────────────────────┐
            │        Presentation           │  UI (UMG), VFX, Audio, Input
            └──────────────┬───────────────┘
                           │ events / view-models
            ┌──────────────▼───────────────┐
            │        Gameplay Systems        │  Abilities, AI, Combat, Inventory
            └──────────────┬───────────────┘
                           │ interfaces / events
            ┌──────────────▼───────────────┐
            │        Core / Services         │  Subsystems: Save, Net, Config, EventBus
            └──────────────┬───────────────┘
                           │
            ┌──────────────▼───────────────┐
            │        Data Layer              │  Data Assets, Tables, Save files
            └──────────────────────────────┘
```
Rule: dependencies point **downward**; upper layers know lower abstractions, never the reverse.

### 8.3 Plugin Architecture
- Package features as **UE Plugins/Modules** with public APIs and private impl. Enables reuse across projects and team parallelism.
- **Trade-off:** more isolation/reuse vs more boilerplate and versioning.

### 8.4 Modular Architecture
- Split the game into UE **modules** (`.Build.cs`) with explicit dependencies → faster builds, enforced boundaries, clearer ownership.

### 8.5 Event Systems
- Decouple producers from consumers via an event bus / delegates / Gameplay Messaging Subsystem.

```
[Combat] --OnEnemyKilled--> (Event Bus) --> [Score] [Quests] [Audio] [Achievements]
   producer knows nothing about consumers  -> loose coupling, easy to extend
```
- **Trade-off:** flexibility vs traceability (events can make control flow harder to follow/debug).

### 8.6 Dependency Management
- Depend on **interfaces**, inject dependencies, avoid hidden globals. **UE:** interfaces + subsystems as injection points.
- Watch for circular module dependencies (a real UBT failure).

### 8.7 Service-Oriented Thinking
- Treat capabilities as services with contracts (SaveService, MatchmakingService). Each can evolve/replace independently. Bridges to backend/cloud (Phase 9).

### 8.8 Scalable Gameplay Systems
- Design for 10× content/players: data-driven config, pooling, spatial partitioning, batching, avoiding per-frame O(n²), LOD for logic (tick throttling by distance).

### How Senior Engineers Think (codify this)
1. **Clarify the real problem** before solutions.
2. **Enumerate options**, list trade-offs, pick deliberately.
3. **Design for change**, not perfection.
4. **Make the implicit explicit** (contracts, ownership, invariants).
5. **Optimize for the team and the future maintainer**, not their own cleverness.
6. **Measure** before optimizing.
7. **Write it down** (design docs, ADRs — Architecture Decision Records).

### ✅ Phase 8 Milestone Assessment
- [ ] Write a **design doc** (with ASCII diagrams + trade-offs + ADRs) for a non-trivial system (e.g., a modular inventory + crafting + economy).
- [ ] Refactor one of your games into clean modules/plugins with explicit dependencies.
- [ ] Present your architecture to someone and defend every trade-off.

---
---

# PHASE 9 — Advanced Engineering Topics

**Estimated study hours:** 150–300+ hours (specialize; you won't master all)
**Expected outcome:** Breadth across engine-level and distributed-systems topics, with depth in the areas your target role needs.

> **Reality check:** Nobody masters all of this. Use the role table to choose depth.

### 9.1 Engine Programming
- Modifying/extending the engine itself: custom modules, editor tooling, engine source builds, gameplay debugger extensions.

### 9.2 Rendering Pipeline Basics
- GPU pipeline, draw calls, materials/shaders (HLSL basics), render passes, RHI overview, performance (overdraw, batching). Deep specialization on its own.

### 9.3 Memory Allocators
- Custom allocators, pools, arenas, fragmentation; UE's `FMemory`/`MallocBinned`. Matters for console/perf-critical work.

### 9.4–9.5 Concurrency & Multithreading (advanced)
- Task graph, job systems, lock-free structures, `ParallelFor`, async asset streaming, thread-safety patterns. Game thread vs render thread vs RHI thread.

### 9.6 ECS Concepts
- Entity-Component-System and data-oriented design; cache-friendly layouts; UE's **Mass Entity** framework for large agent counts. Contrast with Actor/Component model.

### 9.7 Network Architecture (advanced)
- Authoritative servers, rollback/prediction, replication graph, relevancy, scaling sessions, dedicated server fleets.

### 9.8–9.10 Backend Integration, Cloud Services, Dedicated Servers
- REST/gRPC/WebSockets from UE, online subsystems (EOS, Steam), matchmaking, leaderboards, player accounts, containerized dedicated servers, autoscaling, observability.

### Which topics for which role

| Topic | Mid-level | Senior | Lead | Architect |
|---|---|---|---|---|
| Engine programming (modules/tools) | Helpful | Yes | Yes | Yes |
| Rendering basics | Awareness | Some depth | Awareness | Awareness + trade-offs |
| Memory allocators | Awareness | Yes (perf work) | Yes | Yes |
| Concurrency/multithreading | Basic | Strong | Strong | Strong + design |
| ECS / data-oriented | Awareness | Some | Yes | Yes (when to use) |
| Network architecture | Basic replication | Strong | Strong | Designs it |
| Backend/cloud/dedicated servers | Awareness | Integrate | Owns integration | Designs whole stack |

**Guidance:**
- **Mid-level:** breadth + solid gameplay + basic networking/perf.
- **Senior:** deep in 1–2 areas (e.g., networking or rendering or systems), strong perf/concurrency.
- **Lead:** above + people/process + cross-system ownership + mentoring.
- **Architect:** above + whole-stack design, backend/cloud, long-term trade-offs, org-wide standards.

### ✅ Phase 9 Milestone Assessment
- [ ] Pick **one** specialization and build a substantial demo (e.g., a replication-graph-optimized multiplayer test, or a custom render feature, or a Mass-based crowd of 5,000 agents).
- [ ] Integrate a backend service (auth + leaderboard) into a UE game running on a dedicated server.

---
---

# PHASE 10 — Portfolio & Career Roadmap

**Estimated study hours:** integrated across all phases (the projects *are* the phases' capstones)
**Expected outcome:** A portfolio that proves, project by project, your growth from C++ basics to architect-level systems.

> **Hiring truth:** A focused, well-documented portfolio beats a long CV. Each project should have a README with architecture diagrams, trade-offs, and a short demo video. Quality > quantity.

---

### Project 1 — Beginner C++ Console Game
- **Features:** Text RPG: character creation, turn-based combat loop, simple inventory, save to file.
- **Architecture:** Procedural → light OOP; single module; functions for systems.
- **Folder structure:**
```
/Project1_ConsoleRPG
  /src   (main.cpp, game.cpp/.h, combat.cpp/.h, inventory.cpp/.h)
  /data  (enemies.txt, items.txt)
  README.md
```
- **Tech:** Standard C++, file I/O, Visual Studio/CMake.
- **Learning objectives:** Phases 1–2 — control flow, functions, classes, memory basics, organization.

### Project 2 — Object-Oriented C++ Project
- **Features:** A small simulation (e.g., an ecosystem or auto-battler): polymorphic entities, an event system, custom data structures, unit tests.
- **Architecture:** OOP + SOLID; your own `TArray`-like container; observer pattern for events.
- **Folder structure:**
```
/Project2_OOP
  /include  (entity.h, world.h, events.h, containers.h)
  /src
  /tests
  CMakeLists.txt
  README.md
```
- **Tech:** Modern C++ (smart pointers, templates, move), a test framework (Catch2/GoogleTest).
- **Learning objectives:** Phases 2–4 — OOP pillars, patterns, modern C++, testing.

### Project 3 — Hybrid Blueprint + C++ Unreal Project
- **Features:** A polished mechanic (e.g., interaction + inventory + simple combat) with **C++ base classes and Blueprint subclasses**, exposed `UPROPERTY/UFUNCTION`, a custom Subsystem.
- **Architecture:** C++ core systems; BP for content/tuning; component-based.
- **Folder structure:**
```
/Project3_HybridUE/Source/MyGame
  /Public  (Characters, Components, Subsystems, Interfaces)
  /Private (mirrors Public)
  MyGame.Build.cs
/Content/Blueprints (BP subclasses of C++ classes)
README.md (BP↔C++ decisions)
```
- **Tech:** UE5, C++, Enhanced Input, UMG.
- **Learning objectives:** Phase 5 — UObject, reflection, gameplay framework, BP/C++ boundary.

### Project 4 — Single-Player Production-Level Game (vertical slice)
- **Features:** One polished level: AI (BT+EQS), data-driven enemies/items (Data Assets), save/load, UI, audio, a C++ gameplay system, profiled to a frame budget.
- **Architecture:** Layered + modular; subsystems for services; event bus; pooling.
- **Folder structure:**
```
/Project4_SinglePlayer/Source
  /CoreSystems (module)
  /Gameplay    (module)
  /UI          (module)
/Content (organized by feature)
/Config
/Docs (design docs, diagrams)
```
- **Tech:** UE5, GAS (optional), Data Assets, Unreal Insights, automation tests.
- **Learning objectives:** Phases 6–7 — real systems, testing, profiling, modular structure.

### Project 5 — Multiplayer Game
- **Features:** 2–8 player session: replicated movement/combat, authoritative server logic, lobby/matchmaking, save of progression, anti-cheat-aware design.
- **Architecture:** Client-server, replication graph (if scaling), dedicated server build, backend hooks (leaderboard/accounts).
- **Folder structure:** modular as above + `/DedicatedServer` config + `/Backend` (if any).
- **Tech:** UE5 networking, Online Subsystem (EOS/Steam), dedicated server, CI for server builds.
- **Learning objectives:** Phases 6 & 9 — networking, replication, backend/cloud, dedicated servers.

### Project 6 — Architect-Level Modular System
- **Features:** A reusable **plugin** (e.g., a complete, documented Quest System or Ability framework or Inventory+Economy) usable across projects, with a clean public API, tests, samples, and docs.
- **Architecture:** Plugin/module boundaries, dependency inversion, extensibility points, versioning, ADRs.
- **Folder structure:**
```
/Plugins/MyAwesomeSystem
  /Source/MyAwesomeSystem
    /Public  (clean API)
    /Private
  /Content (sample content)
  MyAwesomeSystem.uplugin
  /Docs (architecture.md, ADRs, diagrams)
  README.md
```
- **Tech:** UE5 plugin system, automation tests, semantic versioning.
- **Learning objectives:** Phase 8 — architecture, modularity, API design, documentation, trade-offs.

---
---

# Learning Schedules

> Hours assume focused, deliberate practice. Adjust to your real availability. **Consistency beats intensity** — 2 focused hours daily > 14 hours one weekend.

## 3-Month Plan (Foundations Sprint) — ~15–20 hrs/week, goal: solid programmer
| Month | Focus | Weekly goals | Milestone |
|---|---|---|---|
| 1 | Phase 1 | Complete 5 topics/week with exercises; daily small program | Console Mini-RPG (Phase 1 assessment) |
| 2 | Phase 2 (part 1) | Memory model, pointers/references, classes | Multi-file OOP program; pointer fluency |
| 3 | Phase 2 (part 2) + start Phase 3 | OOP pillars, templates; begin data structures | Console Dungeon Crawler |
**Expected skill level after 3 months:** Confident structured + OOP C++ programmer (not yet Unreal C++). *Junior-programmer foundations.*

## 6-Month Plan — continue from month 3
| Month | Focus | Monthly goal | Milestone |
|---|---|---|---|
| 4 | Finish Phase 3 (CS) | Data structures + Big-O + SOLID/patterns | A* pathfinder project |
| 5 | Phase 4 (Modern C++) | Smart pointers, move, STL↔UE map, threads | Refactor old project with smart pointers |
| 6 | Phase 5 start (UE C++) | UObject, UPROPERTY/UFUNCTION, Actors/Components | C++ Interaction System (BP subclass) |
**Expected skill level after 6 months:** Can write Unreal C++ confidently; understands the framework. *Junior Unreal C++ developer / employable for junior roles.*

## 12-Month Plan
| Months | Focus | Goal | Milestone |
|---|---|---|---|
| 7–8 | Finish Phase 5 + Phase 6 (gameplay/AI/save/data) | Build real systems | Project 3 (Hybrid) + start Project 4 |
| 9 | Phase 6 networking + Phase 7 (Git/tests/profiling) | Multiplayer basics + pro workflow | Listen-server prototype; CI + tests |
| 10–11 | Finish Project 4 (single-player vertical slice) | Ship a polished slice | Project 4 complete, profiled |
| 12 | Phase 8 (architecture) + portfolio polish | Design docs + README/videos | Portfolio site + Projects 1–4 documented |
**Expected skill level after 12 months:** Solid **mid-level-capable** Unreal C++ developer with a real portfolio. *Employable for junior→mid roles.*

## 24-Month Plan
| Months | Focus | Goal | Milestone |
|---|---|---|---|
| 13–15 | Project 5 (Multiplayer) + advanced networking | Replication mastery | Shipped multiplayer prototype + backend |
| 16–18 | Phase 9 specialization (pick one: networking / rendering / systems / engine) | Depth in one area | Substantial specialization demo |
| 19–21 | Project 6 (Architect-level plugin) + Phase 8 deep | Reusable, documented framework | Published plugin with ADRs |
| 22–24 | Leadership skills, mentoring, system design interviews, OSS contributions | Lead/architect readiness | Lead a small project/contribute to UE OSS; mock architecture interviews |
**Expected skill level after 24 months:** **Senior-capable** engineer trending toward **Tech Lead / Architect**, with a portfolio spanning beginner C++ → architect-level systems.

---
---

# Resource Recommendations

> Ranked Beginner → Advanced within each category. You don't need all of them — pick one primary per phase and go deep.

### Books
**Beginner:**
- *C++ Primer* — Lippman (thorough beginner→intermediate).
- *Programming: Principles and Practice Using C++* — Bjarne Stroustrup (foundations from C++'s creator).
- *Head First Design Patterns* (accessible patterns; Java examples but ideas transfer).

**Intermediate:**
- *Effective C++* and *Effective Modern C++* — Scott Meyers (must-read for idiomatic modern C++).
- *Clean Code* — Robert C. Martin (with caveats; great on craft).
- *The Pragmatic Programmer* — Hunt & Thomas (engineering mindset).
- *Game Programming Patterns* — Robert Nystrom (FREE online; *essential* for game devs).
- *Introduction to Algorithms (CLRS)* or *Grokking Algorithms* (gentler) for Phase 3.

**Advanced:**
- *C++ Concurrency in Action* — Anthony Williams.
- *Game Engine Architecture* — Jason Gregory (*the* engine bible).
- *Designing Data-Intensive Applications* — Kleppmann (backend/architecture, Phase 8–9).
- *Real-Time Rendering* — Akenine-Möller et al. (rendering specialization).

### Courses
- **Beginner:** learncpp.com (FREE, best structured C++ tutorial online); Harvard **CS50** (CS foundations).
- **Intermediate:** Stephen Ulibarri's Unreal C++ courses (Udemy); Tom Looman's **Unreal Engine C++ Pro** course/blog.
- **Advanced:** Epic's official learning portal (Dev Community), specialized networking/GAS courses.

### Documentation
- **Unreal:** Epic Dev Community docs, [Unreal C++ API reference], Epic **Coding Standard**.
- **C++:** [cppreference.com](https://cppreference.com) (authoritative), ISO C++ Core Guidelines.

### YouTube Channels
- **Beginner:** The Cherno (C++ + game engine series — excellent), CodeBeauty.
- **Unreal:** Tom Looman, Ryan Laley (GAS/AI), Cobra Code, Vince Petrelli, Druid Mechanics (Stephen Ulibarri), Alex Forsythe (UE architecture deep-dives — *highly recommended* for understanding the framework).
- **CS/Architecture:** ArjanCodes (design), CodeAesthetic, ByteByteGo (system design).

### Practice Websites
- **Beginner:** Codewars, Exercism (C++ track), HackerRank.
- **Intermediate/Advanced:** LeetCode (DS&A + interviews), Advent of Code (annual, fun), Project Euler (math/algorithms).

### GitHub Repositories
- **Unreal:** Epic's **Lyra** sample (modern AAA-style UE architecture — study it), ActionRPG sample, Tom Looman's **ActionRoguelike** course repo (excellent C++ UE reference).
- **Engine:** The **Unreal Engine source** itself (request access via Epic) — read it; it's the best UE C++ textbook.
- **C++:** awesome-cpp, awesome-modern-cpp lists.

---
---

# FINAL DELIVERABLES

## 1. Visual Roadmap (ASCII)

```
                    UNREAL ENGINE C++ → ARCHITECT MASTERY MAP

  [START: Strong Blueprint Dev, Weak Fundamentals]
        |
        v
  ╔══════════════════════════════════════════════════════════════╗
  ║ PHASE 1: PROGRAMMING FOUNDATIONS        (80-120h)  ~Month 1   ║
  ║   logic • variables • loops • functions • debugging          ║
  ╚══════════════════════════════════════════════════════════════╝
        |
        v
  ╔══════════════════════════════════════════════════════════════╗
  ║ PHASE 2: CORE C++ FUNDAMENTALS          (120-180h) ~Month 2-3 ║
  ║   memory • pointers • OOP • templates • build process        ║
  ╚══════════════════════════════════════════════════════════════╝
        |
        +-----------------------------+
        v                             v
  ╔════════════════════════╗   ╔════════════════════════╗
  ║ PHASE 3: CS FOUNDATIONS ║   ║ PHASE 4: MODERN C++     ║
  ║ (100-150h) ~Month 4     ║   ║ (80-120h)  ~Month 5     ║
  ║ DS&A • Big-O • SOLID    ║   ║ smart ptrs • move • STL ║
  ╚════════════════════════╝   ╚════════════════════════╝
        |                             |
        +-------------+---------------+
                      v
  ╔══════════════════════════════════════════════════════════════╗
  ║ PHASE 5: UNREAL C++ FOUNDATIONS         (150-220h) ~Month 6-8 ║
  ║   UObject • reflection • GC • gameplay framework             ║
  ╚══════════════════════════════════════════════════════════════╝
        |
        v
  ╔══════════════════════════════════════════════════════════════╗
  ║ PHASE 6: PROFESSIONAL UNREAL DEV       (250-400h) ~Month 8-12 ║
  ║   GAS • networking • AI • save • data-driven                ║
  ╚══════════════════════════════════════════════════════════════╝
        |
        +-----------------------------+
        v                             v
  ╔════════════════════════╗   ╔════════════════════════╗
  ║ PHASE 7: SWE PRACTICES  ║   ║ PHASE 8: ARCHITECTURE   ║
  ║ git•tests•CI•profiling  ║   ║ system design•modules   ║
  ║ (100-150h)              ║   ║ (120-180h)              ║
  ╚════════════════════════╝   ╚════════════════════════╝
        |                             |
        +-------------+---------------+
                      v
  ╔══════════════════════════════════════════════════════════════╗
  ║ PHASE 9: ADVANCED ENGINEERING         (150-300h+) ~Month 16+ ║
  ║   engine • rendering • concurrency • ECS • backend/cloud     ║
  ╚══════════════════════════════════════════════════════════════╝
        |
        v
  [GOAL: Expert UE Dev → Senior → Tech Lead → Solution Architect]

  PORTFOLIO RUNS IN PARALLEL THROUGHOUT:
  P1 console → P2 OOP → P3 hybrid UE → P4 single-player → P5 MP → P6 plugin
```

## 2. Prerequisite Dependency Graph

```
Programming Foundations (P1)
        │
        ▼
Core C++ Fundamentals (P2) ──────────────┐
        │                                │
        ├──────────────┐                 │
        ▼              ▼                  ▼
CS Foundations (P3)  Modern C++ (P4)   (P2 alone enables console projects)
        │              │
        └──────┬───────┘
               ▼
    Unreal C++ Foundations (P5)   ◄── requires P2 (mandatory), P3+P4 (strongly recommended)
               │
               ▼
  Professional Unreal Dev (P6)
               │
        ┌──────┴───────┐
        ▼              ▼
 SWE Practices (P7)  System Design (P8)   ◄── P8 needs P3+P6
        │              │
        └──────┬───────┘
               ▼
   Advanced Engineering (P9)   ◄── needs P6 + (P7 or P8 depending on track)

Legend: A ──▶ B  means "A is a prerequisite for B"
Hard requirements:  P1→P2→P5→P6.   P3 & P4 gate quality, not access.
```

## 3. Skills Matrix (Beginner → Architect)

| Skill area | Beginner | Junior | Mid | Senior | Lead | Architect |
|---|---|---|---|---|---|---|
| **C++ language** | Syntax, loops, functions | OOP, pointers, classes | Templates, modern C++, RAII | Move semantics, perf-aware, idioms | Sets standards, reviews deeply | Defines language usage policy |
| **CS fundamentals** | None | Basic DS | DS&A + Big-O applied | Picks optimal structures instinctively | Teaches/reviews complexity | Designs for algorithmic scale |
| **Unreal C++** | Blueprint only | Reads/edits C++ | Builds systems in C++ | Designs UE systems, optimizes | Owns multiple systems | Designs engine-level architecture |
| **Gameplay systems** | Uses BP nodes | Simple C++ features | GAS/AI/save/data-driven | Complex networked systems | Cross-system ownership | Defines gameplay architecture |
| **Networking** | None | Aware of replication | Basic replication/RPC | Authoritative, prediction, scale | Designs net model | Designs distributed/backend stack |
| **Engineering practice** | Saves files | Uses Git | PRs, tests, profiling | CI/CD, mentors on quality | Owns process & standards | Org-wide eng. strategy |
| **Architecture** | None | Single classes | SOLID, patterns | Modules/plugins, trade-offs | System design across teams | Whole-product & long-term design |
| **Soft/Lead skills** | — | Asks good questions | Self-directed | Mentors, communicates clearly | Leads team, plans roadmaps | Aligns tech with business strategy |

## 4. Realistic Timeline

```
Month  0 ─────────────────────────────────────────────────────────► Month 24+
 |--P1--|----P2----|--P3--|--P4--|------P5------|--------P6--------|
                                              |----P7----|
                                                    |-----P8-----|
                                                              |--P9 (specialize)--|
 PORTFOLIO:  P1......P2..........P3.......P4...............P5.........P6
 ROLE:    [learner]   [junior-ready ~6mo]   [mid-capable ~12mo]   [senior→lead/arch ~24mo+]
```
- **~6 months:** junior Unreal C++ employable.
- **~12 months:** mid-level capable with a real portfolio.
- **~24 months:** senior-capable, lead/architect trajectory.
- Reaching true **Lead/Architect** titles typically takes **3–6+ years** of *real team experience* on top of this — titles require shipped products and people leadership, not just knowledge.

## 5. Top 20 Mistakes Blueprint Developers Make Learning C++

1. Skipping programming fundamentals because "I already make games."
2. Forgetting `UPROPERTY()` on UObject pointers → garbage collector deletes them → crashes.
3. Using `new`/`delete` on UObjects instead of `NewObject`/`SpawnActor`.
4. Treating pointers like Blueprint object references without understanding null/lifetime.
5. Doing heavy logic inside constructors instead of `BeginPlay`.
6. Putting everything on `Tick` (like Event Tick spam in BP) → performance death.
7. Using STL (`std::vector`, `std::string`) instead of UE types (`TArray`, `FString`).
8. Not understanding the compile/link distinction → flailing on build errors.
9. Ignoring const-correctness and pass-by-const-reference → needless copies.
10. Deep inheritance trees instead of composition/components.
11. Hard-referencing huge assets instead of soft references → memory bloat.
12. Trusting the client in multiplayer → cheating/security holes.
13. Replicating everything instead of only what's needed → bandwidth issues.
14. Mismatching header/source; defining functions in headers → linker errors.
15. Not reading Epic's Coding Standard → inconsistent, unreviewable code.
16. Expecting C++ exceptions to work like standard C++ (UE avoids them).
17. Stringly-typed logic instead of Gameplay Tags / enums.
18. Copy-pasting code instead of refactoring (violating DRY).
19. Optimizing before profiling (guessing instead of using Unreal Insights).
20. Committing `Saved/Intermediate/Binaries` to version control.

## 6. Top 20 Habits That Accelerate Mastery

1. Code **every day**, even 30 minutes — consistency compounds.
2. Build from scratch without copy-paste before using references.
3. Read the engine/Lyra source code regularly; it's the best teacher.
4. Always write pseudocode/design before implementing non-trivial systems.
5. Use the debugger to *understand*, not just to fix.
6. Profile before optimizing; measure, don't guess.
7. Write tests for gameplay-critical logic.
8. Keep a learning journal of bugs + lessons.
9. Refactor continuously; leave code cleaner than you found it.
10. Teach what you learn (write, post, explain) — teaching reveals gaps.
11. Read code reviews and PRs of better engineers.
12. Always ask "what's the trade-off?" for every decision.
13. Prefer composition over inheritance by default.
14. Name things clearly; treat naming as design.
15. Ship small, finished projects rather than endless unfinished ones.
16. Learn one design pattern deeply per month and find it in real code.
17. Follow Epic's Coding Standard from day one.
18. Contribute to open-source UE projects/plugins.
19. Do system-design exercises regularly (even mock interviews).
20. Reflect weekly: what did I learn, what's next, what's blocking me.

## 7. Fastest-Path-to-Employable Roadmap (Unreal Industry)

> Goal: **junior Unreal C++ job ASAP** (~6–9 months of focused work). Trims theory to the minimum needed to be productive; you backfill depth on the job.

```
WEEK 1-4   : Phase 1 essentials (logic, functions, debugging) — fast but real.
WEEK 5-12  : Phase 2 core C++ — POINTERS, references, OOP, memory (do NOT rush this).
WEEK 13-16 : Phase 3 lite — just enough: TArray/TMap/Big-O + SOLID basics.
WEEK 17-20 : Phase 4 lite — smart pointers, STL↔UE mapping, Epic standard.
WEEK 21-32 : Phase 5 + Phase 6 — UObject, gameplay framework, ONE real system (AI or GAS-lite),
             plus basic multiplayer replication (huge hiring signal).
WEEK 25+   : Phase 7 essentials in parallel — Git/Perforce, basic tests, Unreal Insights.
PORTFOLIO  : Project 3 (hybrid) + a polished Project 4 vertical slice + one MP feature.
JOB PREP   : LeetCode easy/medium (DS&A), study Lyra, mock interviews, polish READMEs + demo videos.
```
**Employability boosters (do these):** a strong vertical slice with C++ systems, a multiplayer feature, clean version control, a documented portfolio with videos, and the ability to *explain your code's trade-offs* in an interview. Networking (community, game jams, Discords, contributing to plugins) often matters as much as skills.

## 8. World-Class Architect Roadmap (Long-Term)

> Goal: **Solution/System Architect** over 3–6+ years. Depth, breadth, and judgment over speed. Knowledge alone isn't enough — you need *shipped products* and *leadership*.

```
FOUNDATION (Yr 1)   : Master ALL of Phases 1-5 deeply — no shortcuts. Especially CS theory,
                      memory, and OOP/design principles. Build correct mental models.

SYSTEMS  (Yr 1-2)   : Phase 6 in depth + Phase 8 architecture. Build, then RE-architect your
                      own systems. Write design docs + ADRs for everything. Study Lyra & engine source.

BREADTH  (Yr 2-3)   : Phase 9 — go deep in 1-2 areas (networking + backend is a powerful combo for
                      architects), broad awareness everywhere (rendering, concurrency, ECS, cloud).
                      Add: Designing Data-Intensive Applications, distributed systems, scalability.

LEADERSHIP (Yr 3-5) : Lead features, then teams. Mentor. Own cross-team architecture. Run design
                      reviews. Learn the BUSINESS side — cost, timelines, risk, stakeholder comms.
                      An architect aligns technology with product and organizational strategy.

MASTERY  (Yr 5+)    : Define standards across an org/studio. Make high-stakes, long-horizon
                      trade-offs. Evaluate build-vs-buy, tech stacks, and multi-year platform bets.
                      Contribute to the field (talks, OSS, writing). Develop taste and judgment.
```

**Architect mindset pillars to cultivate continuously:**
- Think in **systems and trade-offs**, not features.
- Optimize for **change and the future maintainer**, not cleverness.
- **Communicate** relentlessly — diagrams, docs, ADRs, mentoring.
- Connect **technical decisions to business outcomes**.
- Stay **humble and curious** — the field never stops moving; read, build, and reflect forever.

---

## Final Word

You are not starting from zero — your Blueprint experience gave you real, transferable intuition about game systems, data flow, and player experience. What this roadmap adds is **rigor, depth, and judgment**: the ability to reason precisely, build correctly, design for scale, and explain *why*. Follow the phases in order, build the portfolio projects, profile and refactor relentlessly, teach what you learn, and ship finished work.

The difference between a Blueprint scripter and a Solution Architect is not talent — it is **years of deliberate practice on the right things, in the right order.** This document is that order. Now go build.

> *"Make it work. Make it right. Make it fast." — in that order, always.*
