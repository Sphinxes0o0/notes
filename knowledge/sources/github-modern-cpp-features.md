---
title: "Modern C++ Features Reference (C++11/14/17/20/23)"
description: "Comprehensive feature reference covering C++11 through C++23 — 100+ language and library features with examples. Anthony Calandra's curated reference."
type: source
source-type: github
author: Anthony Calandra
date: 2024
path: raw/github/modern-cpp-features/README.md
source-md5: 0dc7df9e3388b7e08f998e837f44446d
size: large
summary: "Comprehensive feature reference covering C++11 through C++23 — 100+ language and library features with examples. Anthony Calandra's curated reference."
created: 2024
tags: [cpp, modern-cpp]
---

# Modern C++ Features Reference (C++11/14/17/20/23)

## Overview

Comprehensive, example-driven reference of Modern C++ features spanning five standards:
- **C++23**: consteval if, deducing this, coroutines (library), std::expected, std::span, monadic optional
- **C++20**: concepts, three-way comparison (spaceship), coroutines, ranges, std::format, std::jthread, constinit
- **C++17**: std::variant, std::optional, std::any, if constexpr, structured bindings, parallel algorithms
- **C++14**: generic lambdas, variable templates, std::make_unique, relaxed constexpr
- **C++11**: move semantics, rvalue refs, lambdas, auto, constexpr, smart pointers, variadic templates, threads

## Core Content

### Language Features by Standard

| Standard | Key Language Features |
|----------|----------------------|
| C++23 | consteval if, deducing this, multidimensional subscript, range-for safety fixes |
| C++20 | coroutines, concepts, spaceship operator, designated initializers, constinit, explicit(bool) |
| C++17 | constexpr if, CTAD, structured bindings, inline variables, nested namespaces, folding expressions |
| C++14 | generic lambdas, lambda capture initializers, variable templates, decltype(auto), relaxed constexpr |
| C++11 | move semantics, rvalue refs, forwarding refs, lambdas, auto, decltype, constexpr, smart pointers |

### Library Features by Standard

| Standard | Key Library Features |
|----------|---------------------|
| C++23 | std::expected, std::unreachable, std::to_underlying, spanstream, stacktrace, monadic optional |
| C++20 | std::format, std::span, std::jthread, std::bit_cast, synchronized output stream, concepts library |
| C++17 | std::variant, std::optional, std::any, std::string_view, std::invoke, std::apply, std::filesystem |
| C++14 | std::make_unique, std::integer_sequence, user-defined literals for chrono |
| C++11 | std::move, std::forward, std::thread, std::async, std::tuple, std::chrono, type traits |

## Key Feature Groups

### Core Language
- **Move Semantics**: rvalue references, std::move, std::forward, move constructor/assignment, Rule of 5
- **Templates**: variadic templates, auto, decltype, forwarding references, CTAD, if constexpr, concepts
- **Lambdas**: capture lists, generic lambdas (C++14), capture initializers, template syntax (C++20), parameter pack capture
- **Type System**: auto, decltype, constexpr, consteval, strong enums, attributes, nullptr

### Library Abstractions
- **Smart Pointers**: unique_ptr, shared_ptr, weak_ptr, make_unique, make_shared, custom deleters
- **Concurrency**: std::thread, std::jthread, atomic, memory_order, locks, futures/promises
- **Range & Functional**: std::invoke, std::apply, std::bind_front, std::function alternatives
- **Type Utilities**: std::variant, std::optional, std::any, std::string_view, std::byte

### C++20+ Additions
- **Concepts**: named constraints, requires clauses, standard concepts library
- **Coroutines**: co_await, co_yield, co_return, stackless coroutines
- **Spaceship**: operator&lt;=> synthesis, std::strong_ordering, std::weak_ordering, std::partial_ordering

## Source Files

- `raw/github/modern-cpp-features/README.md` — consolidated reference (this source)
- `raw/github/modern-cpp-features/CPP11.md` — C++11 features only
- `raw/github/modern-cpp-features/CPP14.md` — C++14 features only
- `raw/github/modern-cpp-features/CPP17.md` — C++17 features only
- `raw/github/modern-cpp-features/CPP20.md` — C++20 features only
- `raw/github/modern-cpp-features/CPP23.md` — C++23 features only

## Related Pages

- [cpp-auto-type-deduction](../../ccpp/reference/cpp/modern-cpp/cpp-auto-type-deduction.md) — auto, decltype, decltype(auto), forwarding refs
- [cpp-move-semantics](../../ccpp/reference/cpp/modern-cpp/cpp-move-semantics.md) — move semantics, rvalue refs, std::move, std::forward
- [cpp-lambda-expressions](../../ccpp/reference/cpp/modern-cpp/cpp-lambda-expressions.md) — lambdas, generic lambdas, captures
- [cpp-smart-pointers](../../ccpp/reference/cpp/modern-cpp/cpp-smart-pointers.md) — unique_ptr, shared_ptr, weak_ptr
- [cpp-variadic-templates](../../ccpp/reference/cpp/modern-cpp/cpp-variadic-templates.md) — variadic templates, parameter packs, fold expressions
- [cpp-constexpr](../../ccpp/reference/cpp/modern-cpp/cpp-constexpr.md) — constexpr, consteval, constexpr if, constexpr virtual
- [cpp-concepts](../../ccpp/reference/cpp/modern-cpp/cpp-concepts.md) — concepts, requires, constraints
- [cpp-structured-bindings](../../ccpp/reference/cpp/modern-cpp/cpp-structured-bindings.md) — structured bindings, decomposition
- [cpp-coroutines](../../ccpp/reference/cpp/modern-cpp/cpp-coroutines.md) — coroutines, co_await, co_yield, co_return
- [cpp-attributes](../../ccpp/reference/cpp/modern-cpp/cpp-attributes.md) — attributes, [nodiscard](../../ccpp/reference/cpp/nodiscard.md), `likely`, `deprecated`
- [cpp-stl-optional-variant-any](../../ccpp/reference/cpp/modern-cpp/cpp-stl-optional-variant-any.md) — std::variant, std::optional, std::any
- [cpp-stl-functional](../../ccpp/reference/cpp/modern-cpp/cpp-stl-functional.md) — std::invoke, std::apply, std::bind_front, std::not_fn
- [cpp-stl-string-view](../../ccpp/reference/cpp/modern-cpp/cpp-stl-string-view.md) — std::string_view, starts_with, ends_with
- [cpp-stl-format-span](../../ccpp/reference/cpp/modern-cpp/cpp-stl-format-span.md) — std::format, std::span, std::spanstream
- [cpp-concurrency](../../ccpp/reference/cpp/modern-cpp/cpp-concurrency.md) — std::thread, std::jthread, atomic, memory_model
- [cpp-modern-skills](./cpp-modern-skills.md) — C++17 Skills + Master mental models (complementary)
- [pdf-cpp-modern-tutorial](./pdf-cpp-modern-tutorial.md) — Modern C++ Tutorial (C++11/14/17/20)
- [pdf-book-modern-cpp](./pdf-book-modern-cpp.md) — The Book of Modern C++ (C++20/23)
