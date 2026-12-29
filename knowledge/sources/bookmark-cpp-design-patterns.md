---
title: "C++ 设计模式"
description: "30个GoF设计模式的C++实现，按「封装变化」分类组织，含SOLID原则、Head-First版本对比，2.6k stars。"
type: source
source-type: bookmark
author: "liu-jianhao"
date: 2024
size: medium
path: raw/github/liu-jianhao/Cpp-Design-Patterns
summary: "30个GoF设计模式的C++实现，按「封装变化」分类组织，含SOLID原则、Head-First版本对比，2.6k stars。"
tags: [cpp, design-patterns, GoF, SOLID, OOP]
created: 2026-06-04
---

# C++ 设计模式

## Overview

C++ 设计模式的全面实现仓库，按「封装变化」视角分类组织，覆盖 GoF 23 种设计模式 + 7 个额外模式，共 30 个模式，2.6k stars。

## Core Content

### 30 Patterns Organized by "Encapsulating Changes"

**组件协作 (Component Collaboration):**
- [Template Method](../../design_patterns/reference/cpp/design-patterns/template-method-pattern.md) — 算法骨架
- [Observer](../../design_patterns/reference/cpp/design-patterns/observer-pattern.md) / Event — 事件监听
- [Strategy](../../design_patterns/reference/cpp/design-patterns/strategy-pattern.md) — 算法替换

**单一职责 (Single Responsibility):**
- [Decorator](../../design_patterns/reference/cpp/design-patterns/decorator-pattern.md) — 动态添加职责
- [Bridge](../../design_patterns/reference/cpp/design-patterns/bridge-pattern.md) — 抽象与实现分离

**对象创建 (Object Creation):**
- `Factory Method` — 子类决定创建
- `Abstract Factory` — 产品族创建
- [Prototype](../../design_patterns/reference/cpp/design-patterns/prototype-pattern.md) — 克隆复制
- [Builder](../../design_patterns/reference/cpp/design-patterns/builder-pattern.md) — 分步构建

**对象性能 (Object Performance):**
- [Singleton](../../design_patterns/reference/cpp/design-patterns/singleton-pattern.md) — 单实例（饿汉/懒汉）
- [Flyweight](../../design_patterns/reference/cpp/design-patterns/flyweight-pattern.md) — 享元（共享细粒度对象）

**接口隔离 (Interface Isolation):**
- [Facade](../../design_patterns/reference/cpp/design-patterns/facade-pattern.md) — 简化子系统
- [Proxy](../../design_patterns/reference/cpp/design-patterns/proxy-pattern.md) — 远程/虚代理
- [Mediator](../../design_patterns/reference/cpp/design-patterns/mediator-pattern.md) — 中介者解耦
- [Adapter](../../design_patterns/reference/cpp/design-patterns/adapter-pattern.md) — 接口转换

**状态变化 (State Changes):**
- [Memento](../../design_patterns/reference/cpp/design-patterns/memento-pattern.md) — 状态快照
- [State](../../design_patterns/reference/cpp/design-patterns/state-pattern.md) — 状态机

**数据结构 (Data Structures):**
- [Composite](../../design_patterns/reference/cpp/design-patterns/composite-pattern.md) — 树形结构
- [Iterator](../../design_patterns/reference/cpp/design-patterns/iterator-pattern.md) — 遍历抽象
- [Chain of Responsibility](../../design_patterns/reference/cpp/design-patterns/chain-of-responsibility-pattern.md) — 责任链

**行为变化 (Behavior Changes):**
- [Command](../../design_patterns/reference/cpp/design-patterns/command-pattern.md) — 请求封装
- [Visitor](../../design_patterns/reference/cpp/design-patterns/visitor-pattern.md) — 操作与结构分离

**领域问题 (Domain Problems):**
- [Interpreter](../../design_patterns/reference/cpp/design-patterns/interpreter-pattern.md) — 语法解析

### 8 SOLID + OOP Principles

1. **DIP** — Dependency Inversion Principle（依赖倒置）
2. **OCP** — Open-Closed Principle（开闭）
3. **SRP** — Single Responsibility Principle（单一职责）
4. **LSP** — Liskov Substitution Principle（里氏替换）
5. **ISP** — Interface Segregation Principle（接口隔离）
6. **CARP** — Composition/Aggregation Reuse Principle（组合优先）
7. **EP** — Encapsulate What Varies（封装变化）
8. **PAI** — Program to an Interface（面向接口）

## 相关页面

### Entity 页面
- [large-scale-cpp](../../ccpp/reference/cpp/large-scale-cpp.md) — 大规模 C++ 设计
- [raii](../../ccpp/reference/cpp/raii.md) — RAII（单例等模式的基础）

### Source 页面
- [cpp-modern-skills](./cpp-modern-skills.md) — Modern C++ Skills（含架构相关内容）
