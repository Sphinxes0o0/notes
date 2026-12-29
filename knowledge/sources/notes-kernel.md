---
title: "Sphinx 技术笔记 - Linux 内核"
description: "Linux 内核各子系统深度分析笔记，包含 mm、sched、block、VFS、网络、虚拟化等"
type: source
source-type: github
author: Sphinxes0o0
date: 2026-05-20
size: medium
path: raw/notes/
summary: Linux 内核各子系统深度分析笔记，包含 mm、sched、block、VFS、网络、虚拟化等
tags: [linux-kernel]
sources: [notes-kernel]
created: 2026-05-20
---

# Sphinx 技术笔记 - Linux 内核

来源: [github.com/Sphinxes0o0/notes](https://github.com/Sphinxes0o0/notes) — Linux 内核深度分析笔记

## 子系统概览

| 子系统 | 描述 | Entity 页面 |
|--------|-------|-------------|
| MM: SLUB Allocator | slab 内存分配器 | [linux-kernel-mm-slab-allocator](../../kernel/reference/linux/kernel/mm/linux-kernel-mm-slab-allocator.md) |
| MM: Page Fault | 缺页中断处理 | [linux-kernel-mm-page-fault](../../kernel/reference/linux/kernel/mm/linux-kernel-mm-page-fault.md) |
| MM: Swap | Swap 交换子系统 | [linux-kernel-mm-swap](../../kernel/reference/linux/kernel/mm/linux-kernel-mm-swap.md) |
| MM: Page Reclaim | 页面回收机制 | [linux-kernel-mm-page-reclaim](../../kernel/reference/linux/kernel/mm/linux-kernel-mm-page-reclaim.md) |
| MM: Memory Mapping | mmap 内存映射 | [linux-kernel-mm-mmap](../../kernel/reference/linux/kernel/mm/linux-kernel-mm-mmap.md) |
| Sched: Core | 调度器核心 | [linux-kernel-sched-core](../../kernel/reference/linux/kernel/sched/linux-kernel-sched-core.md) |
| Sched: CFS | CFS 完全公平调度器 | [linux-kernel-sched-cfs](../../kernel/reference/linux/kernel/sched/linux-kernel-sched-cfs.md) |
| Sched: Context Switch | 上下文切换 | [linux-kernel-sched-context-switch](../../kernel/reference/linux/kernel/sched/linux-kernel-sched-context-switch.md) |
| Sched: Load Balance | 负载均衡 | [linux-kernel-sched-load-balance](../../kernel/reference/linux/kernel/sched/linux-kernel-sched-load-balance.md) |
| Block: Core | 块设备层核心 | [linux-kernel-block-core](../../kernel/reference/linux/kernel/block/linux-kernel-block-core.md) |
| Block: MultiQueue | blk-mq 多队列 | [linux-kernel-block-mq](../../kernel/reference/linux/kernel/block/linux-kernel-block-mq.md) |
| Block: I/O Scheduler | I/O 调度器 | [linux-kernel-block-scheduler](../../kernel/reference/linux/kernel/block/linux-kernel-block-scheduler.md) |

## 源文件索引

### 内存管理 (mm/)

- `raw/notes/kernel/mm/linux_kernel/index.md` — MM 子系统总览
- `raw/notes/mm/linux_kernel/mm_allocator.md` — SLUB 分配器
- `raw/notes/mm/linux_kernel/mm_page_fault.md` — 缺页中断
- `raw/notes/mm/linux_kernel/mm_swap.md` — Swap 子系统
- `raw/notes/mm/linux_kernel/mm_page_reclaim.md` — 页面回收
- `raw/notes/mm/linux_kernel/mm_mmap.md` — mmap 内存映射
- `raw/notes/mm/linux_kernel/mm_core_structs.md` — 核心数据结构
- `raw/notes/mm/linux_kernel/mm_deep_dive_r1.md` — 深度分析 R1
- `raw/notes/mm/linux_kernel/mm_deep_dive_r2.md` — 深度分析 R2

### 调度器 (sched/)

- `raw/notes/kernel/sched/linux_kernel/index.md` — Sched 子系统总览
- `raw/notes/sched/linux_kernel/sched_core.md` — 调度器核心
- `raw/notes/sched/linux_kernel/sched_cfs.md` — CFS 调度器
- `raw/notes/sched/linux_kernel/sched_context_switch.md` — 上下文切换
- `raw/notes/sched/linux_kernel/sched_load_balance.md` — 负载均衡
- `raw/notes/sched/linux_kernel/sched_class.md` — 调度类框架
- `raw/notes/sched/linux_kernel/sched_rt.md` — RT 调度器
- `raw/notes/sched/linux_kernel/sched_deep_dive_r1.md` — 深度分析 R1

### 块设备层 (block/)

- `raw/notes/kernel/block/linux_kernel/index.md` — Block 子系统总览
- `raw/notes/block/linux_kernel/block_core.md` — 块设备核心结构
- `raw/notes/block/linux_kernel/block_mq.md` — MultiQueue
- `raw/notes/block/linux_kernel/block_scheduler.md` — I/O 调度器
- `raw/notes/block/linux_kernel/block_request.md` — Request 处理
- `raw/notes/block/linux_kernel/block_genhd.md` — GenHD 和分区
- `raw/notes/block/linux_kernel/block_deep_dive_r1.md` — 深度分析 R1
- `raw/notes/block/linux_kernel/block_deep_dive_r2.md` — 深度分析 R2

## 相关概念

- [linux-kernel-mm-slab-allocator](../../kernel/reference/linux/kernel/mm/linux-kernel-mm-slab-allocator.md)
- [linux-kernel-mm-page-fault](../../kernel/reference/linux/kernel/mm/linux-kernel-mm-page-fault.md)
- [linux-kernel-mm-swap](../../kernel/reference/linux/kernel/mm/linux-kernel-mm-swap.md)
- [linux-kernel-mm-page-reclaim](../../kernel/reference/linux/kernel/mm/linux-kernel-mm-page-reclaim.md)
- [linux-kernel-mm-mmap](../../kernel/reference/linux/kernel/mm/linux-kernel-mm-mmap.md)
- [linux-kernel-sched-core](../../kernel/reference/linux/kernel/sched/linux-kernel-sched-core.md)
- [linux-kernel-sched-cfs](../../kernel/reference/linux/kernel/sched/linux-kernel-sched-cfs.md)
- [linux-kernel-sched-context-switch](../../kernel/reference/linux/kernel/sched/linux-kernel-sched-context-switch.md)
- [linux-kernel-sched-load-balance](../../kernel/reference/linux/kernel/sched/linux-kernel-sched-load-balance.md)
- [linux-kernel-block-core](../../kernel/reference/linux/kernel/block/linux-kernel-block-core.md)
- [linux-kernel-block-mq](../../kernel/reference/linux/kernel/block/linux-kernel-block-mq.md)
- [linux-kernel-block-scheduler](../../kernel/reference/linux/kernel/block/linux-kernel-block-scheduler.md)
