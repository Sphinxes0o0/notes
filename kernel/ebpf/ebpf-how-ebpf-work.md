---
title: "eBPF 工作原理"
description: "从字节码验证、JIT 编译到程序挂载，比较网络程序类型、Map 和尾调用的用途。"
---
# eBPF 工作原理

来源：[How eBPF Work](https://www.ilikejobs.com/posts/how-ebpf-work/)

## 从字节码到执行

编译器将 C 等语言的源代码编译为 eBPF 字节码。加载时，内核验证器（Verifier）静态分析控制流、寄存器状态和内存访问边界。启用 JIT 时，内核将验证通过的字节码编译为本机指令。程序挂载到指定位置后，由相应事件触发。完整示例见[教程中的 `write()` 跟踪流程](./ebpf)。

eBPF 采用类 RISC 指令集，有 11 个 64 位寄存器（`r0` 至 `r10`），其中 `r10` 是只读帧指针。基本指令占 8 字节，字段位宽为 `opcode:8 | dst_reg:4 | src_reg:4 | off:16 | imm:32`；宽指令占两个指令槽。

## 网络程序类型

| 类型 | 触发位置与用途 |
|------|------|
| `BPF_PROG_TYPE_XDP` | 原生模式在驱动分配 `sk_buff` 前处理入站包 |
| `BPF_PROG_TYPE_SCHED_CLS` | TC 分类器，可在 direct-action 模式直接返回处理动作 |
| `BPF_PROG_TYPE_SCHED_ACT` | TC 动作 |
| `BPF_PROG_TYPE_SOCKET_FILTER` | 过滤递交给特定套接字的数据 |
| `BPF_PROG_TYPE_SOCK_OPS` | 处理 TCP 套接字事件，如连接状态变化 |

## Map 与尾调用

- `BPF_MAP_TYPE_HASH` — 通用键值表
- `BPF_MAP_TYPE_ARRAY` — 定长数组
- `BPF_MAP_TYPE_LRU_HASH` — 容量不足时按近似 LRU 策略淘汰条目
- `BPF_MAP_TYPE_RINGBUF`（Linux 5.8+）— 多个 CPU 共享的事件缓冲区
- `BPF_MAP_TYPE_PROG_ARRAY` — 保存尾调用目标程序的引用

`bpf_tail_call()` 按索引跳转到程序数组中的目标，成功后不返回调用方。一次执行最多可成功跳转 32 次；索引无效或超出限制时，调用方继续执行后续指令。

## XDP 与网络入侵检测

XDP 可用于包过滤、负载均衡和 DDoS 防护。网络入侵检测系统（NIDS）可以先用 XDP 预过滤，再让放行的包进入 TC，随后由用户态引擎（如 Snort 3）检测。另一条路径是将选中的包重定向到 [AF_XDP](./af-xdp-technical) 套接字；零拷贝需要驱动支持。

原笔记摘录：

> "XDP operates at the network driver layer, enabling ~10-20 million packets per second processing"

原笔记还列出 TC 约 1–5 Mpps、Socket Filter 约 1 Mpps、JIT 加速 2–4 倍，未注明测试条件。比较 XDP、TC、Socket Filter 和 Netfilter 时需控制硬件、包长和处理逻辑；比较 Tracepoint、fentry/fexit、kprobe 和 uprobe 时，还要考虑事件频率和采集字段。
