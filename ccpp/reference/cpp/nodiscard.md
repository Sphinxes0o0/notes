---
title: "nodiscard"
description: "nodiscard：技术要点与相关资料。"
type: entity
tags: [cpp17, attributes, nodiscard]
created: 2026-05-28
---

# nodiscard

`nodiscard` is a C++ attribute (C++17) that warns when a return value is discarded.

## Definition

The `[[nodiscard]]` attribute indicates that a function's return value should not be ignored. Compilers emit warnings when such values are discarded.

## Related

- [cpp-attributes](./modern-cpp/cpp-attributes.md)
- [cpp-auto-type-deduction](./modern-cpp/cpp-auto-type-deduction.md)
