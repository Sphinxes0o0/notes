---
title: "Sogou Workflow 异步任务模型"
description: "Sogou Workflow 是一个 C++ 异步编程框架，核心是基于任务（Task）的有向无环图（DAG）执行模型，支持串行（Series）和并行（Parallel）任务编排。"
type: entity
tags: [C++异步框架, 任务模型, Series/Parallel]
created: 2026-05-25
sources: [workflow-engine]
---

# Sogou Workflow 异步任务模型

## 定义
Sogou Workflow 是一个 C++ 异步编程框架，核心是基于任务（Task）的有向无环图（DAG）执行模型，支持串行（Series）和并行（Parallel）任务编排。

## 关键要点
- **任务类型**：网络任务（HTTP/Redis/MySQL/Kafka/DNS）、计算任务（Go Task/Sort/Matrix）、文件IO任务、Timer任务、Counter任务
- **SeriesWork**：串行任务链，所有任务按顺序执行
- **ParallelWork**：并行任务组，多个 Series 并发执行
- **WFGraphTask**：DAG 任务，支持复杂依赖关系
- **工厂模式**：所有任务通过 `WFTaskFactory` 或专用工厂类创建，永不返回 NULL
- **非阻塞**：所有 `start()` 操作非阻塞，callback 机制通知完成

## 核心概念
- [workflow-go-task](./workflow-go-task.md) — Go 风格计算任务
- [workflow-counter](./workflow-counter.md) — 计数器任务（信号量机制）
- [workflow-timer](./workflow-timer.md) — 定时器任务
- [workflow-selector](./workflow-selector.md) — 多选一选择器任务
- [workflow-conditional](./workflow-conditional.md) — 条件任务（观察者模式）
- [workflow-module-task](./workflow-module-task.md) — 模块任务封装
- [workflow-graph-task](./workflow-graph-task.md) — DAG 图任务
- [workflow-resource-pool](./workflow-resource-pool.md) — 资源池与消息队列

## 来源详情
- [workflow-engine](../../../../knowledge/sources/workflow-engine.md)
