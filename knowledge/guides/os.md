---
title: "Operating System Fundamentals"
description: "Operating System Fundamentals：技术要点与相关资料。"
type: index
tags: [operating-system, linux]
created: 2026-05-22
---

# Operating System Fundamentals

> Process/thread model, virtual memory, I/O paradigms, Linux-specific subsystems

## Entities

| Entity | Description | Tags |
|--------|-------------|------|
| [os-linking-loading](../../os_fundamentals/reference/os/os-linking-loading.md) | Linking and loading: ELF format, static/dynamic linking, PIC, GOT/PLT | os, linking, elf |
| [os-process-thread](../../os_fundamentals/reference/os/os-process-thread.md) | Process and thread: resource allocation, state machine, context switching | os, process, thread |
| [os-virtual-memory](../../os_fundamentals/reference/os/os-virtual-memory.md) | Virtual memory: page tables, MMU, page faults, swap | os, virtual-memory |
| [os-io-model](../../os_fundamentals/reference/os/os-io-model.md) | I/O models: select/poll/epoll, blocking/non-blocking, sync/async | os, io-model |
| [linux-vfs](../../os_fundamentals/reference/os/linux-vfs.md) | Linux VFS: dentry/inode cache, RCU path lookup, page cache | linux, vfs |
| [linux-scheduler](../../os_fundamentals/reference/os/linux-scheduler.md) | Linux scheduler: CFS, RT, Deadline, load balancing | linux, scheduler |
| [linux-memory-allocator](../../os_fundamentals/reference/os/linux-memory-allocator.md) | Linux memory allocator: SLUB/Buddy, sheaf mechanism, cmpxchg16b | linux, memory |
| [linux-cgroups](../../os_fundamentals/reference/os/linux-cgroups.md) | Linux cgroups: CSS mechanism, v2 single hierarchy, CPU/memory controllers | linux, cgroups |
| [os-concept](../../os_fundamentals/reference/os/os-concept.md) | Operating System Concepts (Silberschatz): CPU scheduling, process sync, deadlock, memory, filesystems | os, textbook |
| [modern-operating-system](../../os_fundamentals/reference/os/modern-operating-system.md) | 现代操作系统 原理与实现: OS principles, virtualization, memory management, I/O | os, chinese |

## Cross-References

- [Linux Kernel — Master Index · scheduler](../../kernel/reference/linux/kernel/index.md#scheduler) — Deep-dive into scheduler internals
- [Linux Kernel — Master Index · memory-management](../../kernel/reference/linux/kernel/index.md#memory-management) — Deep-dive into memory management internals
- [Linux Kernel — Master Index · io-uring--vfs](../../kernel/reference/linux/kernel/index.md#i-o-io-uring-vfs) — Deep-dive into VFS and io_uring
- [Linux Kernel — Master Index](../../kernel/reference/linux/kernel/index.md) — Locking and IPC are core OS subsystems
- [topic-os-fundamentals](../synthesis/topic-os-fundamentals.md) — OS fundamentals synthesis combining all above
