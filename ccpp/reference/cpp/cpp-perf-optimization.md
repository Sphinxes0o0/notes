---
title: "C++ Performance Optimization"
description: "C++ performance optimization is the practice of reducing CPU cycles, memory bandwidth usage, and memory allocation overhead through a combination of hardware-aware progra"
type: entity
tags: [cpp, performance, optimization, cpu-cache, simd, profiling, abseil]
created: 2026-05-22
sources: [pdf-cpp-slides, pdf-cpp-perf-memory, pdf-cpp-modern-books, abseil-fast-hints]
---

# C++ Performance Optimization

## Definition

C++ performance optimization is the practice of **reducing CPU cycles, memory bandwidth usage, and memory allocation overhead** through a combination of hardware-aware programming, algorithmic improvements, and profiling-driven refinement. The foundational principle: **measure first, optimize only what matters**.

## Foundational Principles

### Amdahl's Law
System speedup is limited by the **non-parallelizable fraction**:

```text
S = 1 / ((1 - P) + P/N)
```

Where `P` = parallelizable fraction, `N` = number of parallel resources. Focus optimization effort on the serial bottleneck.

### 90/10 Rule
90% of execution time is spent in **10% of code** (the "hot path"). Optimization should target measurable hotspots, not intuition.

### Optimization Strategies (from Kurt Guntheroth's *Optimized C++*)

1. Use a good compiler with optimization flags (`-O2`/`-O3`, LTO, PGO)
2. Use better algorithms — O(n log n) vs O(n²) matters more than micro-optimizations
3. Use better libraries — std::vector over raw arrays, std::string over C strings
4. Reduce memory allocation and copying — move semantics, object pools, pre-allocation
5. Remove unnecessary computations — hoisting loop-invariant code
6. Use better data structures — cache-friendly layouts, avoid indirection
7. Increase concurrency — parallelize independent work
8. Optimize memory management — allocator selection, memory pools

## Memory Hierarchy Optimization

### Cache Levels (x86/x64)

| Level | Latency | Bandwidth | Capacity | Key Techniques |
|-------|---------|-----------|---------|----------------|
| L1 | ~1–4 cycles | ~150 GB/s | 64–512 KB/core | Data locality, alignment, false sharing avoidance |
| L2 | ~10 cycles | ~50–100 GB/s | 256 KB–16 MB/core | Loop unrolling, prefetching, avoid cross-cache-line access |
| L3 | ~20–50 cycles | ~40–80 GB/s | 8–512 MB (shared) | NUMA awareness, thread data placement |
| DRAM | ~60–120 ns | ~20–60 GB/s | GB-level | Memory pools, avoid frequent alloc/free |

### Cache Line
Cache lines are **64 bytes** on modern x86. A single load instruction loads the entire line. Key implications:
- **False sharing**: two threads modifying different variables on the same cache line cause cache line invalidation storms (avoid with padding or `std::hardware_destructive_interference_size`)
- **Strided access**: accessing every 64th byte thrashes the cache; sequential access is vastly superior
- **Write policies**: write-back is common; be aware of write-combining

### NUMA (Non-Uniform Memory Access)
In multi-socket systems, local memory is faster than remote memory:
- Use `numactl` or libnuma to bind threads to cores and allocate local memory
- Interleave allocations across memory channels for bandwidth-intensive workloads

### Memory Bandwidth
DRAM bandwidth is limited and often the bottleneck for large data copies:
- Avoid unnecessary memory copies (use `std::move`, `std::span`, views)
- Use memory pools to reduce `new`/`delete` overhead
- Batch operations to amortize per-item overhead

## CPU-Side Optimization

### Registers
- x86-64 has 16 general-purpose registers
- Simple, tight loops fully registerize — compilers optimize these aggressively
- Avoid excessive local variables or complex control flow that inhibits register allocation

### Instruction-Level Parallelism
- **Pipelining**: CPUs overlap execution of multiple instructions
- **Superscalar**: CPUs issue multiple instructions per cycle
- **Out-of-order execution**: CPU reorders independent instructions
- Data dependencies (RAW hazards) break ILP — keep dependent chains short

### SIMD (Single Instruction, Multiple Data)
- Process multiple data elements per instruction (e.g., AVX-512: 512-bit = 16 floats × 32-bit)
- Use when processing large arrays: image processing, numerical computation, parsers
- `std::experimental::SIMD` (C++26 will have `std::simd`), or intrinsics (`<immintrin.h>`)
- Profile to verify: SIMD overhead can exceed benefit for small datasets

### Branch Prediction
- CPUs predict branch targets to keep the pipeline full
- Mispredictions cause pipeline flushes (~15–20 cycle penalty)
- Patterns: use branchless alternatives for simple conditions; ensure hot code is contiguous in memory

## Profiling Tools

### `perf` (Linux)
Hardware PMU events:
- `cpu-cycles`, `instructions` — basic efficiency
- `cache-misses`, `L1-dcache-load-misses` — cache behavior
- `branch-misses` — branch predictor effectiveness
- `context-switches` — OS overhead

Commands:
- `perf stat` — event counting
- `perf record` — sampling profiler
- `perf report` — annotate with source/assembly

### eBPF (`bcc`, `bpftrace`)
Dynamic kernel/userspace tracing without instrumenting code:
- `kprobes`/`kretprobes` — kernel function entry/return
- `uprobes`/`uretprobes` — user-space function entry/return
- `tracepoints` — stable kernel ABI trace points
- `perf_events` — hardware PMU sampling

### Intel Processor Trace (IPT)
Hardware-level control-flow tracing:
- Sub-ns timing resolution
- Captures taken/not-taken for every conditional branch, indirect jump target
- Use `perf intel-pt` to record and decode

### PolarDB Fast Stack
Async stack dumping with 1/131th overhead of `pstack` (14% QPS impact vs. 100% for `pstack`).

## Relationship to Existing Entities

- [move-semantics](./move-semantics.md) — `std::move` eliminates unnecessary copies of large objects
- [constexpr](./constexpr.md) — move computation to compile time; zero runtime cost
- [cpp-stl-containers](./cpp-stl-containers.md) — `std::vector` cache-friendly vs `std::list`; `reserve()` prevents reallocation
- [cpp-memory-management](./cpp-memory-management.md) — 内存管理深入分析
- [cpp-memory-model](./cpp-memory-model.md) — Memory ordering and atomics for concurrent access
- [cpp-stl-algorithms](./cpp-stl-algorithms.md) — `std::for_each` with SIMD, algorithms vs hand-written loops
- [concurrency](./concurrency.md) — parallel execution requires understanding Amdahl's Law; `std::thread` for parallelism
- [if-constexpr](./if-constexpr.md) — compile-time branch elimination reduces instruction cache pressure

## Abseil-Specific Techniques

Complements the hardware-level principles above with **API-level practice** distilled from
[abseil.io/fast/hints.html](https://abseil.io/fast/hints.html). These are the
abseil team's pragmatic guidance, distinct from general performance theory.

### The 3% Philosophy (vs. the Knuth Misquote)

"Premature optimization is the root of all evil" is widely cited **out of context**.
Knuth's full quote: "We should forget about small efficiencies, say about **97% of the time**.
Yet we should not pass up our opportunities in that **critical 3%**."

The abseil position: **choose the faster alternative at write time if it does not impact
readability/complexity significantly**. Reasons "let's profile later" is often wrong:

1. A large system with no perf concerns during development ends up with a **flat profile** — no obvious hotspots, perf lost everywhere
2. **Library code** is hardest to fix later — users hit the perf problem, not the author
3. Heavy-use systems resist significant changes
4. Easy wins are invisible until you measure, leading to over-replication / over-provisioning

### The `absl::*` Container Selection Heuristics

Not just "use better containers" — abseil has **specific defaults** that should be
reached for reflexively:

| Situation | Default to | Why |
|-----------|-----------|-----|
| Small-N vector (usually &lt; 8 elements) | `absl::InlinedVector<T, N>` over `std::vector` | Avoids heap allocation for the common case |
| Large flat key→value lookup, **insertion-order NOT important** | `absl::flat_hash_map<K, V>` over `std::unordered_map` | Cache-friendly; ~2x faster typical workloads |
| Stable iteration order required | `absl::btree_map<K, V>` over `std::map` | B-tree cache behavior + faster lookups |
| Small fixed-size int-keyed map | `gtl::small_map<K, V, N>` | Falls back to linear scan in inline array, no allocation |
| Membership test (no value) | `util::bitmap::InlinedBitVector` for dense small sets | 32x smaller than `std::set<bool>` |
| Large int-keyed flat map | `gtl::vector32<K>` | 32-bit index → 4x pointer-space savings |
| Doubly-linked intrusive list | `gtl::intrusive_list<T>` | No separate node allocation; list ops are O(1) pointer tweaks |
| Return value with possible error | `absl::StatusOr<T>` (limit use) | Avoids exception overhead on hot paths; **but** every `StatusOr` carries cost, so don't over-decorate return types |

### "View" Types (Cheap Reference, No Ownership)

- `absl::string_view` for read-only string parameters — avoids `const std::string&` overhead, no allocation
- `absl::Span<T>` for read-only contiguous memory — like `std::span` (C++20) but stable on C++17
- Use `absl::MakeSpan()` to materialize from initializer list or container
- **Caveat**: views do NOT extend lifetime; the underlying data must outlive the view

### Pre-Allocated / Pre-Computed Arguments (Bulk APIs)

abseil's "bulk" principle: when a function is called frequently, the per-call setup cost
dominates. Two patterns:

- **Reserve / pre-size containers** when final size is known: `vec.reserve(n)` before loop
- **Compute-once outside loops**: hoist invariant computations, not just loads
- **Resize-in-place** for read-then-process collections: `vec.resize(n); fill(begin, end);`
  instead of push_back in a loop (avoids capacity-doubling reallocations)

### The "Flat Profile" Anti-Pattern

When a profile is flat (no single hotspot > 5%), don't despair — abseil's playbook:

1. **Memory allocations** are usually the silent killer. Profile with `tcmalloc` / `jemalloc`
   to see allocator hotspots, not just CPU hotspots
2. **Cache misses** dominate. Use `perf stat -e cache-misses` to confirm
3. **Branch mispredictions** on the hot path. Look at `perf record -b` and `perf annotate`
4. **String operations** are a frequent hidden cost (`std::string` ctor, `operator+`, formatting)
5. **Virtual calls** on the hot path. Devirtualize via templates or `final` classes

### SIMD Before Lock-Free (Counter-Intuitive)

abseil ranks optimization techniques by **typical wall-clock impact**:

1. **Algorithmic improvements** (e.g. O(n²) → O(n log n)) — orders of magnitude
2. **Memory layout / cache behavior** — 2-10x typical
3. **Bulk APIs / pre-allocation** — 2-5x typical
4. **SIMD** — 4-16x for numeric loops
5. **Lock-free data structures** — 2-5x, but only after #1-#4
6. **Micro-optimization** (register hints, branch hints) — 1-5%, rarely worth the complexity

**Lock-free is LAST**, not first. Lock-free is hard to verify correct, hard to profile,
and the throughput win is often smaller than fixing the underlying contention source
(usually a too-coarse lock or a shared data structure that should be sharded).

## Sources

- [pdf-cpp-perf-memory](../../../knowledge/sources/pdf-cpp-perf-memory.md) — C++ 性能优化与内存管理 4 册
- [pdf-cpp-modern-books](../../../knowledge/sources/pdf-cpp-modern-books.md) — Modern C++ 书籍的性能章节
- [abseil-fast-hints](../../../knowledge/library.md#ref-1) — abseil 官方 C++ Performance Hints（2025）
