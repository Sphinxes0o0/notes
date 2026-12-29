---
title: "Modern C++ Skills Index (C++17 + Master)"
description: "C++17 Ownership ──────────────────────────────→ move-semantics, raii"
type: index
tags: [cpp, cpp17, modern-cpp, skill-collection]
created: 2026-05-25
---

# Modern C++ Skills Index (C++17 + Master)

> C++17 功能技能 + Master 思維模型，共 42 個 entity（13 C++17 + 14 modern-m* + 15 c17-*）
>
> 來源: [cpp-modern-skills](../sources/cpp-modern-skills.md)

## C++17 技能 (13 entities)

### 所有權與資源管理

| Entity | Description | Tags |
|--------|-------------|------|
| [c17-01-ownership](../../ccpp/reference/cpp/modern/c17-01-ownership.md) | C++17 Ownership: Move Semantics, RAII, Rule of 0/5, RVO, copy elision | cpp17, ownership |
| [c17-02-resource](../../ccpp/reference/cpp/modern/c17-02-resource.md) | C++17 Smart Pointers: unique_ptr, shared_ptr, weak_ptr, make_unique, custom deleter | cpp17, resource |

### 類型系統

| Entity | Description | Tags |
|--------|-------------|------|
| [c17-03-mutability](../../ccpp/reference/cpp/modern/c17-03-mutability.md) | C++17 Const Correctness: const, mutable, logical/bitwise const, constexpr if, reference qualifiers | cpp17, mutability |
| [c17-04-templates](../../ccpp/reference/cpp/modern/c17-04-templates.md) | C++17 Templates: SFINAE, enable_if, void_t, if constexpr, override/final, CTAD | cpp17, templates |
| [c17-05-type-driven](../../ccpp/reference/cpp/modern/c17-05-type-driven.md) | C++17 Type-Driven Design: std::optional, std::variant, newtypes, type-state pattern, string_view | cpp17, type-driven |

### 錯誤處理與並發

| Entity | Description | Tags |
|--------|-------------|------|
| [c17-06-error-handling](../../ccpp/reference/cpp/modern/c17-06-error-handling.md) | C++17 Error Handling: std::optional, std::error_code, noexcept, exception safety, exception_ptr | cpp17, error-handling |
| [c17-07-concurrency](../../ccpp/reference/cpp/modern/c17-07-concurrency.md) | C++17 Concurrency: std::thread, scoped_lock, atomic, shared_mutex, condition_variable, memory_order | cpp17, concurrency |
| [c17-13-domain-error](../../ccpp/reference/cpp/modern/c17-13-domain-error.md) | C++17 Domain Errors: Exception hierarchies, std::exception_ptr, nested_exception, error_code | cpp17, domain-errors |

### 領域建模與性能

| Entity | Description | Tags |
|--------|-------------|------|
| [c17-09-domain](../../ccpp/reference/cpp/modern/c17-09-domain.md) | C++17 DDD: Value Objects, Entities, Aggregates, Repository pattern, Domain Events | cpp17, ddd |
| [c17-10-performance](../../ccpp/reference/cpp/modern/c17-10-performance.md) | C++17 Performance: cache locality, string_view, reserve, PMR, SoA vs AoS, SSO | cpp17, performance |
| [c17-11-ecosystem](../../ccpp/reference/cpp/modern/c17-11-ecosystem.md) | C++17 Ecosystem: CMake, vcpkg, clang-tidy, ASan, TSan, UBSan, GTest | cpp17, ecosystem |
| [c17-12-lifecycle](../../ccpp/reference/cpp/modern/c17-12-lifecycle.md) | C++17 Lifecycle: RAII, Rule of 5/0, constructor, destructor, static init, magic statics | cpp17, lifecycle |

### 工具

| Entity | Description | Tags |
|--------|-------------|------|
| [cpp-skill-creator](../../ccpp/reference/cpp/modern/cpp-skill-creator.md) | C++ Skill Creator: AI-driven skill generation from cppreference/docs/local headers | cpp, skill-creation |

## Master 思維模型 (15 entities)

| Entity | Core Question | Key Framework | Tags |
|--------|---------------|---------------|------|
| [modern-m01-ownership](../../ccpp/reference/cpp/modern/modern-m01-ownership.md) | 誰擁有這個資源？ | Error → Design, Trace Up/Down | master, mental-model |
| [modern-m02-resource](../../ccpp/reference/cpp/modern/modern-m02-resource.md) | 多少個所有者？ | unique_ptr (90%), shared_ptr, weak_ptr | master, mental-model |
| [modern-m03-mutability](../../ccpp/reference/cpp/modern/modern-m03-mutability.md) | 誰能改變狀態？ | Logical vs Bitwise const, mutable + mutex | master, mental-model |
| [modern-m04-zero-cost](../../ccpp/reference/cpp/modern/modern-m04-zero-cost.md) | 何時確定類型？ | Static (template) vs Dynamic (virtual) | master, mental-model |
| [modern-m05-type-driven](../../ccpp/reference/cpp/modern/modern-m05-type-driven.md) | 能讓 bug 變編譯錯誤嗎？ | Strong types, phantom types, type-state | master, mental-model |
| [modern-m06-error-handling](../../ccpp/reference/cpp/modern/modern-m06-error-handling.md) | 錯誤可恢復嗎？ | optional vs expected vs throw vs assert | master, mental-model |
| [modern-m07-concurrency](../../ccpp/reference/cpp/modern/modern-m07-concurrency.md) | 線程如何通信？ | Shared state vs Coordination vs Tasks | master, mental-model |
| *(m08 skipped — not present in source)* | | | |
| [modern-m09-domain](../../ccpp/reference/cpp/modern/modern-m09-domain.md) | 身份還是值？ | Value Object vs Entity vs Aggregate | master, mental-model |
| [modern-m10-performance](../../ccpp/reference/cpp/modern/modern-m10-performance.md) | 數據在哪裡？ | Cache locality, allocations, measurement | master, mental-model |
| [modern-m11-ecosystem](../../ccpp/reference/cpp/modern/modern-m11-ecosystem.md) | 如何構建維護？ | CMake + vcpkg + sanitizers | master, mental-model |
| [modern-m12-lifecycle](../../ccpp/reference/cpp/modern/modern-m12-lifecycle.md) | 對象何時死亡？ | Stack vs Heap vs Static | master, mental-model |
| [modern-m13-domain-error](../../ccpp/reference/cpp/modern/modern-m13-domain-error.md) | 誰捕獲錯誤？ | Exception vs error_code hierarchy | master, mental-model |
| [modern-m14-mental-model](../../ccpp/reference/cpp/modern/modern-m14-mental-model.md) | 內存中發生了什麼？ | Value vs Reference vs Pointer | master, mental-model |
| [modern-m15-anti-pattern](../../ccpp/reference/cpp/modern/modern-m15-anti-pattern.md) | 這是 C 還是 C++？ | RAII vs malloc, unique_ptr vs new | master, mental-model |

## 交叉引用地圖

```text
C++17 Ownership ──────────────────────────────→ move-semantics, raii
C++17 Resource ────────────────────────────────→ smart-pointers
C++17 Mutability ──────────────────────────────→ constexpr
C++17 Templates ───────────────────────────────→ variadic-templates, if-constexpr, cpp20-features
C++17 Type-Driven ────────────────────────────→ templates, c17-09-domain
C++17 Error-Handling ─────────────────────────→ c17-05-type-driven, c17-13-domain-error
C++17 Concurrency ────────────────────────────→ concurrency, cpp-memory-model
C++17 Domain ─────────────────────────────────→ c17-05-type-driven, templates
C++17 Performance ─────────────────────────────→ stl-containers, stl-string, cpp-perf-optimization
C++17 Ecosystem ───────────────────────────────→ cpp-safety
C++17 Lifecycle ────────────────────────────────→ raii, c17-01-ownership
C++17 Domain-Error ────────────────────────────→ c17-06-error-handling, c17-09-domain

Master Ownership ──────────────────────────────→ m02-resource, m12-lifecycle, m15-anti-pattern
Master Resource ────────────────────────────────→ m01-ownership, m15-anti-pattern
Master Mutability ──────────────────────────────→ m07-concurrency
Master Zero-Cost ───────────────────────────────→ c17-04-templates, c17-05-type-driven
Master Type-Driven ────────────────────────────→ m09-domain
Master Error-Handling ──────────────────────────→ m13-domain-error
Master Concurrency ────────────────────────────→ m03-mutability
Master Domain ─────────────────────────────────→ m05-type-driven
Master Performance ──────────────────────────────→ c17-11-ecosystem
Master Ecosystem ──────────────────────────────→ cpp-safety
Master Lifecycle ───────────────────────────────→ m01-ownership
Master Domain-Error ────────────────────────────→ m06-error-handling
Master Mental-Model ───────────────────────────→ m01-ownership, m15-anti-pattern
Master Anti-Pattern ────────────────────────────→ m01-ownership, m02-resource
```

## 與現有 C++ Entity 的關係

| 現有 Entity | 新技能覆蓋 |
|-------------|------------|
| [move-semantics](../../ccpp/reference/cpp/move-semantics.md) | modern-m01-ownership, c17-01-ownership |
| [raii](../../ccpp/reference/cpp/raii.md) | modern-m01-ownership, modern-m12-lifecycle, c17-01-ownership, c17-12-lifecycle |
| [smart-pointers](../../ccpp/reference/cpp/smart-pointers.md) | modern-m02-resource, c17-02-resource |
| [constexpr](../../ccpp/reference/cpp/constexpr.md) | modern-m03-mutability, c17-03-mutability |
| [concurrency](../../ccpp/reference/cpp/concurrency.md) | modern-m07-concurrency, c17-07-concurrency |
| [variadic-templates](../../ccpp/reference/cpp/variadic-templates.md) | modern-m04-zero-cost, c17-04-templates |
| [if-constexpr](../../ccpp/reference/cpp/if-constexpr.md) | modern-m04-zero-cost, c17-04-templates |
| [cpp20-features](../../ccpp/reference/cpp/cpp20-features.md) | modern-m04-zero-cost, c17-04-templates (concepts C++20) |
| [cpp-stl-containers](../../ccpp/reference/cpp/cpp-stl-containers.md) | modern-m10-performance, c17-10-performance |
| [cpp-stl-string](../../ccpp/reference/cpp/cpp-stl-string.md) | modern-m10-performance, c17-10-performance |
| [cpp-object-lifetime](../../ccpp/reference/cpp/cpp-object-lifetime.md) | modern-m12-lifecycle, c17-12-lifecycle |
| [cpp-safety](../../ccpp/reference/cpp/cpp-safety.md) | modern-m11-ecosystem, c17-11-ecosystem |
| [cpp-perf-optimization](../../ccpp/reference/cpp/cpp-perf-optimization.md) | modern-m10-performance, c17-10-performance |
| [cpp-templates](../../ccpp/reference/cpp/cpp-templates.md) | modern-m04-zero-cost, c17-04-templates |
| [cpp-memory-model](../../ccpp/reference/cpp/cpp-memory-model.md) | modern-m07-concurrency, c17-07-concurrency |

## 來源導航

| Source | 模塊 |
|--------|------|
| [github-modern-cpp-skills-m01](../sources/github-modern-cpp-skills-m01.md) | m01-ownership |
| [github-modern-cpp-skills-m02](../sources/github-modern-cpp-skills-m02.md) | m02-resource |
| [github-modern-cpp-skills-m03](../sources/github-modern-cpp-skills-m03.md) | m03-mutability |
| [github-modern-cpp-skills-m04](../sources/github-modern-cpp-skills-m04.md) | m04-zero-cost |
| [github-modern-cpp-skills-m05](../sources/github-modern-cpp-skills-m05.md) | m05-type-driven |
| [github-modern-cpp-skills-m06](../sources/github-modern-cpp-skills-m06.md) | m06-error-handling |
| [github-modern-cpp-skills-m07](../sources/github-modern-cpp-skills-m07.md) | m07-concurrency |
| *(m08 skipped)* | |
| [github-modern-cpp-skills-m09](../sources/github-modern-cpp-skills-m09.md) | m09-domain |
| [github-modern-cpp-skills-m10](../sources/github-modern-cpp-skills-m10.md) | m10-performance |
| [github-modern-cpp-skills-m11](../sources/github-modern-cpp-skills-m11.md) | m11-ecosystem |
| [github-modern-cpp-skills-m12](../sources/github-modern-cpp-skills-m12.md) | m12-lifecycle |
| [github-modern-cpp-skills-m13](../sources/github-modern-cpp-skills-m13.md) | m13-domain-error |
| *(m14–m15: 原源仓库 Sphinxes0o0/Modern-Cpp-Skills 已弃用, 删除)* |  |

## Feature Reference Entities (15 entities from AnthonyCalandra/modern-cpp-features)

> Source: [github-modern-cpp-features](../sources/github-modern-cpp-features.md) — C++11/14/17/20/23 feature reference

| Entity | Coverage | Tags |
|--------|----------|------|
| [cpp-auto-type-deduction](../../ccpp/reference/cpp/modern-cpp/cpp-auto-type-deduction.md) | auto, decltype, decltype(auto), forwarding refs | cpp11, cpp14 |
| [cpp-move-semantics](../../ccpp/reference/cpp/modern-cpp/cpp-move-semantics.md) | rvalue refs, std::move, std::forward, Rule of 5 | cpp11 |
| [cpp-lambda-expressions](../../ccpp/reference/cpp/modern-cpp/cpp-lambda-expressions.md) | lambdas, generic lambdas, captures, mutable | cpp11, cpp14, cpp20 |
| [cpp-smart-pointers](../../ccpp/reference/cpp/modern-cpp/cpp-smart-pointers.md) | unique_ptr, shared_ptr, weak_ptr, make_unique | cpp11, cpp14, cpp20 |
| [cpp-variadic-templates](../../ccpp/reference/cpp/modern-cpp/cpp-variadic-templates.md) | parameter packs, fold expressions, integer_sequence | cpp11, cpp17 |
| [cpp-constexpr](../../ccpp/reference/cpp/modern-cpp/cpp-constexpr.md) | constexpr, consteval, constexpr if, constexpr virtual | cpp11, cpp14, cpp17, cpp20, cpp23 |
| [cpp-concepts](../../ccpp/reference/cpp/modern-cpp/cpp-concepts.md) | requires, constraints, standard concepts library | cpp20 |
| [cpp-structured-bindings](../../ccpp/reference/cpp/modern-cpp/cpp-structured-bindings.md) | structured bindings, CTAD, std::tie, designated init | cpp17, cpp20 |
| [cpp-coroutines](../../ccpp/reference/cpp/modern-cpp/cpp-coroutines.md) | co_await, co_yield, co_return, stackless | cpp20 |
| [cpp-attributes](../../ccpp/reference/cpp/modern-cpp/cpp-attributes.md) | [nodiscard](../../ccpp/reference/cpp/nodiscard.md), noexcept | cpp11, cpp14, cpp17, cpp20, cpp23 |
| [cpp-stl-optional-variant-any](../../ccpp/reference/cpp/modern-cpp/cpp-stl-optional-variant-any.md) | std::variant, std::optional, std::any, std::expected | cpp17, cpp20, cpp23 |
| [cpp-stl-functional](../../ccpp/reference/cpp/modern-cpp/cpp-stl-functional.md) | std::invoke, std::apply, std::bind_front, std::not_fn | cpp11, cpp17, cpp20 |
| [cpp-stl-string-view](../../ccpp/reference/cpp/modern-cpp/cpp-stl-string-view.md) | std::string_view, starts_with, ends_with, contains | cpp17, cpp20, cpp23 |
| [cpp-stl-format-span](../../ccpp/reference/cpp/modern-cpp/cpp-stl-format-span.md) | std::format, std::span, spanstream, out_ptr | cpp20, cpp23 |
| [cpp-concurrency](../../ccpp/reference/cpp/modern-cpp/cpp-concurrency.md) | std::thread, std::jthread, atomic, memory_order, locks | cpp11, cpp14, cpp17, cpp20 |

## Source

- [cpp-modern-skills](../sources/cpp-modern-skills.md) - Modern C++ Skills source (28 skill files)
- [github-modern-cpp-features](../sources/github-modern-cpp-features.md) - AnthonyCalandra/modern-cpp-features (C++11-23, 100+ features)
