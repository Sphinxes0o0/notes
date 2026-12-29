---
title: "QEMU — Emulator Architecture"
description: "QEMU — Emulator Architecture：技术要点与相关资料。"
type: index
tags: [qemu, emulation]
created: 2026-05-22
---

# QEMU — Emulator Architecture

> QOM object model, memory management, CPU execution, migration, and block layer

## Entities

| Entity | Description | Tags |
|--------|-------------|------|
| [qemu-qom](../../qemu/reference/linux/qemu/qemu-qom.md) | QOM: QEMU Object Model, TypeInfo registration, inheritance, interface implementation | qemu |
| [qemu-memory](../../qemu/reference/linux/qemu/qemu-memory.md) | Memory management: AddressSpace, MemoryRegion, FlatView three-layer structure | qemu |
| [qemu-cpu](../../qemu/reference/linux/qemu/qemu-cpu.md) | CPU execution: TCG code generation, KVM integration, TranslationBlock | qemu |
| [qemu-migration](../../qemu/reference/linux/qemu/qemu-migration.md) | Migration framework: VMState, QEMUFile, precopy/postcopy | qemu |
| [qemu-block-layer](../../qemu/reference/linux/qemu/qemu-block-layer.md) | Block device layer: BDS graph structure, QCOW2, coroutine async I/O | qemu |

## Cross-References

- [Linux Kernel — Master Index · virtualization](../../kernel/reference/linux/kernel/index.md#virtualization) — QEMU runs KVM as the hypervisor backend; TCG for userspace emulation
- [Linux Kernel — Master Index · block-layer](../../kernel/reference/linux/kernel/index.md#block-layer) — QEMU block layer emulates storage controllers that interact with kernel block layer
- [Linux Kernel — Master Index · io-uring--vfs](../../kernel/reference/linux/kernel/index.md#i-o-io-uring-vfs) — QEMU virtio-blk backed by io_uring on the host for high-performance storage
- [os-index](./os.md) — QEMU emulates full system; understanding OS concepts helps grasp its abstractions
