/* Phases 3–10 code examples — extends CODE_EXAMPLES from part1 */
Object.assign(window.CODE_EXAMPLES, {
  "phase-3": {
    _phase: {
      lead: "A mini pathfinding + data structure demo combining graph search, a priority queue (heap), and Big-O reasoning.",
      ...CE(
`#include <vector>
#include <queue>
#include <cmath>

struct Node { int x, y; float g, f; };

struct Compare { bool operator()(const Node& a, const Node& b) const { return a.f > b.f; } };

float Heuristic(int x1, int y1, int x2, int y2) {
    return std::abs(x1 - x2) + std::abs(y1 - y2);  // Manhattan
}

// A* on a grid — graph (nodes) + heap (open set) + hash map (came-from)
std::vector<Node> FindPath(int startX, int startY, int goalX, int goalY) {
    std::priority_queue<Node, std::vector<Node>, Compare> open;
    open.push({ startX, startY, 0.f, Heuristic(startX, startY, goalX, goalY) });
    // ... expand neighbors, update g/f, reconstruct path ...
    return {};  // simplified — full impl is your Phase 3 mini-project
}`,
        "A* combines a **graph** (grid cells as nodes), a **priority queue/heap** (open set sorted by f-cost), and **hash map** (visited/came-from). This is the same algorithm family Unreal's navmesh uses under the hood.",
        [
          "Grid-based enemy pathfinding prototype",
          "Understanding navmesh as graph search",
          "Phase 3 milestone: build your own A* visualizer",
        ],
      ),
    },
    "3.1": CE(
`// Dynamic array — O(1) index, O(n) middle insert
std::vector<int> spawnIds = { 101, 102, 103, 104 };
spawnIds.push_back(105);           // O(1) amortized append
int third = spawnIds[2];            // O(1) random access
// Unreal equivalent: TArray<int32> SpawnIds;`,
      "Contiguous memory gives **cache-friendly** iteration and O(1) indexing. Middle insert/delete is O(n) because elements shift. `TArray` is your default container in UE.",
      ["Enemy spawn ID lists", "Particle pool indices", "Ordered draw/sort lists"],
    ),
    "3.2": CE(
`struct ListNode { int data; ListNode* next; };

void InsertAfter(ListNode* node, int value) {
    ListNode* n = new ListNode{ value, node->next };
    node->next = n;  // O(1) if you have the node pointer
}
// Search: O(n) — must walk the chain
// UE rarely uses linked lists; TArray wins due to cache locality`,
      "Linked lists excel at O(1) insert/remove **given a node pointer**, but O(n) search. You'll implement one to understand pointers deeply, then prefer `TArray` in production.",
      ["Undo/redo command chains", "Learning pointer mechanics (Phase 2 reinforcement)", "Rare ordered effect chains"],
    ),
    "3.3": CE(
`std::vector<int> undoStack;
undoStack.push_back(currentState);  // push — O(1)
// ... player action ...
int prev = undoStack.back();        // peek
undoStack.pop_back();               // pop — O(1)

// UI screen stack: push SettingsScreen, push PauseMenu
// Back button = pop`,
      "Stack = **LIFO** (last in, first out). Push/pop at the back of a `vector`/`TArray` gives O(1) stack behavior.",
      ["Undo systems", "UI screen navigation stack", "AI behavior state stack"],
    ),
    "3.4": CE(
`#include <queue>
std::queue<int> commandQueue;
commandQueue.push(1);  // enqueue
commandQueue.push(2);
int next = commandQueue.front();  // peek FIFO
commandQueue.pop();               // dequeue
// UE: TQueue<T> for thread-safe producer/consumer`,
      "Queue = **FIFO** (first in, first out). Used for fair ordering: spawn waves, network messages, BFS graph traversal.",
      ["Wave spawner timing queue", "Network RPC/command buffers", "BFS pathfinding frontier"],
    ),
    "3.5": CE(
`#include <unordered_map>
std::unordered_map<int, std::string> actorNames;
actorNames[101] = "Goblin_A";     // O(1) average insert
actorNames[102] = "Orc_B";
auto it = actorNames.find(101);   // O(1) average lookup
if (it != actorNames.end())
    std::cout << it->second << "\\n";
// UE: TMap<int32, FString> or TMap<AActor*, FName>`,
      "Hash tables give **O(1) average** lookup/insert by key. Collisions and load factor affect performance — why `TMap` isn't always free.",
      ["Actor ID → name lookup", "Gameplay tag caches", "Any key-value gameplay registry"],
    ),
    "3.6": CE(
`struct TreeNode {
    int data;
    TreeNode* left;
    TreeNode* right;
};
// In-order traversal (sorted visit for BST)
void InOrder(TreeNode* node) {
    if (!node) return;
    InOrder(node->left);
    Process(node->data);
    InOrder(node->right);
}
// UE: scene graph, behavior trees, spatial octrees`,
      "Trees model **hierarchical** data. Balanced search trees give O(log n) search. Recursion naturally traverses tree structures.",
      ["Scene/transform hierarchy", "Behavior tree nodes", "Spatial partitioning (quad/oct-trees)"],
    ),
    "3.7": CE(
`// Graph as adjacency list
std::vector<std::vector<int>> graph = {
    {1, 2},   // node 0 connects to 1, 2
    {3},      // node 1 connects to 3
    {3},      // node 2 connects to 3
    {}        // node 3 — goal
};
// BFS — shortest path in unweighted graph
void BFS(int start, int goal) {
    std::queue<int> q;
    q.push(start);
    // ... track visited, parent, reconstruct path ...
}`,
      "Graphs model **relationships** (nodes + edges). BFS finds shortest paths in unweighted graphs; Dijkstra/A* for weighted. Navmesh = graph.",
      ["Navmesh pathfinding", "Quest dependency graphs", "Dialogue/conversation trees"],
    ),
    "3.8": CE(
`#include <queue>
struct Event { float time; int id; };
struct EarlierFirst { bool operator()(const Event& a, const Event& b) const {
    return a.time > b.time;  // min-heap: smallest time on top
}};
std::priority_queue<Event, std::vector<Event>, EarlierFirst> schedule;
schedule.push({ 1.5f, 100 });
schedule.push({ 0.3f, 200 });
Event next = schedule.top();  // { 0.3f, 200 } — soonest event`,
      "A **min-heap** always gives the smallest element in O(log n). A* uses this for its open set; event systems use it for timed triggers.",
      ["A* open set", "Timed ability cooldown scheduling", "Event-driven game loop"],
    ),
    "3.9": CE(
`// Linear search — O(n)
int LinearFind(const std::vector<int>& arr, int target) {
    for (int i = 0; i < (int)arr.size(); ++i)
        if (arr[i] == target) return i;
    return -1;
}
// Binary search — O(log n), requires SORTED array
int BinaryFind(const std::vector<int>& arr, int target) {
    int lo = 0, hi = (int)arr.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
      "Linear search works on any data O(n). Binary search requires sorted data but is O(log n) — 1 million items ≈ 20 comparisons vs 1 million.",
      ["Finding item in unsorted inventory (linear)", "Looking up sorted score/rank table (binary)", "Range queries on sorted arrays"],
    ),
    "3.10": CE(
`// Quick sort — O(n log n) average (what you use in production)
void QuickSort(std::vector<int>& arr, int lo, int hi) {
    if (lo >= hi) return;
    int pivot = arr[(lo + hi) / 2];
    int i = lo, j = hi;
    while (i <= j) {
        while (arr[i] < pivot) ++i;
        while (arr[j] > pivot) --j;
        if (i <= j) { std::swap(arr[i], arr[j]); ++i; --j; }
    }
    if (lo < j) QuickSort(arr, lo, j);
    if (i < hi) QuickSort(arr, i, hi);
}
// UE: TArray::Sort(), Algo::Sort()`,
      "O(n²) sorts (bubble) teach Big-O; O(n log n) sorts (merge/quick) are what production uses. Sort scores for leaderboards, entities for draw order.",
      ["Leaderboard ranking", "Loot rarity ordering", "Transparent object sort (back-to-front)"],
    ),
    "3.11": CE(
`int Factorial(int n) {
    if (n <= 1) return 1;           // base case — STOPS recursion
    return n * Factorial(n - 1);    // recursive step — progress toward base
}
// Tree traversal — same pattern
void Traverse(class SceneNode* node) {
    if (!node) return;              // base case
    Process(node);
    for (auto* child : node->Children)
        Traverse(child);            // recurse on children
}`,
      "Every recursion needs a **base case** (stop) and a **progress** step (smaller input). Missing base case = stack overflow.",
      ["Factorial / Fibonacci (learning)", "Scene graph traversal", "Flood fill / procedural generation"],
    ),
    "3.12–3.14": CE(
`// O(n²) — nested loop over all actors
void SlowCollisionCheck(const std::vector<Actor*>& actors) {
    for (int i = 0; i < (int)actors.size(); ++i)
        for (int j = i + 1; j < (int)actors.size(); ++j)
            CheckPair(actors[i], actors[j]);  // 1000 actors = ~500k checks!
}

// O(n) — spatial hash: bucket actors by grid cell
void FastCollisionCheck(/* spatial hash grid */) {
    // only check actors in same/adjacent cells
}`,
      "Big-O vocabulary: O(1) < O(log n) < O(n) < O(n log n) < O(n²). Nested loops over all actors is O(n²) — fine for 5 enemies, catastrophic for 5000.",
      ["Choosing TMap over nested loops", "Profiling Tick logic that scales badly", "Interview complexity analysis"],
    ),
    "3.15": CE(
`// Single Responsibility — HealthComponent only manages health
class UHealthComponent {
    float Current, Max;
public:
    void TakeDamage(float amt) { Current = std::max(0.f, Current - amt); }
    float GetPercent() const { return Current / Max; }
};
// MovementComponent handles movement — separate reason to change
class UMovementComponent {
    float Speed;
public:
    void Move(const Vec2& dir) { /* ... */ }
};
// NOT one god-class with TakeDamage + Move + PlayAnimation + SaveToDisk`,
      "SOLID's **S**: one class, one reason to change. Splitting Health from Movement means a health-system refactor doesn't touch movement code.",
      ["UE component design (Health, Movement, Inventory as separate components)", "Refactoring god-actors", "Code review: spotting SRP violations"],
    ),
    "3.16": CE(
`// BAD — damage formula copy-pasted in 3 places
// WeaponA: dmg = base * 1.5f - armor;
// WeaponB: dmg = base * 1.5f - armor;  // same formula, will diverge!
// Trap:    dmg = base * 1.5f - armor;

// GOOD — one source of truth
namespace Combat {
    float CalcDamage(float base, float mult, float armor) {
        return std::max(0.f, base * mult - armor);
    }
}
// All weapons call Combat::CalcDamage(...)`,
      "**DRY**: every piece of knowledge should have a single, authoritative representation. When the damage formula changes, you change it once.",
      ["Centralizing damage/healing formulas", "Shared utility libraries", "Avoiding copy-paste between Blueprint and C++"],
    ),
    "3.17": CE(
`// KISS — 3 enemies in a jam game? Simple array is fine.
struct Enemy { float hp; void tick() { /* move toward player */ } };
Enemy enemies[3];

// YAGNI — don't build this until you NEED 5000 agents:
// class MassEntitySubsystem { archetypes, fragments, processors... };`,
      "**KISS**: simplest thing that works. **YAGNI**: don't build for imagined futures. A 3-enemy jam doesn't need ECS; a 5000-agent crowd might.",
      ["Choosing simple TArray before custom ECS", "Avoiding premature abstraction", "Scope control in game jams vs AAA"],
    ),
    "3.18": CE(
`// YAGNI violation — multiplayer hooks in a single-player prototype:
class Player {
    void SaveLocal() { /* needed now */ }
    void SyncToServer() { /* "might need later" — DON'T BUILD YET */ }
    void PredictInput()   { /* same — wait until MP is real */ }
};

// Build only what the current milestone needs:
class Player {
    void SaveLocal() { /* ship this */ }
};`,
      "Adding multiplayer hooks, plugin architecture, or ECS to a single-player prototype 'just in case' wastes time and adds complexity you'll never use.",
      ["Scoping portfolio projects realistically", "Phase 10 Project 4 before Project 5 (SP before MP)", "Resisting over-engineering in prototypes"],
    ),
    "3.19": CE(
`// Observer pattern — UE delegates
class Subject {
    std::vector<std::function<void(int)>> listeners;
public:
    void Subscribe(std::function<void(int)> fn) { listeners.push_back(fn); }
    void Notify(int value) { for (auto& fn : listeners) fn(value); }
};
// Factory pattern — spawning
// Enemy* SpawnEnemy(EEnemyType type) { switch(type) { ... } }
// Object Pool — bullets
// Bullet* AcquireBullet() { return pool[freeIndex++]; }`,
      "Named patterns solve recurring problems. UE **already gives you** many: Delegates (Observer), Components (Component), SpawnActor (Factory), Subsystems (Singleton replacement).",
      ["OnEnemyDied multicast delegate", "SpawnActor for enemy factory", "Bullet/particle object pools"],
    ),
    "3.20": CE(
`// Layered — UI never mutates core state directly
namespace Data     { struct GameState { int score; int lives; }; }
namespace Logic    { void AddScore(GameState& s, int pts) { s.score += pts; } }
namespace UI       { void RefreshHUD(const GameState& s) { /* read-only display */ } }

// BAD:  UI button directly does gameState.score += 100;
// GOOD: UI button calls Logic::AddScore(gameState, 100);`,
      "Layers with **downward dependencies**: UI → Logic → Data. Upper layers call lower abstractions; data never flows upward as direct mutation.",
      ["Separating UMG widgets from gameplay state", "View-model pattern for HUD", "Preventing UI from breaking game logic"],
    ),
    "3.21": CE(
`// Event-driven — producer doesn't know consumers
class EventBus {
    std::unordered_map<std::string, std::vector<std::function<void()>>> subs;
public:
    void Subscribe(const std::string& evt, std::function<void()> fn) {
        subs[evt].push_back(fn);
    }
    void Publish(const std::string& evt) {
        for (auto& fn : subs[evt]) fn();
    }
};
// Combat publishes "EnemyDied" → Score, Loot, Quest, Audio all react
// UE: delegates, Gameplay Events, Gameplay Tags`,
      "Events decouple systems. The combat system publishes `OnEnemyDied`; score/loot/quest systems subscribe — no direct dependencies between them.",
      ["OnEnemyKilled → score + loot + quest + achievement", "UE multicast delegates", "Gameplay Event Router / Messaging Subsystem"],
    ),
    "3.22": CE(
`// Component-based — compose behavior, don't inherit everything
class Actor {
    HealthComponent*    health;
    MovementComponent*  movement;
    AIComponent*        ai;
    InventoryComponent* inventory;
public:
    void Tick() {
        if (health->IsAlive()) {
            ai->Tick();
            movement->Tick();
        }
    }
};
// UE: AActor + UHealthComponent + UMovementComponent + ...
// Add/remove components without changing the Actor class`,
      "Build entities by **composing** reusable components instead of deep inheritance trees. This is Unreal's entire Actor-Component model.",
      ["Health + Movement + AI + Inventory on one enemy", "Adding a ShieldComponent without touching base class", "Lyra's component-heavy architecture"],
    ),
  },

  "phase-4": {
    _phase: {
      lead: "Modern C++ idioms side-by-side: smart pointers, move semantics, lambdas, and UE equivalents.",
      ...CE(
`#include <memory>
#include <vector>

class FInventory {
    std::vector<std::unique_ptr<class Item>> items;
public:
    void AddItem(std::unique_ptr<Item> item) {
        items.push_back(std::move(item));  // move, don't copy
    }
    // unique_ptr = sole owner; vector cleanup is automatic (RAII)
};

// UE non-UObject equivalent:
// TArray<TUniquePtr<FItem>> Items;
// For UObjects: UPROPERTY() AActor* Target;  // GC-tracked, NOT std::shared_ptr`,
        "Modern C++ eliminates manual `delete` via **RAII** and **move semantics**. UE mirrors this with `TUniquePtr`/`TSharedPtr` for non-UObjects and `UPROPERTY()` + GC for UObjects.",
        [
          "Replacing raw new/delete in Phase 2 projects",
          "Choosing std vs UE smart pointer types",
          "Phase 4 milestone: zero-leak refactor under sanitizer",
        ],
      ),
    },
    "4.1": CE(
`// auto — let the compiler infer type
auto count = items.size();           // size_t
auto& elem = items[0];               // reference — no copy
const auto& name = player.GetName();   // const ref — safe for large types

// UE style: prefer explicit types in public API headers
void ProcessPlayer(const FString& Name);  // clear to callers
// auto ok inside function bodies for iterators/complex types`,
      "`auto` reduces noise for obvious or complex types. UE style prefers **explicit types in headers** for API clarity; `auto` is fine for local variables and iterators.",
      ["Iterator loops over TMap/TArray", "Complex template return types", "Avoiding verbose type names locally"],
    ),
    "4.2": CE(
`AActor* target = nullptr;    // type-safe null — always use this
// NOT: AActor* target = NULL;  // old C macro
// NOT: AActor* target = 0;     // integer, ambiguous

if (target != nullptr) { /* safe */ }
// UE: if (IsValid(target)) { /* GC-safe check */ }`,
      "`nullptr` is type-safe — the compiler won't confuse it with an integer. Always pair raw UObject pointers with `IsValid()` before dereferencing.",
      ["Optional actor references", "Guard before calling methods on pointers", "Every AActor* / UActorComponent* check"],
    ),
    "4.3": CE(
`// std smart pointers — for NON-UObject C++ classes
auto item = std::make_unique<FItemData>();
auto shared = std::make_shared<FConfig>();

// UE equivalents:
// TUniquePtr<FItemData> Item;           — sole owner (non-UObject)
// TSharedPtr<FConfig> Cfg;              — ref-counted (non-UObject)
// TWeakObjectPtr<AActor> WeakTarget;    — UObject, non-owning
// UPROPERTY() AActor* Target;            — UObject, GC-owned (NOT std::shared_ptr!)`,
      "**Never** use `std::shared_ptr` for UObjects — GC owns them. Use `UPROPERTY()` raw pointers (tracked), `TWeakObjectPtr` (non-owning), or `TSoftObjectPtr` (async load).",
      ["Non-UObject helper classes (FItemData, FConfig)", "Weak references to actors that may be destroyed", "Avoiding dangling UObject pointers"],
    ),
    "4.4 & 4.5": CE(
`std::vector<FString> BuildLootList() {
    std::vector<FString> loot = { "Gold", "Potion", "Sword" };
    return loot;  // move, not copy (RVO / move semantics)
}

TArray<FString> Dest;
Dest.Append(MoveTemp(BuildLootList()));  // UE: MoveTemp = std::move

// Rule of 5: if you manage a resource, define/copy/move/destroy carefully
// Or follow Rule of 0: use smart pointers/containers and define nothing`,
      "**Move semantics** transfer ownership without copying — critical for large containers. UE's `MoveTemp()` is `std::move`. Understand this before profiling container copies.",
      ["Returning large TArrays from functions", "Move-appending to containers", "Avoiding expensive FString copies in hot loops"],
    ),
    "4.6": CE(
`TArray<AActor*> enemies;
// Lambda with capture — filter alive enemies
auto alive = enemies.FilterByPredicate([](AActor* a) {
    return a != nullptr && a->IsValid();  // by-value capture safe here
});

// DANGER: capturing [&] or [this] in async work that outlives the object
// AsyncTask(..., [this]() { DoWork(); });  // crash if object destroyed!
// Safe: capture weak ptr or copy needed data by value`,
      "Lambdas are inline anonymous functions. **Capture carefully**: `[this]` in async/deferred work causes dangling if the object is destroyed before the lambda runs.",
      ["FilterByPredicate / Sort on TArray", "BindLambda on delegates", "AsyncTask with safe captures"],
    ),
    "4.7": CE(
`TArray<int32> scores = { 90, 75, 88 };

// BAD — copies each element
for (int32 s : scores) { Process(s); }

// GOOD — no copy, read-only
for (const int32& s : scores) { Process(s); }

// Modify in place
for (int32& s : scores) { s += 10; }`,
      "Range-based for loops work with `TArray`, `TMap`, and STL containers. Use **`const auto&`** to avoid silent copies of large elements.",
      ["Iterating all actors in a TArray", "Processing TMap key-value pairs", "Any foreach-over-container loop"],
    ),
    "4.8": CE(
`constexpr int32 MaxPlayers = 4;
constexpr float DefaultSpeed = 600.f;
constexpr int32 InventorySlots = 20;

// Computed at compile time — zero runtime cost
static_assert(MaxPlayers > 0, "Must have at least 1 player");
// UE: complements TNumericLimits, enum values, macro constants`,
      "`constexpr` values are computed at **compile time** — no runtime cost. Use for constants that never change: max players, default speeds, inventory size.",
      ["Max team size, grid dimensions", "Compile-time validation with static_assert", "Replacing magic numbers with named constants"],
    ),
    "4.9–4.11": CE(
`// STL (plain C++ projects)          →  UE (engine code)
// std::vector<T>                     →  TArray<T>
// std::unordered_map<K,V>            →  TMap<K,V>
// std::string                        →  FString / FName / FText
// std::sort(v.begin(), v.end())      →  Algo::Sort(arr)

TArray<FString> names = { "Alice", "Bob", "Charlie" };
Algo::Sort(names);  // UE-integrated sort — use this, not std::sort on TArray`,
      "In Unreal-facing code, **always prefer UE containers and algorithms**. STL is fine in isolated non-engine modules. Mixing them causes allocator and serialization issues.",
      ["Every gameplay system using TArray/TMap/FString", "Sorting with Algo::Sort", "Migrating std:: code to UE types"],
    ),
    "4.12": CE(
`#include <thread>
#include <mutex>
#include <atomic>

std::atomic<int> counter{0};  // thread-safe increment
std::mutex logMutex;

void WorkerThread() {
    for (int i = 0; i < 1000; ++i) {
        counter.fetch_add(1);
        std::lock_guard lock(logMutex);
        // safe shared access
    }
}

// UE: AsyncTask, ParallelFor, FCriticalSection
// RULE: never touch UObjects from worker threads!`,
      "Multithreading requires synchronization (`mutex`, `atomic`) to prevent **data races**. In UE, most UObject/AActor work must stay on the **game thread** — offload only pure compute.",
      ["ParallelFor for heavy math (no UObject access)", "AsyncTask for background file I/O", "FCriticalSection for shared non-UObject data"],
    ),
    "4.13": CE(
`// Epic Coding Standard — follow from day one
class AMyCharacter : public ACharacter  // A = Actor
{
    GENERATED_BODY()
public:
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    float PlayerHealth;               // PascalCase

    UPROPERTY(EditAnywhere)
    bool bIsInvulnerable;             // b prefix for bool

    UFUNCTION(BlueprintCallable)
    void ApplyDamage(float Amount);   // verb phrase, PascalCase
};
// No: using namespace std;
// No: std::string in engine code — use FString`,
      "Epic's naming conventions (`A`/`U`/`F`/`E`/`I`/`T`/`b`) are not optional style — they're how every UE codebase communicates type categories.",
      ["Every UCLASS you write", "Code reviews at Unreal studios", "Making Blueprint-friendly APIs"],
      "cpp"
    ),
  },

  "phase-5": {
    _phase: {
      lead: "A complete C++ Interaction System — the Phase 5 milestone pattern: Actor + Component + Interface + UPROPERTY/UFUNCTION exposed to Blueprint.",
      ...CE(
`// IInteractable.h
UINTERFACE(MinimalAPI, BlueprintType)
class UInteractable : public UInterface { GENERATED_BODY() };
class IInteractable {
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintCallable, BlueprintNativeEvent)
    void Interact(AActor* Instigator);
};

// AInteractableActor.h
UCLASS()
class AInteractableActor : public AActor, public IInteractable {
    GENERATED_BODY()
public:
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString PromptText;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly)
    UStaticMeshComponent* Mesh;

    virtual void Interact_Implementation(AActor* Instigator) override;
};

// In Character: overlap → Cast<IInteractable> → Interact(this)`,
        "This is the **C++ base + Blueprint subclass** pattern: C++ defines the type, interface, and API; Blueprint child classes tune values and add VFX/SFX. `UPROPERTY`/`UFUNCTION` expose the system to designers.",
        [
          "Phase 5 milestone: Interaction System",
          "Any pick-up, door, NPC, or usable object",
          "Template for all future C++ gameplay systems",
        ],
      ),
    },
    "5.1": CE(
`// Unreal object hierarchy (simplified)
// UEngine → UWorld → ULevel → AActor → UActorComponent
// UGameInstance (persists across level loads)
//   └── UWorld (current level)
//         └── AActor (placed entities)
//               └── USceneComponent (transform)
//                     └── UStaticMeshComponent (visual)

// C++ for core types & performance; Blueprint for content/tuning
// Best: C++ base class + BP subclass (BP_MyCharacter : AMyCharacter)`,
      "Understanding the ownership graph prevents dangling references and tells you **where to put code**. GameInstance persists; World/Level/Actors are loaded/unloaded.",
      ["Choosing where to store persistent data (GameInstance vs SaveGame)", "Module and plugin boundaries", "C++ vs Blueprint decision for each feature"],
      "text"
    ),
    "5.2": CE(
`UCLASS(Blueprintable)
class UMyDataAsset : public UPrimaryDataAsset {
    GENERATED_BODY()
public:
    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    float BaseDamage;
};

// UObject = reflection + GC + serialization + editor visibility
// Plain C++ struct/class (no U) = algorithms, no editor, no GC`,
      "Everything Blueprint-spawnable derives from **UObject**, gaining reflection, GC, and serialization. Use plain C++ for pure algorithms that don't need editor or GC.",
      ["UPrimaryDataAsset for item/enemy definitions", "UObject-based subsystems", "When NOT to use UObject (pure math/helpers)"],
    ),
    "5.3 & 5.6": CE(
`UCLASS(BlueprintType, Blueprintable)
class AMyActor : public AActor {
    GENERATED_BODY()  // injected by UHT — enables reflection
public:
    UPROPERTY(EditAnywhere)
    float Speed;  // visible in editor + Blueprint because of UCLASS/UPROPERTY
};
// UHT parses headers → generates .generated.h → makes C++ visible to editor`,
      "The **reflection system** (UHT + macros) is why your C++ appears in the editor and Blueprint. Without `UCLASS()`/`UPROPERTY()`, C++ types are invisible to the engine.",
      ["Every engine-facing class you create", "Understanding .generated.h files", "Why changing UPROPERTY requires rebuild"],
    ),
    "5.4 & 5.5": CE(
`UCLASS()
class AMyActor : public AActor {
    GENERATED_BODY()
public:
    // Editable in editor AND Blueprint
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Stats")
    float Health;

    // Callable from Blueprint as a node
    UFUNCTION(BlueprintCallable, Category = "Combat")
    void TakeDamage(float Amount);

    // Replicated to clients (multiplayer preview)
    UPROPERTY(Replicated, BlueprintReadOnly)
    int32 Score;
};`,
      "`UPROPERTY` controls editor visibility, Blueprint access, GC tracking, and replication. `UFUNCTION` creates Blueprint nodes. **Every UObject pointer needs UPROPERTY()** or GC will delete it.",
      ["Exposing C++ variables to designers", "BlueprintCallable ability functions", "Setting up replicated properties"],
    ),
    "5.7": CE(
`UPROPERTY()
AActor* TargetActor;  // GC sees this reference — won't collect TargetActor

AActor* DanglingPtr;  // NO UPROPERTY — GC may delete object → CRASH

// Safe non-owning reference:
UPROPERTY()
TWeakObjectPtr<AActor> WeakTarget;  // doesn't prevent GC, returns null if gone

// Check before use:
if (WeakTarget.IsValid()) {
    WeakTarget->DoSomething();
}`,
      "UE's **garbage collector** frees UObjects no longer referenced by any `UPROPERTY`. Raw pointers without `UPROPERTY()` are invisible to GC — classic Blueprint-dev crash.",
      ["Storing references to other actors", "Fixing random crashes after GC runs", "Weak vs soft vs strong object pointers"],
    ),
    "5.8 & 5.9": CE(
`UCLASS()
class AMyCharacter : public ACharacter {
    GENERATED_BODY()
public:
    AMyCharacter() {
        // Create components in constructor — NOT BeginPlay
        MeshComp = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Mesh"));
        RootComponent = MeshComp;

        HealthComp = CreateDefaultSubobject<UHealthComponent>(TEXT("Health"));
    }
    UPROPERTY(VisibleAnywhere) UStaticMeshComponent* MeshComp;
    UPROPERTY(VisibleAnywhere) UHealthComponent* HealthComp;
};`,
      "Create components with **`CreateDefaultSubobject`** in the constructor. Favor **composition** (adding components) over deep inheritance. This is how UE scales.",
      ["Character with mesh + health + inventory components", "Reusable UActorComponent logic", "Adding features without modifying base class"],
    ),
    "5.10": CE(
`UCLASS()
class UMySaveSubsystem : public UGameInstanceSubsystem {
    GENERATED_BODY()
public:
    virtual void Initialize(FSubsystemCollectionBase& Collection) override;
    void SaveGame();
    void LoadGame();
};

// Access anywhere:
// GetGameInstance()->GetSubsystem<UMySaveSubsystem>()->SaveGame();
// Replaces hand-rolled singletons — engine manages lifetime`,
      "**Subsystems** are engine-managed singletons with defined lifetimes (GameInstance, World, LocalPlayer). Use them instead of static/global managers.",
      ["Save/load manager", "Audio director", "Event bus / game-wide services"],
    ),
    "5.11–5.15": CE(
`// Game Framework skeleton
AGameModeBase*    GameMode;    // rules (server-only): spawn, win/lose
AGameStateBase*   GameState;   // replicated match data: timer, score
APlayerController* PC;         // player intent: input, camera, HUD
APawn*            Pawn;        // possessed body in the world
ACharacter*       Character;   // Pawn + movement + capsule + skeletal mesh

// Flow: GameMode spawns PC → PC possesses Pawn → input flows PC → Pawn
// Replication: GameState/PlayerState replicate; GameMode does NOT`,
      "Every UE game uses this skeleton. Know **who owns what** and **what replicates** before building multiplayer — it saves months of refactoring.",
      ["Setting up a custom GameMode + Character in C++", "PlayerController input bindings", "Multiplayer authority rules (Phase 6 preview)"],
    ),
  },

  "phase-6": {
    _phase: {
      lead: "A networked health component with replication — the pattern behind every multiplayer gameplay system.",
      ...CE(
`UCLASS()
class UHealthComponent : public UActorComponent {
    GENERATED_BODY()
public:
    UHealthComponent() { SetIsReplicatedByDefault(true); }

    UPROPERTY(ReplicatedUsing = OnRep_Health, BlueprintReadOnly)
    float Health;

    UFUNCTION()
    void OnRep_Health() { OnHealthChanged.Broadcast(Health); }

    UFUNCTION(Server, Reliable)
    void ServerTakeDamage(float Amount);

    virtual void GetLifetimeReplicatedProps(TArray<FLifetimeProperty>& Out) const override {
        Super::GetLifetimeReplicatedProps(Out);
        DOREPLIFETIME(UHealthComponent, Health);
    }
};`,
        "Replication requires four pieces: `SetIsReplicatedByDefault`, `UPROPERTY(Replicated)`, `GetLifetimeReplicatedProps`, and authority-aware logic in `Server` RPCs. This pattern repeats for every networked property.",
        [
          "Phase 6 milestone: listen-server multiplayer prototype",
          "Any replicated player stat (health, ammo, score)",
          "Foundation before learning GAS replication",
        ],
      ),
    },
    "6.1": CE(
`// GAS ability activation (simplified)
UCLASS()
class UGA_Dash : public UGameplayAbility {
    GENERATED_BODY()
public:
    virtual void ActivateAbility(...) override {
        if (!CommitAbility()) return;  // checks cost/cooldown via tags
        ApplyGameplayEffectToOwner(...);  // modify attributes
        EndAbility(...);
    }
};
// Tags drive everything: State.Blocking, Ability.Dash.Cooldown, Effect.Buff.Speed`,
      "GAS standardizes abilities as **data-driven, tag-based, replicated** gameplay actions. Overkill for simple games; essential for complex networked combat.",
      ["Dash, fireball, shield abilities with cooldowns", "Attribute-driven health/mana/stamina", "AAA networked ability systems (Fortnite, Lyra)"],
    ),
    "6.2–6.4": CE(
`UFUNCTION(Server, Reliable)
void ServerFire(const FVector& Direction);

UFUNCTION(NetMulticast, Unreliable)
void MulticastPlayFireFX();

void AMyCharacter::Fire() {
    if (!HasAuthority()) {
        ServerFire(GetActorForwardVector());  // client asks server
        return;
    }
    // SERVER ONLY — authoritative logic
    ApplyDamage();
    MulticastPlayFireFX();  // everyone sees FX
}`,
      "**Server RPCs** for authoritative actions; **Multicast** for cosmetic FX. Never trust the client for damage/score. `HasAuthority()` gates server-only logic.",
      ["Replicated shooting/melee combat", "Pickup collection with server validation", "Any 'client requests, server decides' interaction"],
    ),
    "6.5": CE(
`UCLASS()
class UMySaveGame : public USaveGame {
    GENERATED_BODY()
public:
    UPROPERTY() int32 PlayerLevel;
    UPROPERTY() TArray<FString> InventoryItems;
    UPROPERTY() int32 SaveVersion = 1;  // for migration
};

// Save: UGameplayStatics::SaveGameToSlot(SaveObj, "Slot1", 0);
// Load: auto Obj = Cast<UMySaveGame>(UGameStatics::LoadGameFromSlot("Slot1", 0));`,
      "Save games serialize **UPROPERTY data** to disk. Always include a **version number** for migration when you add/remove fields in updates.",
      ["Player progression persistence", "Inventory/checkpoint saves", "Settings and key-bindings storage"],
    ),
    "6.6–6.8": CE(
`UCLASS(BlueprintType)
class UEnemyData : public UPrimaryDataAsset {
    GENERATED_BODY()
public:
    UPROPERTY(EditDefaultsOnly) FGameplayTag EnemyTag;
    UPROPERTY(EditDefaultsOnly) float MaxHealth;
    UPROPERTY(EditDefaultsOnly) TSoftObjectPtr<UStaticMesh> Mesh;  // async load
};

// Load when needed — not at startup:
// StreamableManager.RequestAsyncLoad(Mesh.ToSoftObjectPath(), callback);
// Tags: FGameplayTag::RequestGameplayTag("Enemy.Type.Orc")`,
      "**Data Assets** drive content without recompiling. **Soft references** load assets on demand (memory budget). **Gameplay Tags** replace fragile string comparisons.",
      ["Enemy/weapon/item definitions as data", "Async level streaming", "Tag-based ability/state filtering (GAS)"],
    ),
    "6.9–6.12": CE(
`// Behavior Tree task (C++ custom node)
UCLASS()
class UBTTask_Attack : public UBTTaskNode {
    GENERATED_BODY()
public:
    virtual EBTNodeResult::Type ExecuteTask(UBehaviorTreeComponent& OwnerComp, uint8* NodeMemory) override {
        APawn* pawn = OwnerComp.GetAIOwner()->GetPawn();
        if (!pawn) return EBTNodeResult::Failed;
        // trigger attack ability, play montage, etc.
        return EBTNodeResult::Succeeded;
    }
};
// Blackboard: "TargetActor" key set by EQS/perception
// BT: Selector → Sequence(HasTarget, MoveTo, Attack)`,
      "AI in UE = **Behavior Tree** (decisions) + **Blackboard** (memory) + **EQS** (spatial queries) + **Perception** (sight/hearing). Custom C++ BT tasks for game-specific logic.",
      ["Enemy patrol/chase/attack behavior", "EQS cover point selection", "Boss phase transitions via BT services"],
    ),
    "6.13 & 6.14": CE(
`// Drive animation from C++ gameplay state — not from AnimBP logic
UCLASS()
class UMyAnimInstance : public UAnimInstance {
    GENERATED_BODY()
public:
    UPROPERTY(BlueprintReadOnly) float Speed;
    UPROPERTY(BlueprintReadOnly) bool bIsInAir;

    virtual void NativeUpdateAnimation(float DeltaSeconds) override {
        APawn* pawn = TryGetPawnOwner();
        if (!pawn) return;
        Speed = pawn->GetVelocity().Size();
        bIsInAir = pawn->GetMovementComponent()->IsFalling();
    }
};
// AnimBP reads Speed/bIsInAir → blend space / state machine`,
      "Keep **gameplay state in C++**, let AnimBP handle **blending and visuals**. Heavy logic in AnimBP event graphs is a common performance and debugging trap.",
      ["Locomotion blend spaces driven by Speed", "Jump/fall/land state machine transitions", "Attack montage triggering from combat system"],
    ),
  },

  "phase-7": {
    _phase: {
      lead: "An automation test for gameplay math + a CI-friendly pattern — how studios verify code before merge.",
      ...CE(
`// MyGameCombatTest.cpp
IMPLEMENT_SIMPLE_AUTOMATION_TEST(FDamageFormulaTest,
    "MyGame.Combat.DamageFormula", EAutomationTestFlags::ApplicationContextMask)

bool FDamageFormulaTest::RunTest(const FString& Parameters) {
    TestEqual("Base damage", CalcDamage(50, 1.f, 10), 40);
    TestEqual("Armor blocks all", CalcDamage(5, 1.f, 100), 0);
    TestTrue("Never negative", CalcDamage(0, 1.f, 0) >= 0);
    return true;
}
// Run: session frontend → Automation tab, or CI via RunUAT Automation`,
        "Automation tests verify **gameplay-critical math and logic** without launching the full game. Studios run these in CI on every PR — broken tests block merge.",
        [
          "Phase 7 milestone: automation tests + CI pipeline",
          "Testing damage formulas, inventory rules, scoring logic",
          "Regression prevention before shipping patches",
        ],
      ),
    },
    "7.1–7.4": CE(
`# .gitignore for Unreal projects (essential)
Binaries/
DerivedDataCache/
Intermediate/
Saved/
.vs/
*.sln
*.suo

# Git LFS for large assets
*.uasset filter=lfs diff=lfs merge=lfs -text
*.umap filter=lfs diff=lfs merge=lfs -text

# Branch workflow: main → feature/damage-refactor → PR → review → merge`,
      "Never commit `Binaries/`, `Intermediate/`, or `Saved/` — they bloat the repo and cause merge hell. Use **Git LFS** or **Perforce** for binary assets. PRs are how code enters main.",
      ["Setting up a UE project on GitHub", "Perforce for AAA binary asset workflows", "Feature branch + PR workflow"],
      "text"
    ),
    "7.5": CE(
`// Code review checklist (apply when reviewing your own PRs too)
// [ ] Does it compile in Development AND Shipping?
// [ ] UPROPERTY on every UObject pointer?
// [ ] No Tick logic that could be timer/event-driven?
// [ ] Const-ref params for large types?
// [ ] Tests for gameplay-critical math?
// [ ] No hardcoded magic numbers — use DataAssets/consts?`,
      "Code review catches bugs, spreads knowledge, and enforces standards. Review **behavior and design**, not just formatting (let the linter handle style).",
      ["Team PR reviews at Unreal studios", "Self-review before submitting PR", "Reviewing Blueprint ↔ C++ boundary changes"],
      "text"
    ),
    "7.6": CE(
`// BEFORE — one god function
void HandleCombat(AActor* a, AActor* b) {
    // 80 lines: damage, FX, sound, score, quest, loot...
}

// AFTER — extracted, testable, single-responsibility
void ApplyDamage(AActor* from, AActor* to, float amount);
void PlayCombatFX(AActor* at, EDamageType type);
void NotifyCombatEvents(AActor* victim, AActor* killer);
// HandleCombat now orchestrates — each piece is testable alone`,
      "Refactoring improves **structure without changing behavior**. Do it continuously, backed by tests. Never refactor + add features in the same PR.",
      ["Extracting god-classes into components", "Renaming for clarity", "Flattening deep nesting"],
    ),
    "7.7–7.9": CE(
`// GitHub Actions CI (simplified)
// .github/workflows/build.yml
// on: [pull_request]
// jobs:
//   build:
//     runs-on: windows-latest
//     steps:
//       - uses: actions/checkout@v4
//       - run: RunUAT BuildCookRun -project=MyGame.uproject -build -compile
//       - run: RunUAT Automation -project=MyGame -test=MyGame.*`,
      "CI runs **build + tests automatically** on every PR. If CI is red, you don't merge. This is standard at every professional studio.",
      ["Automated build on every commit", "Running automation tests in CI", "Catch compile breaks before they hit main"],
      "text"
    ),
    "7.10": CE(
`// MyGame.Build.cs — module dependencies
public class MyGame : ModuleRules {
    public MyGame(ReadOnlyTargetRules Target) : base(Target) {
        PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
        PublicDependencyModuleNames.AddRange(new string[] {
            "Core", "CoreUObject", "Engine", "GameplayAbilities"
        });
        PrivateDependencyModuleNames.AddRange(new string[] { "Slate", "UMG" });
    }
}
// UBT reads this → determines compile order and linked modules`,
      "`.Build.cs` files define **module dependencies**. Circular dependencies fail the build. Splitting into modules speeds compile times and enforces boundaries.",
      ["Adding a plugin/module dependency", "Fixing circular dependency errors", "Multi-module project structure (Phase 8)"],
    ),
    "7.11–7.13": CE(
`// Scoped cycle counter — shows in Unreal Insights / stat unit
void AMyActor::Tick(float DeltaTime) {
    SCOPE_CYCLE_COUNTER(STAT_MyActorTick);
    Super::Tick(DeltaTime);
    // ... expensive logic ...
}

// Console: stat unit, stat game, stat fps
// Unreal Insights: CPU trace → find what's eating your frame budget
// RULE: profile FIRST, then optimize the hot path — never guess`,
      "Profiling tells you **where** time is spent. `SCOPE_CYCLE_COUNTER` marks your code in traces. Optimize what the profiler says is slow — not what you assume is slow.",
      ["Finding Tick-heavy actors eating frame time", "Before/after optimization verification", "Memory profiling with LLM/memreport"],
    ),
  },

  "phase-8": {
    _phase: {
      lead: "A modular event bus subsystem — decoupled architecture that scales to team-sized codebases.",
      ...CE(
`// UGameEventBusSubsystem.h — service in Core layer
UCLASS()
class UGameEventBusSubsystem : public UGameInstanceSubsystem {
    GENERATED_BODY()
public:
    DECLARE_DYNAMIC_MULTICAST_DELEGATE_OneParam(FOnEnemyDied, AActor*, Enemy);
    UPROPERTY(BlueprintAssignable) FOnEnemyDied OnEnemyDied;

    void BroadcastEnemyDied(AActor* Enemy) { OnEnemyDied.Broadcast(Enemy); }
};

// Combat (producer): GetSubsystem<UGameEventBusSubsystem>()->BroadcastEnemyDied(this);
// Score (consumer):   EventBus->OnEnemyDied.AddDynamic(this, &AScoreManager::HandleEnemyDied);
// Quest (consumer):   EventBus->OnEnemyDied.AddDynamic(this, &AQuestManager::HandleEnemyDied);`,
        "The **event bus** decouples producers from consumers. Combat doesn't know about score/quest/audio — it publishes an event; interested systems subscribe. This is layered + event-driven architecture.",
        [
          "Phase 8 milestone: modular inventory + economy design doc",
          "Any cross-system notification (combat → UI → audio → achievements)",
          "Plugin-friendly architecture with clean public API",
        ],
      ),
    },
    "8.1": CE(
`// Module with clear public API (Public/) vs implementation (Private/)
// Public/IMyInventoryInterface.h  — what other modules may call
// Private/MyInventorySystem.cpp   — how it works internally

class IMyInventoryInterface {
public:
    virtual bool AddItem(FItemId id, int32 count) = 0;
    virtual bool RemoveItem(FItemId id, int32 count) = 0;
};
// Other modules depend on the INTERFACE, not the concrete class`,
      "Large-scale design = modules with **clear boundaries and contracts**. Depend on interfaces (abstractions), not concrete implementations — enables swapping and testing.",
      ["Splitting game into Core/Gameplay/UI modules", "Public/Private folder convention", "Dependency inversion for testability"],
    ),
    "8.2": CE(
`// Layered call flow — dependencies point DOWN only
// UI::RefreshHUD()           → reads from → Gameplay::GetScore()
// Gameplay::ApplyDamage()    → uses       → Core::EventBus
// Core::EventBus             → reads from → Data::EnemyTable
// NEVER: Data layer calling UI layer directly`,
      "Presentation → Gameplay → Core/Services → Data. Upper layers depend on lower abstractions. Violating layer direction creates spaghetti dependencies.",
      ["HUD reading score through a service, not direct actor refs", "Gameplay systems using DataAssets, not hardcoded values", "Preventing UI from mutating core game state"],
      "text"
    ),
    "8.3": CE(
`// MyInventorySystem.uplugin
// {
//   "Modules": [{ "Name": "MyInventorySystem", "Type": "Runtime" }],
//   "Plugins": [{ "Name": "GameplayAbilities", "Enabled": true }]
// }

// Other projects enable the plugin → get inventory for free
// Public API in plugin's Public/ folder; sample content in Content/`,
      "Plugins package features as **reusable, versioned units** with a public API. Trade-off: more boilerplate upfront, but enables reuse across projects and parallel team development.",
      ["Phase 10 Project 6: architect-level plugin", "Shared studio tools/plugins", "Marketplace-style modular features"],
      "text"
    ),
    "8.4": CE(
`// MyGame.Build.cs — enforce module boundaries
PublicDependencyModuleNames.AddRange(new string[] {
    "Core", "Engine", "MyGameCore"  // public deps
});
PrivateDependencyModuleNames.AddRange(new string[] {
    "MyGameGameplay", "Slate", "UMG"  // private deps
});
// MyGameGameplay CANNOT include headers from MyGameUI
// Build error if you try → enforced architecture`,
      "UE **modules** with explicit `.Build.cs` dependencies enforce architecture at compile time. Circular deps fail the build — the compiler is your architecture guard.",
      ["Splitting a monolith game module into Core/Gameplay/UI", "Faster incremental builds", "Phase 8 milestone: refactor into modules/plugins"],
    ),
    "8.5": CE(
`// Same EventBus pattern — shown again because it's central
// Producer: BroadcastEnemyDied(enemy)
// Consumers: Score.OnEnemyDied, Quest.OnEnemyDied, Audio.OnEnemyDied
// Trade-off: flexible & decoupled vs harder to trace call flow
// Debug tip: log every publish/subscribe in development builds`,
      "Event systems trade **traceability** for **flexibility**. When a bug fires in a subscriber, trace from the broadcast log. Use breakpoints on the delegate, not grep for direct calls.",
      ["Cross-system reactions to combat/quest/inventory events", "Gameplay Message Subsystem (UE5)", "Decoupling audio/VFX from gameplay logic"],
    ),
    "8.6": CE(
`// Dependency Inversion — depend on abstractions
class UQuestManager : public UGameInstanceSubsystem {
    TScriptInterface<IInventoryInterface> Inventory;  // NOT concrete UMyInventory*
public:
    void Initialize() {
        Inventory = GetGameInstance()->GetSubsystem<UMyInventorySystem>();
    }
    void OnQuestComplete() {
        Inventory->AddItem(RewardItemId, 1);  // via interface
    }
};
// Swap inventory implementation without changing QuestManager`,
      "High-level modules depend on **interfaces**, not concrete classes. Enables swapping implementations, mocking in tests, and parallel development.",
      ["IInventory, IInteractable, IDamageable interfaces", "Injecting subsystems as dependencies", "Avoiding circular module dependencies"],
    ),
    "8.7": CE(
`// Service-oriented thinking — each capability has a contract
// ISaveService:   Save(), Load(), HasSave()
// IAudioService:  PlaySFX(id), PlayMusic(id), SetVolume()
// INetService:    Connect(), SendRPC(), GetLatency()

UCLASS()
class UMySaveSubsystem : public UGameInstanceSubsystem, public ISaveService {
    // implements ISaveService contract
};
// Callers use ISaveService* — don't care about implementation details`,
      "Services are **capabilities with contracts**. Each can evolve, be replaced, or be mocked independently. Bridges to backend/cloud services in Phase 9.",
      ["Save, audio, matchmaking as services", "Backend API integration behind IOnlineService", "Testing with mock services"],
    ),
    "8.8": CE(
`// Scalable gameplay: don't Tick every actor every frame
void AMyActor::Tick(float dt) {
    if (GetDistanceToPlayer() > 3000.f) return;  // LOD for logic
    // expensive AI only when player is near
}

// Object pool — avoid spawn/destroy churn
ABullet* Pool::Acquire() { return freeList.Pop(); }
void Pool::Release(ABullet* b) { b->SetHidden(true); freeList.Push(b); }`,
      "Design for **10× scale**: tick throttling by distance, object pooling, spatial partitioning, data-driven config. O(n²) per-frame logic kills frame rate at scale.",
      ["Bullet/particle pooling", "AI tick rate reduction at distance", "Spatial hash for proximity queries instead of nested loops"],
    ),
  },

  "phase-9": {
    _phase: {
      lead: "ParallelFor for offloading heavy compute + a backend REST call pattern — senior-level engineering.",
      ...CE(
`// ParallelFor — heavy compute on worker threads (NO UObject access!)
TArray<float> heights; heights.SetNum(1000000);
ParallelFor(heights.Num(), [&](int32 i) {
    heights[i] = ComputeTerrainHeight(i);  // pure math — thread-safe
});

// Backend REST call (game thread initiates, callback on HTTP complete)
FHttpModule::Get().CreateRequest()
    ->SetURL("https://api.mygame.com/leaderboard")
    ->SetVerb("POST")
    ->OnProcessRequestComplete().BindLambda([](FHttpRequestPtr Req, FHttpResponsePtr Res, bool bOk) {
        if (bOk) { /* parse JSON, update UI */ }
    })->ProcessRequest();`,
        "**ParallelFor** offloads pure compute to worker threads. **HTTP requests** integrate backend services. Both require understanding thread safety — never touch UObjects from worker threads.",
        [
          "Phase 9 specialization: networking + backend combo",
          "Terrain/procedural generation at scale",
          "Leaderboard/accounts/matchmaking integration",
        ],
      ),
    },
    "9.1": CE(
`// Custom editor module — extends the engine itself
class FMyGameEditorModule : public IModuleInterface {
public:
    virtual void StartupModule() override {
        FPropertyEditorModule& PropModule = FModuleManager::LoadModuleChecked<FPropertyEditorModule>("PropertyEditor");
        // Register custom detail panel, menu extension, asset action...
    }
};
// IMPLEMENT_MODULE(FMyGameEditorModule, MyGameEditor)`,
      "Engine programming = custom **editor tools**, detail panels, asset actions, and gameplay debugger extensions. Requires engine source access and module understanding.",
      ["Custom editor utility widgets", "Asset validation tools", "Automated content pipeline scripts"],
    ),
    "9.2": CE(
`// Simplified render pipeline mental model
// CPU: Cull → Sort → Issue draw calls
// GPU: Vertex Shader → Rasterize → Fragment Shader → Output

// Performance levers:
// - Reduce draw calls (merge meshes, instancing)
// - Reduce overdraw (occlusion, LOD)
// - Shader complexity (material instruction count)
// stat scenerendering — see draw call count live`,
      "Rendering is a **pipeline**: CPU prepares draw calls, GPU executes shaders. Draw calls, overdraw, and shader complexity are the three main perf levers.",
      ["Diagnosing high draw call counts", "Material optimization (instruction count)", "LOD and instancing for foliage/crowds"],
      "text"
    ),
    "9.3": CE(
`// UE memory allocators — for perf-critical custom containers
// FMemory::Malloc(size) / FMemory::Free(ptr)
// TMemStackAllocator — frame-scoped temp allocations (fast, bulk free)
// Pool allocator pattern:
class FBulletPool {
    TArray<ABullet*> Free;
public:
    ABullet* Acquire() { return Free.Num() ? Free.Pop() : SpawnNew(); }
    void Release(ABullet* b) { b->Reset(); Free.Push(b); }
};`,
      "Custom allocators reduce **fragmentation** and allocation overhead. `TMemStackAllocator` for frame-temp data; object pools for spawn/destroy hot paths. Matters for console memory budgets.",
      ["Bullet/particle pools (also a design pattern)", "Frame-scoped temp allocations", "Console memory budget compliance"],
    ),
    "9.4 & 9.5": CE(
`// Task Graph — UE's job system
FFunctionGraphTask::CreateAndDispatchWhenReady([]()
{
    // runs on worker thread — NO UObjects here!
    HeavyPureComputation();
}, TStatId(), nullptr, ENamedThreads::AnyBackgroundThreadNormalTask);

// Game thread continues; result consumed next frame via AsyncTask back to game thread
AsyncTask(ENamedThreads::GameThread, [result]() {
    ApplyResultToActor(result);  // UObject work ONLY on game thread
});`,
      "UE's task graph runs work on **worker threads**. Rule: compute on workers, **apply results on game thread**. Data races and UObject access from wrong threads are senior-level bugs.",
      ["Async terrain generation", "Background asset processing", "Thread-safe logging and metrics"],
    ),
    "9.6": CE(
`// ECS (Entity-Component-System) — data-oriented design
// Entity = ID (just a number)
// Component = pure data (Position, Velocity, Health — no methods)
// System = logic that processes all entities with matching components

// UE's Mass Entity framework (Phase 9 specialization):
// FMagicEntityHandle Entity = EntityManager.CreateEntity();
// EntityManager.AddFragment<FPositionFragment>(Entity, {100, 0, 200});
// Processor reads contiguous arrays — cache-friendly for 5000+ agents`,
      "ECS separates **data** (components) from **logic** (systems) for cache-friendly batch processing. UE's **Mass Entity** is the engine-native ECS for large agent counts.",
      ["Crowd simulation (5000+ agents)", "Contrast with Actor/Component model (better for <100 complex entities)", "When to choose ECS vs Actors"],
    ),
    "9.7": CE(
`// Advanced networking — replication graph (UE 4.22+)
// Instead of replicating to ALL clients, define relevancy rules:
// UReplicationGraphNode_GridSpatialization2D — spatial grid
// Only replicate actors in nearby grid cells to each client

// Dedicated server authority:
// if (HasAuthority()) { ApplyAuthoritativeDamage(); }
// Client prediction for movement; server reconciliation for hits`,
      "At scale, **replication graph** replaces default relevancy with spatial grids. Dedicated servers hold authority; clients predict locally and reconcile.",
      ["Phase 9 + Project 5: multiplayer at scale", "Dedicated server fleet deployment", "Lag compensation and rollback"],
    ),
    "9.8–9.10": CE(
`// REST API from UE — leaderboard submission
void SubmitScore(int32 Score) {
    TSharedRef<IHttpRequest> Req = FHttpModule::Get().CreateRequest();
    Req->SetURL(TEXT("https://api.mygame.com/scores"));
    Req->SetVerb("POST");
    Req->SetHeader("Content-Type", "application/json");
    Req->SetContentAsString(FString::Printf(TEXT("{\\"score\\":%d}"), Score));
    Req->OnProcessRequestComplete().BindStatic(&OnScoreSubmitted);
    Req->ProcessRequest();
}
// Dedicated server in Docker → EOS/Steam for matchmaking → this for leaderboards`,
      "Backend integration connects UE to **external services**: auth, leaderboards, matchmaking, cloud saves. Dedicated servers in containers scale horizontally.",
      ["Leaderboard submission", "Player authentication via EOS/Steam", "Containerized dedicated server deployment"],
    ),
  },

  "phase-10": {
    _phase: {
      lead: "Starter code for Portfolio Project 3 (Hybrid Blueprint + C++ Unreal) — the employability milestone.",
      ...CE(
`// Project 3 starter: C++ interaction component exposed to Blueprint
UCLASS(ClassGroup=(Custom), meta=(BlueprintSpawnableComponent))
class UInteractableComponent : public UActorComponent {
    GENERATED_BODY()
public:
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Interaction")
    FText PromptText;

    UFUNCTION(BlueprintCallable, Category="Interaction")
    void Interact(AActor* Instigator);

    UFUNCTION(BlueprintImplementableEvent, Category="Interaction")
    void OnInteract(AActor* Instigator);  // BP override for VFX/SFX
};
// BP child: BP_PressurePlate → override OnInteract → play particles
// C++ handles logic; Blueprint handles content — the professional split`,
        "Portfolio Project 3 proves you can build the **C++ ↔ Blueprint boundary** correctly. C++ defines types and rules; Blueprint subclasses tune content. This is what hiring managers look for.",
        [
          "Portfolio Project 3: Hybrid Blueprint + C++",
          "Employability milestone (~6 months)",
          "Template for all future UE portfolio pieces",
        ],
      ),
    },
    "P1": CE(
`// Project 1: Console RPG — turn-based combat loop
while (player.IsAlive() && enemy.IsAlive()) {
    int attack = ReadInt("Choose attack (1=Strike 2=Heavy): ");
    int damage = CalcDamage(attack, enemy.Armor);
    enemy.TakeDamage(damage);
    if (!enemy.IsAlive()) break;
    enemy.Attack(player);
}
SaveScoreToFile("save.txt", player.Score);`,
      "Project 1 proves **structured programming**: loops, functions, file I/O, input validation. No engine — just C++ fundamentals from Phase 1–2.",
      ["First portfolio piece for GitHub", "Phase 1 milestone: Mini RPG", "Demonstrating clean console C++ to employers"],
    ),
    "P2": CE(
`// Project 2: OOP simulation with polymorphism + tests
class Entity { public: virtual void Tick() = 0; virtual ~Entity() = default; };
class Rabbit : public Entity { public: void Tick() override { Hop(); } };
class Fox   : public Entity { public: void Tick() override { Hunt(); } };

TEST_CASE("Fox hunts when rabbit nearby") {
    Ecosystem eco;
    eco.Add<Fox>(); eco.Add<Rabbit>();
    eco.Tick();
    REQUIRE(eco.HuntCount() == 1);
}`,
      "Project 2 proves **OOP + patterns + unit tests**. Polymorphic entities, observer events, custom containers — Phase 2–4 skills in one repo with CI.",
      ["Phase 2–4 capstone", "Catch2/GoogleTest integration", "Shows testing discipline to employers"],
    ),
    "P3": CE(
`// Project 3: see Phase 10 _phase showcase above
// Key files:
// Source/MyGame/Public/Components/InteractableComponent.h
// Source/MyGame/Public/Characters/MyCharacter.h
// Source/MyGame/Public/Subsystems/GameEventBus.h
// Content/Blueprints/BP_MyCharacter.uasset  (child of C++ class)`,
      "Project 3 is the **employability milestone**: C++ systems + Blueprint content + README explaining every C++ vs BP decision.",
      ["Junior Unreal C++ job applications", "Phase 5 milestone: Interaction System", "Demo video + architecture diagram in README"],
    ),
    "P4": CE(
`// Project 4: Single-player vertical slice architecture
// Source/
//   CoreSystems/   — SaveSubsystem, EventBus, Config
//   Gameplay/      — Combat, AI, Inventory (C++ base classes)
//   UI/            — HUD widgets bound to subsystem data
// Content/
//   Data/EnemyData/*.uasset     — data-driven enemies
//   Blueprints/BP_Enemy_Orc     — BP subclass of AEnemyBase
// Docs/design-doc.md            — architecture + trade-offs`,
      "Project 4 proves **production-level single-player**: AI (BT+EQS), data-driven content, save/load, profiling, modular modules, design doc.",
      ["Mid-level portfolio piece (~12 months)", "Phase 6–7 skills demonstrated", "Profiled to 60fps with Unreal Insights screenshots"],
    ),
    "P5": CE(
`// Project 5: Multiplayer — listen server + dedicated server build
// Source/MyGame/Private/Net/MyCharacter.cpp
void AMyCharacter::GetLifetimeReplicatedProps(TArray<FLifetimeProperty>& Out) const {
    Super::GetLifetimeReplicatedProps(Out);
    DOREPLIFETIME(AMyCharacter, Health);
}
UFUNCTION(Server, Reliable) void ServerFire();
// DedicatedServer target in .Target.cs
// Backend: POST /match/join → GET /leaderboard`,
      "Project 5 proves **networked gameplay**: replication, authority, dedicated server build, backend hooks. Multiplayer is a top hiring signal.",
      ["Phase 6 + 9 networking skills", "Dedicated server deployment", "Strongest employability differentiator"],
    ),
    "P6": CE(
`// Project 6: Architect-level plugin
// Plugins/MyQuestSystem/
//   Source/MyQuestSystem/Public/IQuestInterface.h    — public API
//   Source/MyQuestSystem/Private/QuestManager.cpp   — implementation
//   Content/Samples/                                 — demo content
//   Docs/architecture.md                             — ADRs + diagrams
//   MyQuestSystem.uplugin
// Semantic versioning: 1.0.0 → 1.1.0 (new feature) → 2.0.0 (breaking API change)`,
      "Project 6 proves **architect-level thinking**: reusable plugin, clean public API, tests, samples, documentation, ADRs, semantic versioning.",
      ["Senior/Lead portfolio capstone (~24 months)", "Phase 8 architecture skills", "Publishable open-source UE plugin"],
    ),
  },
});
