---
title: "ARM Architecture"
description: "ARM Architecture：技术要点与相关资料。"
type: index
tags: [arm, architecture, cpu, embedded, iot]
created: 2026-05-23
---

# ARM Architecture

> ARM processor architecture, microarchitecture, and security extensions

## Entities

| Entity | Description | Tags |
|--------|-------------|------|
| [armv8-architecture](../reference/arm/armv8-architecture.md) | ARMv8-A: 64-bit ISA, AArch64/AArch32, Exception Levels, VMSAv8-64 | arm, architecture, armv8, aarch64 |
| [arm-cortex-a9](../reference/arm/arm-cortex-a9.md) | Cortex-A9: out-of-order, superscalar, NEON SIMD, multiprocessing (SCU/GIC) | arm, cortex-a9, cpu, architecture |
| [computer-architecture](../reference/arm/computer-architecture.md) | Computer Architecture: Amdahl's law, memory hierarchy, DSA, chiplets | architecture, computer-science, cpu, performance |
| [cpu-architecture](../reference/cpu-architecture.md) | CPU Architecture: ISA设计(RISC/CISC/VLIW)、微架构(流水线/超标量/乱序执行)、分支预测 | computer-architecture, CPU, ISA, pipeline |
| [memory-hierarchy](../reference/memory-hierarchy.md) | Memory Hierarchy: 寄存器→Cache→DRAM→SSD存储层次、Cache映射、TLB、一致性协议MESI | memory-hierarchy, cache, TLB, storage |
| [trustzone-op-tee](../reference/arm/trustzone-op-tee.md) | TrustZone & OP-TEE: TEE, Secure World, Monitor Mode, ATF boot stages | security, arm, trustzone, tee, op-tee, mobile-security |

## Sources

| Source | Description | Date |
|--------|-------------|------|
| [pdf-arm-architecture](../sources/pdf-arm-architecture.md) | ARM体系结构4册：Armv8/Armv9参考手册、Cortex-A9 TRM、量化研究方法 | 2026-05 |

## Cross-References

- [qemu-index](./qemu.md) — QEMU simulates ARM Cortex-A9 and ARMv8-A CPUs
- [os-index](./os.md) — ARM processors run Linux OS with MMU, cache coherency
- [Linux Kernel — Master Index · virtualization](../../kernel/reference/linux/kernel/index.md#virtualization) — ARM virtualization extensions (EL2, KVM)
- [security-index](./security.md) — TrustZone for hardware security isolation
