---
title: "操作系统基础 (39 lectures)"
description: "操作系统原理课程：进程线程、虚拟内存、I/O模型、文件系统、并发控制等核心概念"
type: source
source-type: github
author: "notes (raw/notes)"
date: 2026-05-20
size: large
path: raw/notes/os_fundamentals/
summary: "操作系统原理课程：进程线程、虚拟内存、I/O模型、文件系统、并发控制等核心概念"
tags: [linux, os]
sources: [notes-os-fundamentals]
created: 2026-05-20
---

# 操作系统基础 (39 lectures)

## 核心内容

操作系统原理课程笔记，涵盖从计算机组成到 Linux 架构的全面内容。

### 核心主题

- **进程 vs 线程**: 资源分配、创建开销、上下文切换、状态机
- **虚拟内存**: 页表、MMU、多级页表、Swap、缺页中断
- **I/O 模型**: select/poll/epoll 演变、阻塞 vs 非阻塞、同步 vs 异步
- **锁与并发**: 悲观锁、乐观锁、信号量、分布式锁
- **哲学家就餐**: 死锁、饥饿条件
- **进程间通信**: 管道、消息队列、共享内存、Socket
- **缓存置换**: LRU 实现、标记清除算法
- **内存分级**: L1 Cache、内存、SSD 速度对比

## 相关页面

- [os-process-thread](../../os_fundamentals/reference/os/os-process-thread.md)
- [os-virtual-memory](../../os_fundamentals/reference/os/os-virtual-memory.md)
- [os-io-model](../../os_fundamentals/reference/os/os-io-model.md)
