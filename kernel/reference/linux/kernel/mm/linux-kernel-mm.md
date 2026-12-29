---
title: "Linux Kernel Memory Management (MM)"
description: "Linux kernel memory management (MM) subsystem handles physical and virtual memory allocation, page frame management, memory mapping, swap, and page reclaim — providing th"
type: entity
tags: [linux, kernel, memory-management, mm]
created: 2026-05-29
sources: [handson-lkmpg, handson-os-in-1000-lines]
---

# Linux Kernel Memory Management (MM)

## Definition

Linux kernel memory management (MM) subsystem handles physical and virtual memory allocation, page frame management, memory mapping, swap, and page reclaim — providing the foundation for kernel and user-space memory operations.

## Key Sub-Systems

- [linux-kernel-mm-page-fault](./linux-kernel-mm-page-fault.md) — Page fault handling and virtual memory mapping
- [linux-kernel-mm-mmap](./linux-kernel-mm-mmap.md) — Memory mapping and VMA management
- [linux-kernel-mm-swap](./linux-kernel-mm-swap.md) — Swap space management
- [linux-kernel-mm-page-reclaim](./linux-kernel-mm-page-reclaim.md) — LRU page reclaim (kswapd)
- [linux-kernel-mm-slab-allocator](./linux-kernel-mm-slab-allocator.md) — Slab/SLUB allocator for kernel objects

## Related Concepts

- [linux-kernel-sched-core](../sched/linux-kernel-sched-core.md) — Scheduling (uses MM for stack allocation)
- [kernel-bypass-dpdk](../../../../../knowledge/reference/kernel-bypass-dpdk.md) — DPDK (alternative to kernel MM for packet buffers)

## Sources
- LKMPG (Linux Kernel Module Programming Guide)
- Operating Systems in 1000 Lines
