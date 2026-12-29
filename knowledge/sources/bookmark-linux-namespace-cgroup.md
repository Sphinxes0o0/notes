---
title: "Linux Namespace and Cgroup — Container Isolation Fundamentals"
description: "Deep dive into Linux Namespace (resource isolation) and Cgroup (resource control) — the two pillars of container technology."
type: source
source-type: bookmark
author: "public0821 (SegmentFault)"
date: 2026-05-29
size: medium
path: https://segmentfault.com/a/1190000009732550
summary: "Deep dive into Linux Namespace (resource isolation) and Cgroup (resource control) — the two pillars of container technology."
created: 2026-05-29
tags: []
---

# Linux Namespace and Cgroup

## Core Content

Comprehensive series covering Linux container isolation primitives: Namespace for isolation, Cgroup for resource limits.

### Namespace Series
1. **Overview**: What namespaces are and why they matter
2. **UTS Namespace** (CLONE_NEWUTS): Hostname/domain isolation
3. **IPC Namespace** (CLONE_NEWIPC): System V IPC, POSIX message queues
4. **Mount Namespace** (CLONE_NEWNS): Filesystem mount points
5. **PID Namespace** (CLONE_NEWPID): Process ID isolation
6. **Network Namespace** (CLONE_NEWNET): network interfaces, routing tables, iptables
7. **User Namespace** (CLONE_NEWUSER): UID/GID mapping, privilege isolation
8. **Container Demo**: Building a simple container using namespaces

### Cgroup Series
1. **Overview**: Control groups architecture
2. **Creating/Managing**: cgroup filesystem, cgcreate/cgdelete
3. **PIDs Subsystem**: Limiting process counts
4. **Memory Subsystem**: Memory limits, OOM handling
5. **CPU Subsystem**: CPU shares, cpuset, bandwidth control

## Why This Matters for Pyramid Wiki

- Core to [container-technology](../reference/container-technology.md) and [cloud-native](../reference/cloud-native.md) deep dives
- Essential for understanding Docker, Kubernetes, and container runtimes
- Relates to [linux-kernel-mm](../../kernel/reference/linux/kernel/mm/linux-kernel-mm.md) memory management and process scheduling
- Relevant to [linux-kernel-ipc-core](../../kernel/reference/linux/kernel/linux-kernel-ipc-core.md) IPC mechanisms

## Related Pages
- [container-technology](../reference/container-technology.md) - container technology overview
- [cloud-native](../reference/cloud-native.md) - cloud native architecture
- [linux-kernel-ipc-core](../../kernel/reference/linux/kernel/linux-kernel-ipc-core.md) - IPC mechanisms
- [linux-kernel-mm-swap](../../kernel/reference/linux/kernel/mm/linux-kernel-mm-swap.md) - memory management
