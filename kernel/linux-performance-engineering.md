---
title: "Linux性能优化实战"
description: "按 CPU、内存、磁盘和网络选择 Linux 性能工具，以网络入侵检测系统丢包为例定位瓶颈。"
---
# Linux性能优化实战

参考：[Linux 性能优化实战](https://learn.lianglianglee.com/专栏/Linux性能优化实战)。以下按专栏目录整理排查思路，未逐篇核对原文。

## 性能指标与工具
- **CPU性能**: 热点分析、调度优化、上下文切换
- **内存性能**: 缓存命中率、OOM分析、SLUB/SLAB
- **磁盘IO**: IOPS、吞吐量、blk-mq
- **网络性能**: TCP参数、拥塞控制、软中断

| 工具 | 用途 |
|------|------|
| `perf` | CPU 采样与热点分析 |
| `bpftrace` | 动态内核追踪 |
| `top/htop` | 进程/线程监控 |
| `vmstat` | 虚拟内存统计 |
| `iostat` | 磁盘IO统计 |
| `sar` | 系统活动报告 |
| `tcpdump` | 网络包抓取 |
| `ss` | Socket统计 |
| `bcc/tools` | eBPF性能分析工具 |

## 从现象选择排查路径

- **CPU 满载但吞吐低**：先用 `top` 确认忙的是哪些线程，再用 `perf` 区分计算热点与自旋锁竞争。若线程大多阻塞在 I/O 上，用 `vmstat` 和 `iostat` 检查等待情况。
- **进程内存持续增长**：对照进程常驻内存与堆分析结果，堆大小稳定时再排查堆外分配和内存映射。
- **网络延迟高**：用 `ss` 查看队列、往返时间和重传，再结合抓包判断是否涉及拥塞控制。
- **软中断集中在少数 CPU**：对照 `/proc/interrupts` 和 `/proc/softirqs` 的增量，检查网卡队列、IRQ 亲和性与 RSS/RPS 配置。参见[接收路径与中断处理](../network/linux_net-stack/linux-网络栈接收数据rx原理及内核实现2022)。

## 示例：网络入侵检测系统（NIDS）丢包

沿[Linux 网络栈](../network/stack_deep_dive)对比同一时段的网卡、内核和抓包程序丢包计数。若丢包集中在接收队列，检查软中断分布和收发负载；若检测线程跟不上，使用 `perf` 检查流表访问和缓存未命中，用 `bpftrace` 或 BCC 追踪内核收包路径。用户态优化示例见[深入理解软件性能](../sys/software-performance-deep-thinking)。

只有在排查本机监听服务的连接排队时，才需要关注 `net.core.somaxconn`（监听积压队列上限）和 `net.ipv4.tcp_max_syn_backlog`（半连接队列上限）。两者均不控制被动抓包队列。
