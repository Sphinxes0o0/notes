---
title: "eBPF Module Index"
description: "ebpf-xdp ──────────────→ kernel-net-index (sk_buff层可见性)"
type: index
tags: [linux, ebpf, kernel, networking, security, xdp, tracing]
created: 2026-05-22
---

# eBPF Module Index

> eBPF (extended Berkeley Packet Filter) — Linux 内核沙盒虚拟机，实现内核可编程化，无需加载内核模块。
> 触发方式：事件驱动（系统调用/网络包/函数入口出口/tracepoint）
> 核心保障：Verifier 静态校验 + JIT 原生性能编译

## Entities

| Entity | Domain | Key Concepts | Sources |
|--------|--------|-------------|---------|
| [ebpf-overview](../../kernel/reference/linux/ebpf/ebpf-overview.md) | 核心架构 | Verifier/JIT/Maps/Helpers/Tail Call/CO-RE/BTF | 书籍×3, 论文×7 |
| [ebpf-xdp](../../kernel/reference/linux/ebpf/ebpf-xdp.md) | XDP 高速数据面 | XDP Actions/Modes/Offload/~20Mpps | 书籍, UFMG论文 |
| [ebpf-security](../../kernel/reference/linux/ebpf/ebpf-security.md) | 安全监控与Rootkit | Falco/KRSI/LSM/Atomics/Ringbuf | Apple/Google论文, Black Hat |
| [ebpf-networking](../../kernel/reference/linux/ebpf/ebpf-networking.md) | 网络与Cilium | TC/sock_ops/Cilium/Hubble/Kubernetes | Thomas Graf论文×2 |
| [ebpf-ecosystem](../../kernel/reference/linux/ebpf/ebpf-ecosystem.md) | 生态库与工具 | BCC/libbpf/cilium-ebpf/aya/bpftrace | 书籍, Kyle Quest论文 |
| [ebpf-container-audit](../../kernel/reference/linux/ebpf/ebpf-container-audit.md) | 容器审计 | saBPF/LSM/Cgroup/Sidecar模式 | saBPF论文 |
| [ebpf-security-observability](../../kernel/reference/linux/ebpf/ebpf-security-observability.md) | 安全可观测性 | 四金信号/Cilium/K8s可观测性 | O'Reilly报告 |

## Cross-Reference Map

```text
ebpf-overview
  ├── ebpf-xdp (网络数据面)
  ├── ebpf-security (安全监控)
  ├── ebpf-networking (TC/Cilium)
  ├── ebpf-ecosystem (开发框架)
  ├── kernel-subsystems-index (crypto/locking/IPC/RCU)
  ├── kernel-net-index (sk_buff/Netfilter/TCP)
  └── kernel-protocols-index (TCP/IP/路由)
       │
ebpf-xdp ──────────────→ kernel-net-index (sk_buff层可见性)
       │
ebpf-security ─────────→ kernel-subsystems-index (LSM/seccomp)
       │
ebpf-networking ───────→ kernel-net-index (Netfilter/Conntrack)
       │                → kernel-protocols-index (L3-L4路由)
       │
ebpf-security-observability ───→ kernel-net-index (K8s网络/四金信号)
       │
ebpf-ecosystem ───────→ tools-index (bpftool/tcpdump)
```

## Sources

| Source | Description | Type | Date |
|--------|-------------|------|------|
| [pdf-ebpf-books](../sources/pdf-ebpf-books.md) | 3册eBPF书籍：龙蜥白皮书(架构/CO-RE)、技术实践(XDP/TC)、Liz Rice入门 | pdf | 2026-05 |
| [pdf-ebpf-papers](../sources/pdf-ebpf-papers.md) | 10篇eBPF论文：Thomas Graf微内核愿景/微服务感知OS/Apple Falco/Google KRSI/Black Hat Rootkit/UFMG XDP/生态库/saBPF容器审计/Isovalent安全可观测性/PTPsec | pdf | 2026-05 |
|  | Rethinking Linux Kernel (Thomas Graf)：eBPF微内核愿景 | pdf | 2020 |
| [pdf-bpf-microservices-os](../sources/pdf-bpf-microservices-os.md) | BPF Microservices-aware OS (Thomas Graf)：Cilium/Hubble功能矩阵 | pdf | 2018 |
| [pdf-google-bpf-audit](../sources/pdf-google-bpf-audit.md) | BPF Security Auditing at Google (Brendan Jackman)：KRSI/Atomics/Ringbuf | pdf | 2021 |
| [pdf-falco-apple](../sources/pdf-falco-apple.md) | Falco at Apple (eBPF Summit)：BPF vs内核模块/Syscall监控 | pdf | 2021 |
|  | eBPF Library Ecosystem (Kyle Quest)：Go/Rust/Python/C生态库评测 | pdf | 2021 |
| [pdf-xdp-fast-packet](../sources/pdf-xdp-fast-packet.md) | XDP Fast Packet Processing (UFMG)：BPF指令格式/~20Mpps性能 | pdf | 2021 |
| [pdf-infocom-ptpsec](../sources/pdf-infocom-ptpsec.md) | PTPsec (INFOCOM 2024)：IEEE 1588延迟攻击检测与缓解 | pdf | 2024 |
| [reading-ebpf-how-ebpf-work](../sources/reading-ebpf-how-ebpf-work.md) | eBPF深入理解 NoPanic：Verifier/JIT/Maps/Tail Call/XDP vs TC性能排名 | web | 2024 |
| [reading-af-xdp-technical](../sources/reading-af-xdp-technical.md) | AF_XDP技术详解：UMEM/ring/bpf_redirect_map/XSKMAP/零拷贝 | web | 2023 |
| [reading-linux-advanced-routing-tc](../sources/reading-linux-advanced-routing-tc.md) | Linux Advanced Routing & TC HOWTO：iproute2/qdisc/netem/Netfilter | web | 2024 |
| [reading-linux-tc-traffic-control](../sources/reading-linux-tc-traffic-control.md) | Linux TC流量控制 NoPanic：qdisc/netem/NIDS测试仿真 | web | 2024 |

## Quick Navigation

- **入门**：[ebpf-overview](../../kernel/reference/linux/ebpf/ebpf-overview.md) → Verifier/JIT/Maps 核心概念
- **网络**：[ebpf-xdp](../../kernel/reference/linux/ebpf/ebpf-xdp.md) (XDP) + [ebpf-networking](../../kernel/reference/linux/ebpf/ebpf-networking.md) (TC/Cilium)
- **安全**：[ebpf-security](../../kernel/reference/linux/ebpf/ebpf-security.md) (Falco/LSM/Rootkit) + [ebpf-container-audit](../../kernel/reference/linux/ebpf/ebpf-container-audit.md) (saBPF) + [ebpf-security-observability](../../kernel/reference/linux/ebpf/ebpf-security-observability.md) (四金信号)
- **开发**：[ebpf-ecosystem](../../kernel/reference/linux/ebpf/ebpf-ecosystem.md) → BCC/libbpf/cilium-ebpf/aya
- **工具**：bpftool / iproute2 / bpftrace

## Key Stats

- **Total Sources**：17 PDFs (3 books + 10 papers + 2 individual paper pages) + 8 additional individual paper pages + 4 web readings (eBPF/TC/AF_XDP)
- **Total Entities**：7
- **Kernel Version**：eBPF 从 Linux 3.18 广泛可用，CO-RE 从 4.18+ 广泛可用
- **CO-RE 依赖**：CONFIG_DEBUG_INFO_BTF=y (Ubuntu 20.10+ 默认开启)
- **Individual Papers**：10 papers from raw/PDFs/papers/ now have dedicated source pages
- **New Web Readings**：4篇网络/eBPF/性能文章（2026-05 ingest）
