---
title: "TCP Bypass Notes"
description: "区分内核 TCP 零拷贝、网卡卸载和 RDMA 等低延迟传输方案。"
---
# TCP Bypass Notes

## Why Bypass TCP/IP?
Latency-sensitive applications such as high-frequency trading systems may spend significant time in system calls, copies and scheduling. When bypassing the [kernel data path](../linux_kernel/linux-network-packet-flow.md), identify which component provides error detection, ordered delivery, flow control and congestion control.

## Zero-Copy
`sendfile()` can send file-cache pages through a socket without copying the payload through user space. With scatter-gather support, the NIC can read those pages via DMA. `MSG_ZEROCOPY` also supports eligible sends from user buffers. Both mechanisms can retain the kernel TCP stack.

## NIC Optimizations
- **Interrupt coalescing**: Reduces CPU load but increases latency
- **NAPI**: Poll under high load, return to interrupts when idle
- **Scatter-gather**: DMA across multiple memory blocks
- **RSS**: Distribute RX across multiple CPUs
- **Offloads**: TCP segmentation, checksum, Large Receive

## RDMA and message passing

OFED (OpenFabrics Enterprise Distribution) provides RDMA software for several transports:

1. **iWARP** — RDMA over TCP/IP, often with TCP processing offloaded to the adapter.
2. **RoCE** — RDMA over Converged Ethernet. RoCEv1 uses Ethernet frames; RoCEv2 uses UDP/IP and supports routing. Data Center Bridging features can help manage congestion and loss.
3. **InfiniBand** — an interconnect with native RDMA support.

Other message-passing projects include **Open-MX**, an implementation of the Myricom MX API over Ethernet, and **GAMMA** (Genoa Active Message Machine). Neither requires the OFED stack as a general rule.

## Limitations
Raw Ethernet protocols confined to a Layer 2 domain need their own addressing and delivery semantics. Ethernet alone does not guarantee delivery. Broadcast load depends on traffic and domain size; 1,024 addresses is not a protocol limit.
