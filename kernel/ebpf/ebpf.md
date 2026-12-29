---
title: "eBPF 教程速览"
description: "按主题整理 libbpf 示例：系统调用跟踪、Map、事件传输、TC 与 XDP 包过滤。"
---
# eBPF 教程速览

- 来源：[eBPF Tutorial](https://haolipeng.github.io/ebpf-tutorial/) · [示例仓库](https://github.com/haolipeng/libbpf-ebpf-beginer)
- 环境：Ubuntu 24.04（内核 6.8+），libbpf + C
- 背景：[eBPF 验证、JIT 与程序类型](./ebpf-how-ebpf-work)

---

## 🚀 快速开始

### Lesson 1: Hello World
跟踪加载器自身的 `write()` 系统调用：

1. 用户态通过 libbpf skeleton 打开并加载程序，将 `getpid()` 返回的进程 ID 写入 Map，再挂载到 `tp/syscalls/sys_enter_write`。
2. BPF 程序用 `bpf_map_lookup_elem()` 读取目标 ID，与 `bpf_get_current_pid_tgid()` 的高 32 位（TGID）比较。匹配时调用 `bpf_printk()`。
3. 从 `/sys/kernel/debug/tracing/trace_pipe` 读取输出，结束后调用 skeleton 的 `destroy()` 释放资源。

---

## 🎯 Hook 机制

### Lesson 2: Kprobe
**目标**：hook 内核函数 `do_unlinkat()`（删除文件时触发）
**核心宏**：
- `BPF_KPROBE(func_name, arg1, arg2, ...)` — 一行定义 kprobe，自动处理 pt_regs 解包
- `BPF_CORE_READ(src, field)` — CO-RE 安全读取内核结构体字段
- `PT_REGS_PARM1(ctx)` — 获取函数参数

**查找函数**：用 `bpftrace -l 'kprobe:*'` 查找候选函数。`/sys/kernel/debug/tracing/available_filter_functions` 列出 ftrace 可跟踪的函数。

**关键点**：kprobe 依赖内核内部实现，不同内核版本函数签名可能变化

### Lesson 3: Uprobe
无法使用 gdb 时，可用 uprobe 和 uretprobe 观察用户态函数的参数和返回值，无需修改目标程序。

示例由 `target.c`（被跟踪程序）、`uprobe.bpf.c`（BPF 程序）和 `uprobe.c`（用户态加载器）组成。

### Lesson 8: Tracepoint

| 特性 | Tracepoint | Kprobe |
|------|-----------|--------|
| 跨版本兼容性 | 事件通常较稳定，字段仍可能变化 | 依赖具体函数及其签名 |
| 挂载位置 | 内核预定义事件 | 内核允许探测的位置 |

用 `cat /sys/kernel/debug/tracing/available_events` 或 `bpftrace -l 'tracepoint:*'` 查找事件。按 `SEC("tp/<subsys>/<event>")` 声明挂载点，并查阅 `/sys/kernel/debug/tracing/events/<subsys>/<event>/format` 确定字段类型。

### Lesson 9: Raw Tracepoint
Raw tracepoint 直接访问原始参数，可省去构造普通 tracepoint 事件记录的开销。

---

## 📊 数据结构

### Lesson 4: 用户态 Map
**目标**：纯用户态操作 BPF Map 的 API
**核心 API**：
- `bpf_map_create()` — 创建 Map（指定类型/key_size/value_size/max_entries）
- `bpf_map_update_elem()` — 创建/更新元素（flags: BPF_ANY/BPF_NOEXIST/BPF_EXIST）
- `bpf_map_lookup_elem()` — 查找元素
- `bpf_map_delete_elem()` — 删除元素
- `bpf_map_get_next_key()` — 遍历 Map

### Lesson 5: 内核态 Map
在 BPF 源码中用 `SEC(".maps")` 声明 Map，由 libbpf 在加载时创建。BPF 程序调用 `bpf_map_update_elem()` 写入含 `pid`、`filename`、`comm` 等字段的结构体，用户态通过 skeleton 访问 Map 并遍历解析。

### Lesson 7: Ring/Perf Buffer
- **Perf buffer**：通常每个 CPU 使用独立缓冲区，通过 `bpf_perf_event_output()` 上报事件。
- **Ring buffer**：多个 CPU 可共享容量，通过 `bpf_ringbuf_output()` 写入变长事件。用户态流程为 `ring_buffer__new()` → `ring_buffer__poll()` → `ring_buffer__free()`。

---

## 🌐 网络编程

### Lesson 11: TC Ingress
在网卡 ingress 方向挂载分类器，依次解析以太网头和 IP 头，识别 ICMP、TCP 或 UDP。防火墙示例丢弃所有入站 ICMP 包。

**TC 动作码**（分类器使用 direct-action 模式时应核对支持的动作）：

| 返回值 | 含义 |
|--------|------|
| TC_ACT_OK (0) | 放行 |
| TC_ACT_SHOT (2) | 丢弃 |
| TC_ACT_PIPE (3) | 在 TC 动作链中继续执行下一个动作 |
| TC_ACT_STOLEN (4) | 消费掉（不再向上传递） |

**用户态三步**：`if_nametoindex()` → `bpf_tc_hook_create()` → `bpf_tc_attach()`

### Lesson 12: TC Egress
**目标**：拦截出站流量，和 TC Ingress 对称

### Lesson 17: XDP 过滤

原笔记同时标注了 Lesson 14，以下沿用课程索引中的 L17。

| 返回值 | 含义 |
|--------|------|
| XDP_DROP | 丢弃 |
| XDP_PASS | 正常传递到内核栈 |
| XDP_TX | 从接收该包的同一网卡发出 |
| XDP_REDIRECT | 重定向到其他网卡或 AF_XDP 套接字等目标 |
| XDP_ABORTED | 错误丢弃 |

原生 XDP（DRV）在驱动中执行，早于 TC ingress。通用模式（SKB）在创建 `sk_buff` 后执行，硬件卸载模式（HW）需要网卡支持。直接读取包字段前，须通过 `data` 和 `data_end` 证明访问不会越界。

---

## 🔬 高级主题

### Lesson 6: Go 语言开发
使用 `cilium/ebpf` 开发用户态程序时，用 `bpf2go` 编译 `.bpf.c` 并生成嵌入 BPF 对象的 Go 代码，再通过 `CollectionSpec.LoadAndAssign()` 加载程序和 Map。

### Lesson 10: BTF
BTF（BPF Type Format）描述类型信息。CO-RE（Compile Once, Run Everywhere）利用目标内核的 BTF 信息重定位字段访问，无法保证目标内核具备所需的挂载点和辅助函数。

### Lesson 13: SSL Sniff
整理时课程页面返回 404。

---

## 🐝 实战项目

### Lesson 14: HTTPS 流量监控
原笔记仅记录课程标题。

### Lesson 15: 进程命令监控
观察 `execve` 调用，记录程序执行请求。调用可能失败，也不一定创建新进程。

### Lesson 16: Bash 命令监控
示例用 uprobe 跟踪 Bash 的 `readline` 符号，范围限于经过该函数的交互输入。

---

## 🔗 NIDS 相关价值排序

| 优先级 | 课程 | 关联 |
|--------|------|------|
| ⭐⭐⭐ | L11 TC Ingress | 入站流量拦截 — NIDS 的核心拦截点 |
| ⭐⭐⭐ | L17 XDP | 高性能包过滤 — Snort3 可选加速路径 |
| ⭐⭐⭐ | L7 Ring Buffer | NIDS 内核态→用户态事件上报 |
| ⭐⭐ | L8 Tracepoint | 稳定的系统调用追踪 |
| ⭐⭐ | L13 SSL Sniff | 加密流量分析 |
| ⭐ | L2 Kprobe | Linux 内核函数 hook |
| ⭐ | L10 BTF | CO-RE 兼容性 |
