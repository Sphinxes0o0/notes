---
title: "m13-domain-error — C++ Master: Domain Errors Mental Model"
description: "C++ Master-level skill for domain errors. Core question: Who catches this? Covers std::runtime_error, std::logic_error, std::expected, exception hierarchies, and system e"
type: source
source-type: github
author: Sphinx Shi
date: 2026-05-27
size: small
path: raw/Modern-Cpp-Skills/m13-domain-error/SKILL.md
summary: "C++ Master-level skill for domain errors. Core question: Who catches this? Covers std::runtime_error, std::logic_error, std::expected, exception hierarchies, and system errors with std::error_code."
tags: [cpp, master, domain-error, exception-hierarchy]
created: 2026-05-27
---

# m13-domain-error — C++ Domain Errors

## 核心內容

**Core Question**: 誰來捕獲這個？

- **Exception**: 繼承 `std::runtime_error`
- **System Error**: `std::error_code` (OS codes)

### 思維框架

1. **Is it a domain event?** `InsufficientFunds` is an exception type.
2. **Does it have context?** "File not found" needs "Which file?" → `struct FileError : std::runtime_error { path p; }`

### Quick Reference

| Pattern | Use Case |
|---------|----------|
| `std::runtime_error` | Base for most failures. |
| `std::logic_error` | Bug (violation of precondition). |
| `std::expected` | Visible failure path. |

## 相關 Entity

- [modern-m13-domain-error](../../ccpp/reference/cpp/modern/modern-m13-domain-error.md)
- [modern-m06-error-handling](../../ccpp/reference/cpp/modern/modern-m06-error-handling.md)
- [modern-m09-domain](../../ccpp/reference/cpp/modern/modern-m09-domain.md)
