---
title: "Modern C++ Skills (C++17 + Master)"
description: "26 C++ skills covering C++17 features and Master-level concepts: ownership, resource management, mutability, templates, type-driven design, error handling, concurrency, D"
type: source
source-type: github
created: 2026-05-25
author: "Sphinx Shi"
date: 2026-05-25
size: medium
path: raw/Modern-Cpp-Skills/
summary: "26 C++ skills covering C++17 features and Master-level concepts: ownership, resource management, mutability, templates, type-driven design, error handling, concurrency, DDD, performance, ecosystem, lifecycle, domain errors, mental models, anti-patterns, and AI-driven skill creation."
tags: [cpp, cpp17, modern-cpp, skill-collection]
---

# Modern C++ Skills (C++17 + Master)

## 概述

本來源包含 26 個 C++ 技能，分為兩層：

- **C++17 技能 (13個)**: 聚焦 C++17 具體技術和代碼模式
- **Master 技能 (15個)**: 聚焦思維模型、Error → Design 映射、Trace Up/Down 推理框架

## 來源結構

```text
raw/Modern-Cpp-Skills/
├── c17-01-ownership/         # C++17: Move Semantics, RAII, Rule of 0/5
├── c17-02-resource/          # C++17: Smart Pointers (unique/shared/weak)
├── c17-03-mutability/        # C++17: Const Correctness, mutable, constexpr if
├── c17-04-templates/         # C++17: Templates, SFINAE, if constexpr, override/final
├── c17-05-type-driven/       # C++17: Type-Driven Design, newtypes, std::variant
├── c17-06-error-handling/    # C++17: std::optional, std::error_code, noexcept
├── c17-07-concurrency/       # C++17: std::thread, mutex, atomic, shared_mutex
├── c17-09-domain/            # C++17: DDD (Value Objects, Entities, Aggregates)
├── c17-10-performance/       # C++17: Cache locality, string_view, PMR, reserve
├── c17-11-ecosystem/         # C++17: CMake, vcpkg, clang-tidy, sanitizers
├── c17-12-lifecycle/         # C++17: RAII, Rule of 5/0, constructor, destructor
├── c17-13-domain-error/       # C++17: Exception hierarchies, std::exception_ptr
├── cpp-skill-creator/         # AI-driven C++ skill creation from docs/headers
├── m01-ownership/            # Master: Ownership mental model
├── m02-resource/             # Master: Smart Pointers mental model
├── m03-mutability/           # Master: Const correctness mental model
├── m04-zero-cost/            # Master: Templates vs Virtual polymorphism
├── m05-type-driven/          # Master: Type-Driven Design mental model
├── m06-error-handling/       # Master: Error handling mental model
├── m07-concurrency/          # Master: Concurrency mental model
├── m09-domain/               # Master: Domain modeling mental model
├── m10-performance/          # Master: Performance mental model
├── m11-ecosystem/            # Master: C++ ecosystem mental model
├── m12-lifecycle/            # Master: Lifecycle mental model
├── m13-domain-error/         # Master: Domain errors mental model
├── m14-mental-model/         # Master: Pointer/reference/UB mental model
├── m15-anti-pattern/         # Master: C++ anti-patterns
└── CLAUDE.md                 # Skill system documentation
```

## 核心內容

### C++17 技能棧

| 技能 | 主題 | 核心工具 |
|------|------|----------|
| c17-01-ownership | 所有權與移動語義 | unique_ptr, shared_ptr, Rule of 0/5 |
| c17-02-resource | 智能指針 | make_unique, make_shared, weak_ptr, custom deleter |
| c17-03-mutability | Const 正確性 | const, mutable, constexpr if, reference qualifiers |
| c17-04-templates | 模板與多態 | SFINAE, enable_if, void_t, if constexpr, override/final |
| c17-05-type-driven | 類型驅動設計 | std::optional, std::variant, newtypes, type-state |
| c17-06-error-handling | 錯誤處理 | std::optional, std::error_code, noexcept, exception safety |
| c17-07-concurrency | 並發 | std::thread, scoped_lock, atomic, shared_mutex |
| c17-09-domain | 領域驅動設計 | Value Object, Entity, Aggregate, Repository |
| c17-10-performance | 性能優化 | cache locality, string_view, reserve, PMR |
| c17-11-ecosystem | 工具生態 | CMake, vcpkg, clang-tidy, ASan, TSan, UBSan |
| c17-12-lifecycle | 生命周期 | RAII, Rule of 5/0, constructor, destructor, static init |
| c17-13-domain-error | 領域錯誤 | Exception hierarchy, std::exception_ptr, nested_exception |
| cpp-skill-creator | AI 技能創建 | /create-llms-for-skills, /create-skills-via-llms |

### Master 技能棧

| 技能 | 核心問題 | 關鍵框架 |
|------|----------|----------|
| m01-ownership | 誰擁有資源？ | Error → Design Question, Trace Up/Down |
| m02-resource | 多少個所有者？ | unique_ptr (90%), shared_ptr, weak_ptr |
| m03-mutability | 誰能改變狀態？ | Logical vs Bitwise const, mutable + mutex |
| m04-zero-cost | 何時確定類型？ | Static (template) vs Dynamic (virtual) dispatch |
| m05-type-driven | 能讓 bug 變編譯錯誤嗎？ | Strong types, phantom types, type-state |
| m06-error-handling | 錯誤可恢復嗎？ | optional vs expected vs throw vs assert |
| m07-concurrency | 線程如何通信？ | Shared state vs Coordination vs Tasks |
| m09-domain | 身份還是值？ | Value Object vs Entity vs Aggregate |
| m10-performance | 數據在哪裡？ | Cache locality, allocations, measurement |
| m11-ecosystem | 如何構建維護？ | CMake + vcpkg + sanitizers |
| m12-lifecycle | 對象何時死亡？ | Stack vs Heap vs Static |
| m13-domain-error | 誰捕獲錯誤？ | Exception vs error_code hierarchy |
| m14-mental-model | 內存中發生了什麼？ | Value vs Reference vs Pointer |
| m15-anti-pattern | 這是 C 還是 C++？ | RAII vs malloc, unique_ptr vs new |

## 關鍵引用

### 思維框架

**Error → Design Question**:
每個錯誤症狀映射到設計問題：
- Double Free → 誰擁有資源？
- Use After Free → 引用是否超出生命周期？
- Memory Leak → 析構函數在哪裡？

**Trace Up/Down**:
- Trace Up: 從錯誤向上追溯到設計問題
- Trace Down: 從意圖向下翻譯為代碼

**Core Question Pattern**:
每個技能以一個核心問題開始，引導思考方向。

### C++17 新特性亮點

- **if constexpr**: 編譯時分支，無 SFINAE 技巧
- **std::optional / std::variant**: 類型安全的錯誤表示
- **std::string_view / std::span**: 零拷貝視圖
- **std::shared_mutex**: C++17 讀者-寫者鎖
- **std::scoped_lock**: 死鎖free 多 mutex 鎖
- **CTAD**: 類模板參數推導
- **std::hardware_destructive_interference_size**: 緩存線衝突優化
- **inline variable**: C++17 頭文件定義

## 相關頁面

### Entity 頁面（新建）
- [c17-01-ownership](../../ccpp/reference/cpp/modern/c17-01-ownership.md) - C++17 Ownership
- [c17-02-resource](../../ccpp/reference/cpp/modern/c17-02-resource.md) - C++17 Smart Pointers
- [c17-03-mutability](../../ccpp/reference/cpp/modern/c17-03-mutability.md) - C++17 Const Correctness
- [c17-04-templates](../../ccpp/reference/cpp/modern/c17-04-templates.md) - C++17 Templates
- [c17-05-type-driven](../../ccpp/reference/cpp/modern/c17-05-type-driven.md) - C++17 Type-Driven Design
- [c17-06-error-handling](../../ccpp/reference/cpp/modern/c17-06-error-handling.md) - C++17 Error Handling
- [c17-07-concurrency](../../ccpp/reference/cpp/modern/c17-07-concurrency.md) - C++17 Concurrency
- [c17-09-domain](../../ccpp/reference/cpp/modern/c17-09-domain.md) - C++17 DDD
- [c17-10-performance](../../ccpp/reference/cpp/modern/c17-10-performance.md) - C++17 Performance
- [c17-11-ecosystem](../../ccpp/reference/cpp/modern/c17-11-ecosystem.md) - C++17 Ecosystem
- [c17-12-lifecycle](../../ccpp/reference/cpp/modern/c17-12-lifecycle.md) - C++17 Lifecycle
- [c17-13-domain-error](../../ccpp/reference/cpp/modern/c17-13-domain-error.md) - C++17 Domain Errors
- [cpp-skill-creator](../../ccpp/reference/cpp/modern/cpp-skill-creator.md) - C++ Skill Creator
- [m01-ownership](../../ccpp/reference/cpp/modern/m01-ownership.md) - Master: Ownership
- [m02-resource](../../ccpp/reference/cpp/modern/m02-resource.md) - Master: Resource
- [m03-mutability](../../ccpp/reference/cpp/modern/m03-mutability.md) - Master: Mutability
- [m04-zero-cost](../../ccpp/reference/cpp/modern/m04-zero-cost.md) - Master: Zero-Cost
- [m05-type-driven](../../ccpp/reference/cpp/modern/m05-type-driven.md) - Master: Type-Driven
- [m06-error-handling](../../ccpp/reference/cpp/modern/m06-error-handling.md) - Master: Error Handling
- [m07-concurrency](../../ccpp/reference/cpp/modern/m07-concurrency.md) - Master: Concurrency
- [m09-domain](../../ccpp/reference/cpp/modern/m09-domain.md) - Master: Domain
- [m10-performance](../../ccpp/reference/cpp/modern/m10-performance.md) - Master: Performance
- [m11-ecosystem](../../ccpp/reference/cpp/modern/m11-ecosystem.md) - Master: Ecosystem
- [m12-lifecycle](../../ccpp/reference/cpp/modern/m12-lifecycle.md) - Master: Lifecycle
- [m13-domain-error](../../ccpp/reference/cpp/modern/m13-domain-error.md) - Master: Domain Errors
- [m14-mental-model](../../ccpp/reference/cpp/modern/m14-mental-model.md) - Master: Mental Models
- [m15-anti-pattern](../../ccpp/reference/cpp/modern/m15-anti-pattern.md) - Master: Anti-Patterns

### 現有相關頁面
- [move-semantics](../../ccpp/reference/cpp/move-semantics.md) - 移動語義核心（C++11）
- [raii](../../ccpp/reference/cpp/raii.md) - RAII 資源管理慣用法
- [smart-pointers](../../ccpp/reference/cpp/smart-pointers.md) - 智能指針
- [concurrency](../../ccpp/reference/cpp/concurrency.md) - C++ 並發編程
- [constexpr](../../ccpp/reference/cpp/constexpr.md) - constexpr 編譯時計算
- [if-constexpr](../../ccpp/reference/cpp/if-constexpr.md) - if constexpr 編譯時分支
- [variadic-templates](../../ccpp/reference/cpp/variadic-templates.md) - 模板變參
- [cpp20-features](../../ccpp/reference/cpp/cpp20-features.md) - C++20 新特性
- [cpp-modern-index](../guides/cpp-modern.md) - 模塊導航頁
