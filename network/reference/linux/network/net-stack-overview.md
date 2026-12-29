---
title: "Linux Network Stack Overview"
description: "The Linux network stack encompasses the entire data path from NIC arrival through kernel protocol stack to user-space applications. Linux 5.10 kernel network stack covers"
type: entity
tags: [linux, networking, kernel, network-stack, monitoring, architecture]
created: 2026-05-28
sources: [arthurchiao-linux-net-stack]
---

# Linux Network Stack Overview

## Definition

The Linux network stack encompasses the entire data path from NIC arrival through kernel protocol stack to user-space applications. Linux 5.10 kernel network stack covers IRQ/softirq mechanisms, RX/TX data paths, kernel protocol layers (L2→L3→L4), NIC drivers, and BPF/XDP.

## Key Architecture

### RX Path (simplified)
```text
NIC → DMA ring buffer → Hard IRQ → Softirq (ksoftirqd)
  → NAPI poll → GRO → L2 (Ethernet) → L3 (IP) → L4 (TCP/UDP)
  → Socket receive queue → Application
```

### TX Path (simplified)
```text
Application → Socket send queue → L4 (TCP/UDP) → L3 (IP) → L2 (Ethernet)
  → Softirq (net_tx_action) → NIC driver → DMA → NIC
```

## Core Components

| Component | Role |
|-----------|------|
| **Ring Buffer** | DMA-accessible circular queue; NIC writes packets directly |
| **NAPI** | Hybrid interrupt/polling; prevents IRQ storm under load |
| **GRO** | Generic Receive Offload; merges similar packets before protocol stack |
| **sk_buff** | Linux network buffer representation |
| **Netfilter** | Packet filtering, NAT, connection tracking hooks |

## Monitoring Stack
Prometheus + Grafana for visualizing network metrics. The 80/20 principle applies: most issues resolve quickly, remaining cases require deep kernel knowledge.

## Related Pages

- [net-stack-implementation-rx](./net-stack-implementation-rx.md) — RX implementation deep dive
- [net-stack-tuning-rx](./net-stack-tuning-rx.md) — RX tuning parameters
- [irq-softirq](../../../../kernel/reference/linux/kernel/irq-softirq.md) — IRQ/softirq mechanics
- [skbuff-deep-dive](../../../../kernel/reference/linux/kernel/skbuff-deep-dive.md) — sk_buff structure
- [ebpf-networking](../../../../kernel/reference/linux/ebpf/ebpf-networking.md) — BPF/XDP integration
