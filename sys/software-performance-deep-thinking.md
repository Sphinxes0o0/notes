---
title: "深入理解软件性能"
description: "区分延迟、吞吐量与串行化时间，结合 Go 数据包处理示例分析 CPU、内存和 I/O 开销。"
---
# 深入理解软件性能

来源：[深入理解软件性能](https://www.ilikejobs.com/posts/deep-thinking-proformence/)

## 性能度量

- **Profiling**：用 Go 的 `pprof` 分析 CPU、内存和 goroutine，定位开销来源。
- **Benchmarking**：在相同负载下对比改动前后的延迟和吞吐量。
- **延迟**：单次操作耗时。L1 缓存命中约 0.5 ns、主存访问约 100 ns 是量级示例，实际值取决于硬件。
- **吞吐量**：单位时间处理的数据量。以 1 Gbit/s 链路为例，忽略协议开销，发送 2 KiB 数据的串行化时间为 `2048 × 8 / 10⁹ s = 16.384 µs`。端到端延迟还包括排队、传播和处理时间。

## 示例：Go 网络入侵检测系统（NIDS）

先用 `pprof` 区分收包、模式匹配和规则评估的开销，再针对热点修改代码。持续输入时，单个串行处理线程的平均处理时间若超过平均到包间隔，队列就会积压。

1. **CPU**：检查热点函数能否内联、无用代码能否消除。循环展开和向量化的收益取决于编译器、目标架构与数据布局。
2. **内存**：对已知容量的切片预分配空间，用逃逸分析检查堆分配。可用 `sync.Pool` 复用临时包缓冲区，减少 GC 压力；池中的对象可能随时被回收。
3. **I/O**：通过缓冲和批量读写减少系统调用，同时测量等待凑批带来的额外延迟。
4. **并发**：用固定数量的 worker 处理网络流，限制 goroutine 数量，并观察队列等待时间。

原笔记摘录：

> "Good compilation optimization makes programs fast before they even run"

如果瓶颈在内核收包路径，参见 [Linux 性能排查](../kernel/linux-performance-engineering)、[协议栈旁路](../network/performance/tcp-bypass-notes)和 [AF_XDP 零拷贝](../kernel/ebpf/af-xdp-technical)。
