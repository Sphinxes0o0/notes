---
title: "Linux Kernel — Master Index"
description: "Linux Kernel — Master Index：技术要点与相关资料。"
type: index
tags: [linux-kernel, navigation]
created: 2026-05-29
---

# Linux Kernel — Master Index

> 各子系统索引合并页 | Last updated: 2026-05-29

---

## Subsystems

| Subsystem | Description | Index |
|-----------|-------------|-------|
| [linux-kernel-mm](./mm/linux-kernel-mm.md) | Memory Management: SLUB, page fault, swap, mmap | [Linux Kernel — Master Index · memory-management](./index.md#memory-management) |
| [linux-kernel-sched-core](./sched/linux-kernel-sched-core.md) | Scheduler: CFS, context switch, load balance | [Linux Kernel — Master Index · scheduler](./index.md#scheduler) |
| [linux-kernel-block-core](./block/linux-kernel-block-core.md) | Block Layer: bio, blk-mq, I/O schedulers | [Linux Kernel — Master Index · block-layer](./index.md#block-layer) |
|  | Networking: Socket, sk_buff, Netfilter | [Linux Kernel — Master Index · networking](./index.md#networking) |
| [virt-kvm](./virt-kvm.md) | Virtualization: KVM, Virtio | [Linux Kernel — Master Index · virtualization](./index.md#virtualization) |
| [linux-kernel-io-uring-core](./linux-kernel-io-uring-core.md) | Async I/O: io_uring | [Linux Kernel — Master Index · io-uring--vfs](./index.md#i-o-io-uring-vfs) |
| [linux-kernel-vfs-core](./linux-kernel-vfs-core.md) | VFS: inode, dentry, super_block | [Linux Kernel — Master Index · io-uring--vfs](./index.md#i-o-io-uring-vfs) |

---

## Core Subsystems (Crypto / Locking / IPC / RCU / Time / Sound)

| Entity | Description | Tags |
|--------|-------------|------|
| [linux-kernel-crypto-core](./linux-kernel-crypto-core.md) | Crypto subsystem: crypto_alg registration, skcipher, aead, template mechanism | linux-kernel, crypto |
| [linux-kernel-locking-core](./linux-kernel-locking-core.md) | Locking: spinlock, mutex, rwsem, percpu, lockdep | linux-kernel, locking |
| [linux-kernel-ipc-core](./linux-kernel-ipc-core.md) | IPC: msg, sem, shm, mqueue, pipelined send | linux-kernel, ipc |
| [linux-kernel-rcu-core](./linux-kernel-rcu-core.md) | RCU: Read-Copy-Update, lock-free reads, grace period, srcu | linux-kernel, rcu |
| [linux-kernel-time-core](./linux-kernel-time-core.md) | Time: tick, hrtimer, timekeeping, NTP, posix-timers | linux-kernel, time |
| [linux-kernel-sound-core](./linux-kernel-sound-core.md) | Sound: ALSA, PCM, ASoC, DAPM widget, DAI | linux-kernel, sound |

---

## Memory Management

| Entity | Description | Tags |
|--------|-------------|------|
| [linux-kernel-mm-slab-allocator](./mm/linux-kernel-mm-slab-allocator.md) | SLUB: sheaf/cmpxchg16b, freelist, per-CPU cache | linux-kernel, mm, slab |
| [linux-kernel-mm-page-fault](./mm/linux-kernel-mm-page-fault.md) | Page fault: do_page_fault, handle_mm_fault, anon/file VMA | linux-kernel, mm, paging |
| [linux-kernel-mm-swap](./mm/linux-kernel-mm-swap.md) | Swap: swap_cache XA tree, kswapd, Multi-Gen LRU | linux-kernel, mm, swap |
| [linux-kernel-mm-page-reclaim](./mm/linux-kernel-mm-page-reclaim.md) | Page reclaim: LRU, refault distance, working set | linux-kernel, mm, reclaim |
| [linux-kernel-mm-mmap](./mm/linux-kernel-mm-mmap.md) | mmap: VMA, Maple Tree, vm_area_struct | linux-kernel, mm, mmap |

---

## Scheduler

| Entity | Description | Tags |
|--------|-------------|------|
| [linux-kernel-sched-core](./sched/linux-kernel-sched-core.md) | Scheduler core: __schedule, pick_next_task, sched_class | linux-kernel, sched |
| [linux-kernel-sched-cfs](./sched/linux-kernel-sched-cfs.md) | CFS: vruntime red-black tree, EEVDF, latency target | linux-kernel, sched, cfs |
| [linux-kernel-sched-context-switch](./sched/linux-kernel-sched-context-switch.md) | Context switch: switch_to, register save/restore, lazy TLB | linux-kernel, sched, context-switch |
| [linux-kernel-sched-load-balance](./sched/linux-kernel-sched-load-balance.md) | Load balancing: sched_domain, load_balance, idle balance | linux-kernel, sched, load-balance |

---

## Block Layer

| Entity | Description | Tags |
|--------|-------------|------|
| [linux-kernel-block-core](./block/linux-kernel-block-core.md) | Block layer: bio/request/gendisk, block_device | linux-kernel, block |
| [linux-kernel-block-mq](./block/linux-kernel-block-mq.md) | blk-mq: hctx/tags, software queue, hardware queue | linux-kernel, block, mq |
| [linux-kernel-block-scheduler](./block/linux-kernel-block-scheduler.md) | IO schedulers: mq-deadline, BFQ, elevator | linux-kernel, block, scheduler |

---

## Networking

| Entity | Description | Tags |
|--------|-------------|------|
|  | Socket Layer, sk_buff, Netdevice, Routing, TCP/UDP implementation | linux-kernel, networking, socket |
| [skbuff-deep-dive](./skbuff-deep-dive.md) | SKB memory management: head/data/tail/end layout, clone/copy, scatter-gather, dataref | linux-kernel, networking, skbuff |
| [netfilter](./netfilter.md) | Netfilter: iptables, nftables, conntrack, NAT, hook points | linux-kernel, networking, netfilter |

---

## Network Protocols & Physical Layer

| Entity | Description | Tags |
|--------|-------------|------|
| [linux-network-protocols](../../../../network/reference/linux/network/linux-network-protocols.md) | TCP/IP, IPv4/IPv6, BPF/XDP, bridging, routing, QoS | linux-kernel, networking, tcp |
| [net-stack-deep-dive](../../../../network/reference/linux/network/net-stack-deep-dive.md) | Full-stack path: Socket → TCP/UDP → IP → Netfilter → Device | linux-kernel, networking, tcp, udp, ip, skbuff, netfilter, routing |
| [osi-physical-layer](../../../../network/reference/linux/network/osi-physical-layer.md) | PHY/MAC architecture: MII/SMI, PCS/PMA/PMD, firmware vs driver | networking, osi, phy, mac, ethernet |

---

## Virtualization

| Entity | Description | Tags |
|--------|-------------|------|
| [virt-kvm](./virt-kvm.md) | KVM: hardware virtualization, struct kvm/vCPU, VM-Exit/Entry, EPT paging, Dirty Ring, guest_memfd | linux-kernel, virtualization, kvm |
| [virt-virtio](./virt-virtio.md) | Virtio: paravirtual I/O framework, virtqueue ring, device state machine, PCI/MMIO transport | linux-kernel, virtualization, virtio |

---

## I/O (io_uring + VFS)

| Entity | Description | Tags |
|--------|-------------|------|
| [linux-kernel-io-uring-core](./linux-kernel-io-uring-core.md) | io_uring: high-performance async I/O, SQ/CQ rings, 65 opcodes, mmap shared memory, io-wq | linux-kernel, async-io |
| [linux-kernel-vfs-core](./linux-kernel-vfs-core.md) | VFS: inode/dentry/super_block/file, namei path lookup, dcache, 6 operation interfaces | linux-kernel, vfs, filesystem |

---

## Other Subsystems

| Entity | Description | Tags |
|--------|-------------|------|
| [linux-kernel-smp](./linux-kernel-smp.md) | SMP: per-CPU data, CPU bringup, IPI | linux-kernel, smp |
| [irq-softirq](./irq-softirq.md) | IRQ/Softirq: interrupt handling, tasklets, softirqs | linux-kernel, irq |
| [cpu-power-management](./cpu-power-management.md) | CPU Power Management: P-state, C-state, idle, cpufreq | linux-kernel, power |

---

## Cross-References

- [os-index](../../../../knowledge/guides/os.md) — OS-level concepts: virtual memory, processes, threads, I/O models
- [Linux Kernel — Master Index](./index.md) — Books and references for further study
- [ebpf-index](../../../../knowledge/guides/ebpf.md) — eBPF for kernel instrumentation

---

← [Back to Home](../../../../knowledge/topics.md)
