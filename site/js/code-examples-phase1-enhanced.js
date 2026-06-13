/* Phase 1 beginner-friendly tutorial examples (W3Schools / GFG / TutorialsPoint style) */
(function () {
  const CE = window.CE || ((o) => o);
  if (!window.CODE_EXAMPLES || !window.CODE_EXAMPLES["phase-1"]) return;

  const enhanced = {
    _phase: CE({
      title: "Phase 1 Mini Game Loop",
      intro: "A complete console program that combines **variables**, **input/output**, **conditions**, **loops**, and **functions** — the same building blocks every game system uses.",
      code: `#include <iostream>
#include <string>

// Step 1: A function does ONE job — calculate damage after armor
int CalculateDamage(int baseDamage, int armor) {
    int damage = baseDamage - armor;
    if (damage < 0) {
        damage = 0;  // never deal negative damage
    }
    return damage;
}

int main() {
    // Step 2: Variables store the game state
    std::string playerName;
    int playerHealth = 100;
    int enemyArmor = 15;

    // Step 3: Read input from the player
    std::cout << "Enter player name: ";
    std::getline(std::cin, playerName);

    // Step 4: Game loop — repeat until health reaches 0
    while (playerHealth > 0) {
        int attackPower;
        std::cout << playerName << " HP=" << playerHealth << " — attack power: ";
        std::cin >> attackPower;

        int damage = CalculateDamage(attackPower, enemyArmor);
        playerHealth = playerHealth - damage;
        std::cout << "Dealt " << damage << " damage.\\n";
    }

    std::cout << playerName << " has fallen.\\n";
    return 0;
}`,
      output: `Enter player name: Aria
Aria HP=100 — attack power: 25
Dealt 10 damage.
Aria HP=90 — attack power: 30
Dealt 15 damage.
...
Aria has fallen.`,
      steps: [
        "`CalculateDamage` is a **function** — reusable logic with a clear name.",
        "`playerHealth` and `enemyArmor` are **variables** that track state.",
        "`std::cout` prints text; `std::cin` reads input — this is **I/O**.",
        "`while (playerHealth > 0)` repeats the turn until the player dies — a **loop**.",
        "`if (damage < 0)` prevents invalid results — a **condition**.",
      ],
      explanation: "This is structured programming in one file: state (variables), decisions (if), repetition (while), and reusable blocks (functions). Every Unreal gameplay system uses the same ideas.",
      useCases: [
        "Turn-based combat before moving logic into Unreal C++",
        "Prototype damage formulas in a console app",
        "Practice splitting code into small, testable functions",
      ],
    }),
    "1.1": CE({
      title: "Precise Instructions vs Vague Intent",
      intro: "Computers need **exact steps**. Compare a vague idea with a precise program a machine can follow.",
      code: `// BAD — too vague (not real code):
// "Open the door when the player is near"

// GOOD — every step is explicit:
float openDistance = 200.0f;     // how close = "near"
float playerDistance = 150.0f;   // measured distance right now
bool doorIsClosed = true;        // current door state

if (playerDistance < openDistance && doorIsClosed) {
    // only runs when BOTH conditions are true
    PlayOpenAnimation();
    doorIsClosed = false;
}`,
      output: `(When playerDistance is 150 and openDistance is 200:
 the door opens because 150 < 200 AND doorIsClosed is true.)`,
      steps: [
        "Define **openDistance** — the machine cannot guess what \"near\" means.",
        "Store **playerDistance** — a measurable number, not a feeling.",
        "Track **doorIsClosed** — the program must remember state.",
        "`if (A && B)` runs the block only when **both** conditions are true.",
      ],
      explanation: "Programming is translating human ideas into unambiguous instructions. Blueprint nodes do the same thing — they just hide the exact numbers and variable names.",
      useCases: ["Door triggers", "Pickup when in range", "Any when-X-then-Y gameplay rule"],
      lang: "cpp",
    }),
    "1.7": CE({
      title: "C++ Variables",
      intro: "A **variable** is a named box that stores a value. In C++, you must declare its **type** before use.",
      code: `#include <iostream>
#include <string>

int main() {
    // type   name          value
    int playerScore = 0;
    float playerHealth = 100.0f;
    bool isAlive = true;
    std::string playerName = "Hero";

    std::cout << playerName << " score=" << playerScore
              << " hp=" << playerHealth
              << " alive=" << isAlive << "\\n";
    return 0;
}`,
      output: `Hero score=0 hp=100 alive=1`,
      steps: [
        "`int playerScore = 0` — integer variable, starts at 0.",
        "`float playerHealth` — decimal numbers for health, speed, etc.",
        "`bool isAlive` — true or false flags.",
        "`std::string playerName` — text (the player's name).",
        "`std::cout` prints all values to the screen.",
      ],
      explanation: "Every variable has a **name** (what it means), **type** (what kind of data), and **value** (what it holds now). Always initialize variables when you create them.",
      useCases: ["Character stats", "Score and lives", "Any gameplay state"],
    }),
    "1.8": CE({
      title: "C++ Data Types",
      intro: "The **type** of a variable changes how math and comparisons work — especially `int` vs `float`.",
      code: `#include <iostream>

int main() {
    // Integer division — drops the fraction
    int whole = 5 / 2;
    std::cout << "5 / 2 as int = " << whole << "\\n";

    // Float division — keeps decimals
    float precise = 5.0f / 2.0f;
    std::cout << "5.0 / 2.0 as float = " << precise << "\\n";

    // Mixing types — cast int to float first
    int a = 7, b = 2;
    float ratio = (float)a / b;
    std::cout << "7 / 2 as float = " << ratio << "\\n";
    return 0;
}`,
      output: `5 / 2 as int = 2
5.0 / 2.0 as float = 2.5
7 / 2 as float = 3.5`,
      steps: [
        "`int` division truncates — `5 / 2` is **2**, not 2.5.",
        "Add `.0f` to use **float** division and keep decimals.",
        "Cast with `(float)a` when mixing int and float.",
        "Never compare floats with `==` — use a small tolerance instead.",
      ],
      explanation: "Choosing the right type prevents silent bugs. Game stats often use `float` for percentages and `int` for counts.",
      useCases: ["Damage multipliers", "Movement speed", "UI fill percentages"],
    }),
    "1.10": CE({
      title: "C++ Input and Output",
      intro: "Programs communicate through **input** (`std::cin`) and **output** (`std::cout`).",
      code: `#include <iostream>
#include <string>

int main() {
    std::string playerName;

    // OUTPUT — ask a question
    std::cout << "What is your name? ";

    // INPUT — read the answer
    std::getline(std::cin, playerName);

    // OUTPUT — respond
    std::cout << "Welcome, " << playerName << "!\\n";
    return 0;
}`,
      output: `What is your name? Aria
Welcome, Aria!`,
      steps: [
        "`#include <iostream>` lets you use cin and cout.",
        "`std::cout <<` prints text to the console.",
        "`std::getline(std::cin, playerName)` reads a full line of text.",
        "Always prompt the user so they know what to type.",
      ],
      explanation: "I/O is how your program talks to the player. In Unreal, input comes from keyboard/gamepad and output goes to screen, logs, and UI.",
      useCases: ["Text adventure prototypes", "Console debug tools", "Reading player names"],
    }),
    "1.12": CE({
      title: "C++ Loops",
      intro: "A **loop** repeats code. `for` is best when you know how many times; `while` repeats until a condition becomes false.",
      code: `#include <iostream>

int main() {
    // for loop — sum numbers 1 to 10
    int sum = 0;
    for (int i = 1; i <= 10; i++) {
        sum = sum + i;
    }
    std::cout << "Sum 1..10 = " << sum << "\\n";

    // while loop — retry until valid choice
    int choice = 0;
    while (choice < 1 || choice > 3) {
        std::cout << "Choose difficulty 1-3: ";
        std::cin >> choice;
    }
    std::cout << "You chose " << choice << "\\n";
    return 0;
}`,
      output: `Sum 1..10 = 55
Choose difficulty 1-3: 0
Choose difficulty 1-3: 5
Choose difficulty 1-3: 2
You chose 2`,
      steps: [
        "`for (int i = 1; i <= 10; i++)` — start at 1, stop at 10, add 1 each time.",
        "`sum = sum + i` adds each number to the running total.",
        "`while (choice < 1 || choice > 3)` keeps asking until input is 1, 2, or 3.",
        "Watch **off-by-one**: `i <= 10` includes 10; `i < 10` does not.",
      ],
      explanation: "Loops let you process many items without copy-pasting code — enemies in a wave, inventory slots, or retrying bad input.",
      useCases: ["Summing scores", "Validating menu input", "Processing all enemies"],
    }),
    "1.13": CE({
      title: "C++ Functions",
      intro: "A **function** is a named block of code you can call many times. Give it a clear name and one job.",
      code: `#include <iostream>

// Function definition — reusable damage formula
int CalculateDamage(int baseDamage, int armor) {
    int damage = baseDamage - armor;
    if (damage < 0) {
        return 0;
    }
    return damage;
}

int main() {
    int hit1 = CalculateDamage(50, 10);  // returns 40
    int hit2 = CalculateDamage(20, 25); // returns 0

    std::cout << "Hit 1: " << hit1 << "\\n";
    std::cout << "Hit 2: " << hit2 << "\\n";
    return 0;
}`,
      output: `Hit 1: 40
Hit 2: 0`,
      steps: [
        "`int CalculateDamage(...)` declares a function that returns an `int`.",
        "Parameters `baseDamage` and `armor` are inputs to the function.",
        "`return` sends a value back to whoever called the function.",
        "Call it with `CalculateDamage(50, 10)` — one formula, many uses.",
      ],
      explanation: "Functions follow **DRY** (Don't Repeat Yourself). One damage formula used everywhere means one place to fix bugs.",
      useCases: ["Damage formulas", "Distance checks", "Any repeated calculation"],
    }),
    "1.4": CE({
      title: "Find the Largest Number (Algorithm)",
      intro: "An **algorithm** is a step-by-step recipe. This one finds the biggest value in a list.",
      code: `int FindLargest(int numbers[], int count) {
    // Step 1: handle empty list
    if (count <= 0) {
        return 0;
    }

    // Step 2: assume first number is largest
    int largest = numbers[0];

    // Step 3: check each remaining number
    for (int i = 1; i < count; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i];  // found a new largest
        }
    }

    // Step 4: return the answer
    return largest;
}`,
      output: `numbers = {10, 50, 30, 90, 20}
result = 90`,
      steps: [
        "Check **count <= 0** first — edge cases prevent crashes.",
        "Start by assuming `numbers[0]` is the largest.",
        "Loop from index 1 to the end, updating `largest` when you find bigger.",
        "Return `largest` when the loop finishes — the algorithm **terminates**.",
      ],
      explanation: "Algorithms separate the *idea* from the code. You can write this in words, pseudocode, or C++ — the steps stay the same.",
      useCases: ["High score lookup", "Best loot roll", "Strongest enemy in range"],
    }),
    "1.9": CE({
      title: "C++ Operators",
      intro: "**Operators** let you do math and make decisions. `&&` only checks the right side if the left side is true (**short-circuit**).",
      code: `#include <iostream>

int main() {
    bool isAlive = true;
    bool hasAmmo = false;

    // && short-circuit: if isAlive is false, hasAmmo is NOT checked
    if (isAlive && hasAmmo) {
        std::cout << "Fire!\\n";
    } else {
        std::cout << "Cannot fire.\\n";
    }

    // Modulo (%) — remainder after division
    int index = 7;
    int slot = index % 3;  // 7 / 3 = 2 remainder 1
    std::cout << "Hotbar slot: " << slot << "\\n";
    return 0;
}`,
      output: `Cannot fire.
Hotbar slot: 1`,
      steps: [
        "`&&` means AND — both sides must be true.",
        "Because `hasAmmo` is false, the program skips firing.",
        "`%` gives the remainder — useful for wrapping indices (0, 1, 2, 0, 1, 2...).",
        "Use parentheses when mixing `&&`, `||`, and comparisons.",
      ],
      explanation: "Operators are the same in console C++ and Unreal. Blueprint used math and logic nodes — these are the text versions.",
      useCases: ["Can-attack checks", "Cycling hotbar slots", "Even/odd detection"],
    }),
    "1.11": CE({
      title: "C++ If...Else and Switch",
      intro: "Use **if/else** for yes/no decisions. Use **switch** when you have many specific options.",
      code: `#include <iostream>

int main() {
    int difficulty = 2;

    if (difficulty == 1) {
        std::cout << "Easy mode\\n";
    } else if (difficulty == 2) {
        std::cout << "Normal mode\\n";
    } else {
        std::cout << "Hard mode\\n";
    }

    switch (difficulty) {
        case 1: std::cout << "Enemy speed: slow\\n"; break;
        case 2: std::cout << "Enemy speed: medium\\n"; break;
        default: std::cout << "Enemy speed: fast\\n"; break;
    }
    return 0;
}`,
      output: `Normal mode
Enemy speed: medium`,
      steps: [
        "`if (difficulty == 1)` checks equality — use `==`, not `=`.",
        "`else if` handles the next option; `else` is the fallback.",
        "`switch` picks a branch by matching `difficulty` to `case` values.",
        "Always `break` after each `case` (unless you want fall-through).",
      ],
      explanation: "Branching lets programs react differently. Every gameplay rule (damage type, difficulty, door state) uses conditions.",
      useCases: ["Difficulty menus", "Damage type routing", "Weapon fire modes"],
    }),
    "1.15": CE({
      title: "C++ Arrays",
      intro: "An **array** stores multiple values of the same type. Indexing starts at **0**, not 1.",
      code: `#include <iostream>

int main() {
    int scores[5] = { 120, 450, 380, 510, 290 };

    // Print all scores
    for (int i = 0; i < 5; i++) {
        std::cout << "scores[" << i << "] = " << scores[i] << "\\n";
    }

    // Find highest score
    int highest = scores[0];
    for (int i = 1; i < 5; i++) {
        if (scores[i] > highest) {
            highest = scores[i];
        }
    }
    std::cout << "Highest: " << highest << "\\n";
    return 0;
}`,
      output: `scores[0] = 120
scores[1] = 450
...
Highest: 510`,
      steps: [
        "`int scores[5]` creates an array of 5 integers.",
        "Index `0` is the first element; index `4` is the last.",
        "`scores[5]` is **out of bounds** — never access it.",
        "Loop with `i < 5` to visit every valid index.",
      ],
      explanation: "Arrays are contiguous memory. Unreal's `TArray` works the same way but can grow and shrink.",
      useCases: ["High-score tables", "Patrol waypoints", "Fixed loot tables"],
    }),
  };

  Object.assign(window.CODE_EXAMPLES["phase-1"], enhanced);
})();
