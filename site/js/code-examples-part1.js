/* Code examples merged into topics at runtime. Keys match topic `num` in data.js */
/* Tutorial-style shape (W3Schools / GFG / TutorialsPoint): title, intro, code, output, steps, explanation, useCases */
const CE = (codeOrOpts, explanation, useCases, lang) => {
  if (codeOrOpts && typeof codeOrOpts === "object" && !Array.isArray(codeOrOpts)) {
    const o = codeOrOpts;
    return {
      title: o.title || "",
      intro: o.intro || "",
      code: o.code || "",
      output: o.output || "",
      steps: o.steps || [],
      explanation: o.explanation || "",
      useCases: Array.isArray(o.useCases) ? o.useCases : o.useCases ? [o.useCases] : [],
      lang: o.lang || "cpp",
    };
  }
  return {
    title: "",
    intro: "",
    code: codeOrOpts,
    output: "",
    steps: [],
    explanation: explanation || "",
    useCases: Array.isArray(useCases) ? useCases : useCases ? [useCases] : [],
    lang: lang || "cpp",
  };
};

window.CE = CE;

const CODE_EXAMPLES = {
  "phase-1": {
    _phase: {
      lead: "A complete mini-program combining variables, conditions, loops, functions, and I/O — the skeleton of every game system you'll write in Phase 1.",
      ...CE(
`#include <iostream>
#include <string>

int CalculateDamage(int base, int armor) {
    int reduced = base - armor;
    return reduced > 0 ? reduced : 0;
}

int main() {
    std::string playerName;
    int playerHealth = 100;
    int enemyArmor = 15;

    std::cout << "Enter player name: ";
    std::getline(std::cin, playerName);

    while (playerHealth > 0) {
        int attackPower;
        std::cout << playerName << " HP=" << playerHealth << " — attack power: ";
        if (!(std::cin >> attackPower)) break;

        int damage = CalculateDamage(attackPower, enemyArmor);
        playerHealth -= damage;
        std::cout << "Dealt " << damage << " damage.\\n";
    }
    std::cout << playerName << " has fallen.\\n";
    return 0;
}`,
        "This program demonstrates the full structured-programming toolkit: **typed variables** track state, a **function** centralizes the damage formula (DRY), a **while loop** drives the game loop, and **if** guards against negative damage. Input validation with `std::cin` failure is a preview of error handling.",
        [
          "Turn-based combat resolver — same loop/function pattern as any RPG attack exchange.",
          "Prototype gameplay math in console before moving logic into Unreal C++.",
          "Practice refactoring: extract `ReadInt()`, `PrintStatus()` as separate functions.",
        ]
      ),
    },
    "1.1": CE(
`// Vague intent (won't compile — and shouldn't):
// "Open door when player is near"

// Precise program:
const float OpenDistance = 200.f;
const float PlayerDist   = GetDistanceToPlayer(); // hypothetical helper
const bool  bDoorClosed  = true;

if (PlayerDist < OpenDistance && bDoorClosed) {
    PlayOpenAnimation();
    SetDoorState(EDoorState::Open);
}`,
      "Every line states an **exact condition** and **exact action**. The machine cannot infer \"near\" or \"open\" — you must define thresholds, state variables, and ordered steps. This is what Blueprint hides behind friendly node names.",
      ["Door interaction systems", "Trigger volumes with explicit distance checks", "Any 'when X happens, do Y' gameplay rule"],
      "cpp"
    ),
    "1.2": CE(
`// Decomposition: one generic "resource bar" instead of three copy-pasted systems
struct FResource {
    float Current;
    float Max;
    void Consume(float Amount) { Current = std::max(0.f, Current - Amount); }
    void Restore(float Amount)  { Current = std::min(Max, Current + Amount); }
    float GetPercent() const    { return Max > 0 ? Current / Max : 0.f; }
};

FResource Health  { 100, 100, {}, {} };
FResource Mana    {  50,  50, {}, {} };
FResource Stamina {  80,  80, {}, {} };`,
      "**Pattern recognition** found that health/mana/stamina share the same operations. **Abstraction** captured the shared pattern in `FResource`. In Unreal you'll later use `USTRUCT` for exactly this kind of data decomposition.",
      ["Health, mana, stamina, shield, energy bars", "Ammo counters and cooldown timers", "Any depletable/replenishable gameplay meter"],
    ),
    "1.3": CE(
`// Bug: enemy walks through walls
// Step 1 — UNDERSTAND (hypotheses as booleans)
bool bHappensEveryFrame = true;
bool bAllEnemies        = false;  // only fast enemies?
bool bAfterJump         = false;

// Step 2 — PLAN (isolate one variable at a time)
// Test A: disable nav mesh avoidance
// Test B: check collision channel on capsule
// Test C: log velocity when overlap occurs

// Step 3 — EXECUTE one test, log evidence
std::cout << "Vel=" << velocity << " Channel=" << channel << "\\n";

// Step 4 — REVIEW: did ONE change fix it?`,
      "Engineering debug process written as structured notes before touching code. Changing one variable at a time is how you avoid the trap of \"fixing\" something by accident while changing three things.",
      ["Collision/nav bugs in Unreal", "Replication desync investigations", "Any 'it worked yesterday' defect"],
      "text"
    ),
    "1.4": CE(
`int FindMax(const int* values, int count) {
    if (count <= 0) return 0;           // edge case: empty input
    int maxVal = values[0];             // assume first is largest
    for (int i = 1; i < count; ++i) {   // scan the rest
        if (values[i] > maxVal)
            maxVal = values[i];         // remember new largest
    }
    return maxVal;                      // terminate: return result
}`,
      "Classic linear search algorithm: initialize, iterate, update, return. The **edge case** (`count <= 0`) prevents undefined behavior — a habit you'll need in every system.",
      ["Find highest score on a leaderboard", "Pick best loot rarity from a table", "Select strongest enemy in aggro list"],
    ),
    "1.5": CE(
`// Flowchart for "should boss enrage?" as structured code
//        [HP < 30%?]──no──> NormalPhase
//              |
//             yes
//              v
//        [AlreadyEnraged?]──yes──> StayEnraged
//              |
//             no
//              v
//         TriggerEnrage

if (HealthPercent() < 0.30f) {
    if (!bAlreadyEnraged) {
        TriggerEnrage();
        bAlreadyEnraged = true;
    }
} else {
    // NormalPhase — no action needed
}`,
      "A flowchart's decision diamonds map 1:1 to `if` branches. Drawing the flowchart first prevents missing branches (e.g., 'already enraged' guard).",
      ["Boss phase transitions", "Login / retry flows", "State machines before AnimBP"],
      "cpp"
    ),
    "1.6": CE(
`// Pseudocode → C++ translation pipeline
// PSEUDOCODE:
//   function ApplyDamage(health, raw, armor):
//       effective = max(0, raw - armor)
//       return max(0, health - effective)

int ApplyDamage(int Health, int RawDamage, int Armor) {
    int effective = RawDamage - Armor;
    if (effective < 0) effective = 0;
    int result = Health - effective;
    return result < 0 ? 0 : result;
}`,
      "Pseudocode lets you nail the **logic** before fighting syntax. Notice the pseudocode's `max(0, ...)` became explicit `if` checks — same meaning, now compilable.",
      ["Design docs before implementation", "Whiteboard interviews", "Wave spawner / inventory logic planning"],
    ),
    "1.7": CE(
`int PlayerScore = 0;        // name: PlayerScore | type: int | value: 0
float PlayerHealth = 100.f;
bool bIsAlive = true;
std::string PlayerName = "Hero";

std::cout << PlayerName << " score=" << PlayerScore
          << " hp=" << PlayerHealth
          << " alive=" << (bIsAlive ? "yes" : "no") << "\\n";`,
      "Each variable has three parts: a **name** (meaning), a **type** (what operations are legal), and a **value** (current state). Initializing at declaration avoids garbage values.",
      ["Character stat sheets", "Score/lives tracking", "Any gameplay state variable"],
    ),
    "1.8": CE(
`int whole = 5 / 2;           // 2  — integer division truncates
float precise = 5.0f / 2.0f; // 2.5f

int a = 7, b = 2;
float ratio = static_cast<float>(a) / b;  // 3.5f — explicit cast when mixing

// Dangerous: if (healthPercent == 0.333333f)  // float equality — avoid!`,
      "Types change **meaning**: `int` division drops the fractional part. When you need precision, use `float` and cast explicitly. Never compare floats with `==`.",
      ["Damage percentages and crit multipliers", "Movement speed calculations", "UI fill bar ratios"],
    ),
    "1.9": CE(
`bool bIsAlive = true;
bool bHasAmmo   = false;
bool bCanReload = true;

// Short-circuit: if bIsAlive is false, HasAmmo is NOT evaluated
if (bIsAlive && bHasAmmo) {
    Fire();
}

// Modulo — even/odd, wrap indices
int index = 7;
int wrapped = index % 3;  // 1`,
      "Logical `&&` **short-circuits** — useful for safety (`ptr && ptr->IsValid()`). `%` wraps values into a range, common for cycling array indices.",
      ["Can-attack checks combining stamina + cooldown + weapon state", "Cycling hotbar slots", "Frame counters modulo N"],
    ),
    "1.10": CE(
`#include <iostream>
#include <string>

int main() {
    std::string command;
    std::cout << "> ";
    std::getline(std::cin, command);

    if (command == "look")
        std::cout << "A dark corridor.\\n";
    else if (command == "quit")
        std::cout << "Goodbye.\\n";
    else
        std::cout << "Unknown command.\\n";
    return 0;
}`,
      "I/O is the boundary between your program and the world. `std::getline` reads a full line (safer than `>>` for sentences). Always handle the **unknown input** branch.",
      ["Text adventure prototypes", "Console admin tools / cheat codes", "Reading config files (later phases)"],
    ),
    "1.11": CE(
`enum class EDamageType { Normal, Critical, Blocked };

EDamageType ClassifyHit(int roll, int critThreshold, bool bBlocked) {
    if (bBlocked) return EDamageType::Blocked;
    if (roll >= critThreshold) return EDamageType::Critical;
    return EDamageType::Normal;
}

// switch — clean multi-way branch
switch (ClassifyHit(roll, 90, false)) {
    case EDamageType::Critical: ApplyCritMultiplier(); break;
    case EDamageType::Blocked:  ApplyBlockReduction(); break;
    default:                    ApplyNormalDamage();   break;
}`,
      "`if/else` handles two-way decisions; `switch` + `enum class` scales cleanly for many discrete outcomes. Always include a **default** branch.",
      ["Damage type classification", "Difficulty selection menus", "Weapon fire modes"],
    ),
    "1.12": CE(
`// Sum 1..N
int sum = 0;
for (int i = 1; i <= 10; ++i)
    sum += i;

// Retry until valid input
int choice = -1;
while (choice < 1 || choice > 3) {
    std::cout << "Choose 1-3: ";
    std::cin >> choice;
}

// FizzBuzz — classic loop + condition drill
for (int i = 1; i <= 100; ++i) {
    if (i % 15 == 0) std::cout << "FizzBuzz\\n";
    else if (i % 3 == 0) std::cout << "Fizz\\n";
    else if (i % 5 == 0) std::cout << "Buzz\\n";
    else std::cout << i << "\\n";
}`,
      "Loops repeat work without copy-paste. Watch **off-by-one**: `i <= 10` includes 10; `i < 10` does not. The retry loop shows validation + repetition combined.",
      ["Processing all enemies in a wave", "Retrying invalid menu input", "Iterating inventory slots"],
    ),
    "1.13": CE(
`int Max(int a, int b) { return a > b ? a : b; }

int CalculateDamage(int base, float multiplier, int armor) {
    float raw = base * multiplier;
    int effective = static_cast<int>(raw) - armor;
    return effective > 0 ? effective : 0;
}

// One job per function — testable in isolation
// CalculateDamage(50, 1.5f, 10) → 65`,
      "Functions encode **one responsibility** with a clear name. `CalculateDamage` is reusable everywhere damage is dealt — one source of truth (DRY).",
      ["Damage formulas", "Distance checks", "Any repeated gameplay calculation"],
    ),
    "1.14": CE(
`int globalScore = 0;  // file scope — visible everywhere (use sparingly)

void DemoScope() {
    int localScore = 10;  // function scope
    {
        int localScore = 99;  // block scope — shadows outer localScore
        std::cout << localScore;  // prints 99
    }
    std::cout << localScore;  // prints 10 — inner block variable is gone
}`,
      "Scope limits where a name is valid. The inner `localScore` **shadows** the outer one inside the block. Minimize scope to minimize bugs.",
      ["Local vars in BeginPlay vs member vars on the class", "Loop iterator scope", "Avoiding global state"],
    ),
    "1.15": CE(
`int scores[5] = { 120, 450, 380, 510, 290 };

int sum = 0;
for (int i = 0; i < 5; ++i)
    sum += scores[i];

int maxScore = scores[0];
for (int i = 1; i < 5; ++i)
    if (scores[i] > maxScore) maxScore = scores[i];

// scores[5] is OUT OF BOUNDS — undefined behavior!`,
      "Arrays are **zero-indexed** contiguous memory. Always keep index `< count`. Unreal's `TArray` adds bounds checking helpers but the concept is identical.",
      ["High-score tables", "Waypoint arrays for patrol routes", "Fixed-size loot tables"],
    ),
    "1.16": CE(
`#include <string>
#include <algorithm>

std::string name = "goblin";
std::transform(name.begin(), name.end(), name.begin(), ::toupper);
// name == "GOBLIN"

bool IsPalindrome(const std::string& s) {
    std::string rev = s;
    std::reverse(rev.begin(), rev.end());
    return s == rev;
}

// Parse simple command: "take key" → verb + object
std::string verb = command.substr(0, command.find(' '));`,
      "Strings are sequences you can transform, compare, and parse. Text parsing is everywhere — commands, CSV data, config files.",
      ["Player name input", "Chat command parsing", "Localization key lookups (→ FName/FText in UE)"],
    ),
    "1.17": CE(
`int FindMaxBroken(const int* arr, int count) {
    int maxVal = 0;  // BUG: wrong init if all values are negative!
    for (int i = 0; i < count; ++i) {
        // std::cout << "i=" << i << " val=" << arr[i] << "\\n";  // debug print
        if (arr[i] > maxVal) maxVal = arr[i];
    }
    return maxVal;
}
// Fix: initialize maxVal = arr[0] and start loop at i=1
// Better: use debugger breakpoint on the if-line and inspect arr[i]`,
      "Print debugging shows **actual runtime values** vs what you assumed. Breakpoints let you pause execution and inspect state line-by-line — the professional approach.",
      ["Tracking down off-by-one loop bugs", "Inspecting unexpected null/zero values", "Stepping through combat math"],
    ),
    "1.18": CE(
`bool SafeDivide(int a, int b, int& outResult) {
    if (b == 0) {
        std::cerr << "Error: division by zero\\n";
        return false;  // signal failure to caller
    }
    outResult = a / b;
    return true;
}

int main() {
    int x;
    if (!SafeDivide(10, 0, x)) {
        // handle error — don't crash
        x = 0;
    }
    return 0;
}`,
      "Validate **before** you act. Return `false` or an error code instead of crashing. Unreal uses the same philosophy: `check()` in dev, graceful fallback in shipping builds.",
      ["Division, array access, file loading", "Invalid player input", "Null pointer guards (preview of Phase 2)"],
    ),
    "1.19": CE(
`// combat.h — interface
#pragma once
int CalculateDamage(int base, int armor);

// combat.cpp — implementation
#include "combat.h"
int CalculateDamage(int base, int armor) {
    int d = base - armor;
    return d > 0 ? d : 0;
}

// main.cpp — uses combat, doesn't know implementation details
#include "combat.h"
int main() {
    std::cout << CalculateDamage(30, 10) << "\\n";
    return 0;
}`,
      "Splitting into `.h` (declaration) + `.cpp` (definition) + `main.cpp` (usage) mirrors Unreal's Public/Private module layout. Each file has one reason to exist.",
      ["Multi-file console projects", "Unreal module structure preview", "Team parallel development"],
    ),
    "1.20": CE(
`// Epic-style naming (practice in plain C++ first)
class FPlayerStats {
    bool bIsAlive = true;       // bool prefix 'b'
    int32 PlayerHealth = 100;   // PascalCase members
    int32 MaxHealth = 100;
public:
    bool IsAlive() const { return bIsAlive; }
    void ApplyDamage(int32 Amount);
};

// Avoid: int hp; bool alive; void dmg(int x);`,
      "Consistent naming is **documentation**. Epic's prefixes (`b`, `F`, `A`, `U`, `E`) tell readers the type category at a glance. Adopt this habit before writing Unreal code.",
      ["Every Unreal C++ file you'll ever write", "Code reviews and team onboarding", "Refactoring messy Blueprint-spawned variable names"],
    ),
  },

  "phase-2": {
    _phase: {
      lead: "A complete OOP combat demo: classes, inheritance, polymorphism, and pointers — the core of Phase 2.",
      ...CE(
`#include <iostream>
#include <vector>
#include <memory>

class Entity {
protected:
    std::string Name;
    int Health;
public:
    Entity(std::string n, int hp) : Name(std::move(n)), Health(hp) {}
    virtual void Attack(Entity& target) = 0;  // pure virtual — abstraction
    virtual ~Entity() = default;
    int GetHealth() const { return Health; }
    void TakeDamage(int dmg) { Health -= dmg; if (Health < 0) Health = 0; }
};

class Orc : public Entity {
public:
    Orc() : Entity("Orc", 80) {}
    void Attack(Entity& target) override {
        std::cout << Name << " smashes for 20!\\n";
        target.TakeDamage(20);
    }
};

class Archer : public Entity {
public:
    Archer() : Entity("Archer", 50) {}
    void Attack(Entity& target) override {
        std::cout << Name << " shoots for 12!\\n";
        target.TakeDamage(12);
    }
};

int main() {
    std::vector<std::unique_ptr<Entity>> party;
    party.push_back(std::make_unique<Orc>());
    party.push_back(std::make_unique<Archer>());

    Entity player("Hero", 100);
    for (auto& e : party)
        e->Attack(player);  // polymorphism — calls correct Attack()

    std::cout << "Hero HP: " << player.GetHealth() << "\\n";
    return 0;
}`,
        "This showcase ties together **classes**, **virtual/polymorphism**, **inheritance**, **unique_ptr** (ownership), and **vector**. Each enemy type overrides `Attack()` — the caller doesn't need to know which type it is.",
        [
          "Enemy hierarchy (Orc, Archer, Dragon) with shared interface",
          "Preview of Unreal's AActor subclass + virtual override pattern",
          "Console combat prototype before building the Phase 2 Dungeon Crawler milestone",
        ]
      ),
    },
    "2.1": CE(
`// Same algorithm — different languages, different trade-offs
// Python (interpreted, GC, slow, easy):
//   total = sum(x * 2 for x in data)

// C++ (compiled, manual control, fast, explicit):
#include <vector>
int DoubleSum(const std::vector<int>& data) {
    int total = 0;
    for (int x : data) total += x * 2;
    return total;
}`,
      "C++ trades convenience for **control and speed**. You choose memory layout, avoid GC pauses, and pay the cost of explicit types. Games need this trade-off.",
      ["Performance-critical gameplay loops", "Systems where latency matters (netcode, physics)", "Choosing C++ over Blueprint for hot paths"],
    ),
    "2.2": CE(
`// math.h
#pragma once
int Add(int a, int b);

// math.cpp
#include "math.h"
int Add(int a, int b) { return a + b; }

// main.cpp
#include "math.h"
// Compile: g++ -c math.cpp -o math.o
//          g++ -c main.cpp -o main.o
//          g++ math.o main.o -o game
// "Add was not declared" → compile error (missing #include)
// "undefined reference to Add" → link error (forgot math.cpp)`,
      "Compilation produces `.o` files per source; **linking** combines them. Compile errors = bad syntax/missing declarations. Link errors = missing implementation.",
      ["Understanding Unreal Build Tool output", "Fixing 'unresolved external symbol'", "Multi-module UE projects"],
    ),
    "2.3": CE(
`void StackExample() {
    int stackVar = 42;       // lives on stack — auto-freed when function returns
    // int* bad = &stackVar; // OK while StackExample runs
}   // stackVar destroyed here — any pointer to it is DANGLING

void HeapExample() {
    int* heapVar = new int(42);  // lives on heap — YOU must delete
    // use *heapVar ...
    delete heapVar;              // or leak!
    heapVar = nullptr;
}`,
      "**Stack**: fast, automatic, scoped. **Heap**: flexible size/lifetime, manual management. UObjects live on the heap but UE's GC deletes them — you still need to understand heap lifetime.",
      ["Why returning stack pointers crashes", "Understanding UObject allocation", "Dynamic arrays that outlive a function"],
    ),
    "2.4 & 2.5": CE(
`// Weapon.h
#pragma once
class Character;  // forward declaration — no #include needed

class Weapon {
    float Damage;
public:
    void Fire(Character* target);  // pointer to incomplete type is OK here
};

// Weapon.cpp
#include "Weapon.h"
#include "Character.h"  // full definition needed to call methods
void Weapon::Fire(Character* target) {
    if (target) target->TakeDamage(Damage);
}`,
      "Headers declare the **interface**; source files hold **implementation**. Forward declarations reduce compile times — a critical skill in large UE codebases.",
      ["Every Unreal .h/.cpp pair", "Breaking circular include dependencies", "Public vs Private module headers"],
    ),
    "2.6": CE(
`// Debug build:   g++ -g -O0 main.cpp -o game_debug   // slow, debuggable
// Release build: g++ -O2 main.cpp -o game_release     // fast, optimized

#ifdef _DEBUG
    #define LOG(msg) std::cout << "[DBG] " << msg << "\\n"
#else
    #define LOG(msg)  // stripped in release
#endif`,
      "Debug builds include symbols and skip optimizations so breakpoints work. Release builds optimize away variables and reorder code — never profile Debug builds for shipping performance.",
      ["Unreal DebugGame vs Development vs Shipping configs", "STAT/UE_LOG stripped in shipping", "Why 'works in Debug, slow in Shipping'"],
    ),
    "2.7–2.9": CE(
`void Heal(int& health) { health += 10; }   // reference: alias, must exist

int FindIndex(const int* arr, int count, int target) {
    for (int i = 0; i < count; ++i)
        if (arr[i] == target) return i;
    return -1;  // not found — caller must check
}

void Demo(int* p) {
    if (p == nullptr) return;  // ALWAYS guard pointers
    *p = 100;
}

int score = 50;
Heal(score);           // score is now 60
int* ptr = &score;     // ptr holds address of score
*ptr = 200;            // score is now 200`,
      "**Reference** (`&`): alias, cannot be null, cannot reseat. **Pointer** (`*`): holds address, can be null, can reseat. UE uses `AActor*` everywhere — this is the concept that breaks Blueprint devs.",
      ["Passing large structs by const reference (no copy)", "AActor* for world object references", "Returning nullptr for 'not found'"],
    ),
    "2.10": CE(
`int count = 0;
std::cout << "How many items? ";
std::cin >> count;

int* items = new int[count]();  // () zero-initializes
for (int i = 0; i < count; ++i)
    items[i] = i * 10;

// ... use items ...

delete[] items;   // MUST match new[] — not delete!
items = nullptr;`,
      "`new[]`/`delete[]` must be paired. Forgetting `delete[]` leaks memory; using `delete` instead of `delete[]` corrupts the heap. Phase 4 smart pointers eliminate this class of bug.",
      ["Dynamic spawn lists sized at runtime", "Understanding what UE's GC replaces for UObjects", "Custom buffers before TArray"],
    ),
    "2.11": CE(
`struct FBigData { int values[1000]; };

// BAD: copies 1000 ints every call
void ProcessByValue(FBigData data) { /* ... */ }

// GOOD: no copy — read-only access
void ProcessByConstRef(const FBigData& data) { /* ... */ }

// Overloading — same name, different params
int Damage(int base)              { return base; }
int Damage(int base, float mult)  { return static_cast<int>(base * mult); }
int Damage(int base, int armor)   { return std::max(0, base - armor); }`,
      "Pass large objects by **`const T&`** to avoid silent copies. Overloading gives one intuitive name (`Damage`) for related operations with different parameters.",
      ["Unreal function signatures with const FString&", "Multiple Damage overloads for weapons", "API design for gameplay systems"],
    ),
    "2.12–2.14": CE(
`enum class EWeaponType : uint8 { Sword, Bow, Staff };

class Weapon {
    float Damage;
    EWeaponType Type;
public:
    Weapon(EWeaponType t, float dmg) : Type(t), Damage(dmg) {}
    void Fire() { /* ... */ }
};

struct FItemData {          // struct = data bundle (public by default)
    int32 ItemId;
    FString DisplayName;
    EWeaponType AllowedType;
};`,
      "`class` for behavior (methods + private state), `struct` for plain data, `enum class` for type-safe named constants. This maps directly to Unreal's `UCLASS`, `USTRUCT`, `UENUM`.",
      ["FVector, FTransform (structs) vs AActor (class)", "EWeaponType, ETeam (enum class)", "Item/weapon data definitions"],
    ),
    "2.15 & 2.16": CE(
`class ResourceHolder {
    int* buffer;
    int  size;
public:
    ResourceHolder(int n) : buffer(new int[n]()), size(n) {
        std::cout << "Constructed\\n";
    }
    ~ResourceHolder() {
        delete[] buffer;
        std::cout << "Destroyed\\n";
    }  // RAII: cleanup guaranteed
};
// ResourceHolder r(10);  // Constructed
// }                     // Destroyed — automatic!`,
      "Constructor acquires resources; destructor releases them (**RAII**). When `ResourceHolder` goes out of scope, `~ResourceHolder()` runs automatically — no manual cleanup.",
      ["File handles, mutex locks, GPU resources", "Preview of smart pointers (Phase 4)", "Why UE uses BeginPlay/EndPlay on top of constructors"],
    ),
    "2.17–2.20": CE(
`class Enemy { public: virtual void Attack() = 0; virtual ~Enemy() = default; };
class Orc   : public Enemy { public: void Attack() override { /* smash */ } };
class Dragon: public Enemy { public: void Attack() override { /* fire */ } };

void CombatRound(Enemy* attacker, Enemy* defender) {
    attacker->Attack();  // calls Orc or Dragon version — polymorphism
}

// Prefer composition over deep inheritance:
class HealthComponent { int HP; public: void TakeDamage(int d); };
class AIComponent     { public: void Tick(); };
// Entity HAS-A Health, HAS-A AI — not IS-A everything`,
      "The four pillars in action: **encapsulation** (private HP), **inheritance** (Orc is-an Enemy), **polymorphism** (virtual Attack), **abstraction** (pure virtual base). UE favors **composition** (Components) over deep inheritance.",
      ["AEnemy base with Goblin/Dragon overrides", "UActorComponent composition in UE", "IInteractable interface (abstraction)"],
    ),
    "2.21": CE(
`struct Vec2 { float X, Y; };

Vec2 operator+(const Vec2& a, const Vec2& b) {
    return { a.X + b.X, a.Y + b.Y };
}

bool operator==(const Vec2& a, const Vec2& b) {
    return a.X == b.X && a.Y == b.Y;
}

// Usage reads naturally:
Vec2 pos = playerPos + offset;`,
      "Operator overloading makes math types read like math. UE does this for `FVector`, `FQuat`, `FTransform`. Keep semantics intuitive — don't overload `+` to mean something unexpected.",
      ["FVector addition for movement", "Custom math types in gameplay code", "Comparison operators for struct keys in TMap"],
    ),
    "2.22": CE(
`template<typename T>
T Max(T a, T b) { return a > b ? a : b; }

template<typename T>
class Stack {
    std::vector<T> data;
public:
    void Push(const T& v) { data.push_back(v); }
    T Pop() { T v = data.back(); data.pop_back(); return v; }
    bool IsEmpty() const { return data.empty(); }
};

// Max(3, 7) → 7    Max(2.5f, 1.1f) → 2.5f
// Stack<int>, Stack<FName> — same code, any type`,
      "Templates generate type-specific code at **compile time** with zero runtime cost. `TArray<T>`, `TMap<K,V>`, `Cast<T>()` are all templates you'll use daily in Unreal.",
      ["Generic containers (TArray, TMap)", "Cast<APawn>(Actor)", "Reusable Stack/Queue in Phase 3"],
    ),
    "2.23": CE(
`namespace Combat {
    int CalcDamage(int base, int armor) {
        return std::max(0, base - armor);
    }
}

namespace UI {
    int CalcDamage(int base, int armor) {  // same name, different namespace
        return base;  // UI preview ignores armor
    }
}

// Combat::CalcDamage(50, 10) → 40
// UI::CalcDamage(50, 10)    → 50
// Never: using namespace std; in a header!`,
      "Namespaces prevent name collisions without ugly prefixes. UE prefers type prefixes (`A`, `U`, `F`) but you'll see `namespace` in plugins and third-party libs.",
      ["Plugin code with common names (Utils, Helpers)", "Separating Combat vs UI vs Net code", "Avoiding std namespace pollution"],
    ),
    "2.24": CE(
`// Standard C++ style (learn the concept):
bool LoadFile(const std::string& path, std::string& out) {
    std::ifstream f(path);
    if (!f.is_open()) return false;  // error code — no exception
    out.assign(std::istreambuf_iterator<char>(f), {});
    return true;
}

// Unreal style (what you'll actually use):
// bool LoadFile(const FString& Path, FString& Out) {
//     if (!FFileHelper::LoadFileToString(Out, *Path)) {
//         UE_LOG(LogGame, Warning, TEXT("Missing file: %s"), *Path);
//         return false;
//     }
//     return true;
// }`,
      "Learn exceptions as a concept, but Unreal **avoids them** for performance and console certification. UE uses return codes, `check()`, `ensure()`, and `TOptional` instead.",
      ["File loading with graceful failure", "Parsing data tables safely", "Why UE code rarely uses try/catch"],
    ),
  },
};

window.CODE_EXAMPLES = CODE_EXAMPLES;
