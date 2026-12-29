---
title: "LwIP网桥实现"
description: "lwIP 网桥如何通过 netif 学习 MAC 地址、选择转发端口，以及采集点能看到哪些帧。"
---
# LwIP网桥实现

**Source:** https://catboy.blog/lwip-bridge-1/

## 二层转发

lwIP 用 `netif` 表示网络接口。嵌入式设备上的学习型网桥在端口间转发帧时，典型路径为 `NIC → netif → Bridge → netif → NIC`。

网桥从源 MAC 地址学习入端口，再按目的 MAC 地址查询转发表。已知单播通常只转发到对应端口，若出入端口相同则过滤；未知单播通常泛洪到其他允许转发的端口。此过程无需解析 TCP/IP 上层协议。可对照 [Linux 网桥](./linux_kernel/bridge.md)与[本机协议栈路径](./stack_deep_dive.md)。

## 采集点的可见范围

单个端口上的采集程序可能看不到其他端口间的已知单播。按 MAC 地址分类监控前，需确认哪些帧经过采集点；若需覆盖多条链路，可通过 TAP 或 SPAN 将流量副本送到检测引擎。涉及无线 STA/AP 模式时，还要核实设备和驱动的二层转发能力。
