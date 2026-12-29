---
title: "自己连自己的TCP连接"
description: "从 TCP 同时打开和临时端口分配解释单个 socket 的本机自连接。"
---
# 自己连自己的TCP连接

**Source:** https://plantegg.github.io/2020/07/01/如何创建一个自己连自己的TCP连接/

## 为什么一个 socket 能完成握手？

原文中的连接为 `192.168.0.79:18082 -> 192.168.0.79:18082`。源、目的地址和端口分别相同，本机发出的 SYN 又匹配到处于 `SYN_SENT` 的同一个 socket。TCP 同时打开（simultaneous open）允许该状态收到不带 ACK 的 SYN，随后发送 SYN+ACK，因此无需另一个监听 socket。

原文对应版本的 `net/ipv4/tcp_input.c:5921` 注释为 “can be connect to self”。分析 [TCP 状态机](./tcp.md)和[连接跟踪](../linux_kernel/nf_conntrack_subsystem.md)时，这个例子的正反向四元组相同，无法仅靠端口区分两端。

## 端口如何分配？

TCP 用 `(src-ip, src-port, dest-ip, dest-port)` 区分连接。不同目标的连接可以共享本地端口，例如 18089。

- 显式 `bind()` 指定本地端口时，内核尚不知道对端，按本地绑定和地址复用规则检查冲突。先调用 `bind()` 并不保证发生自连接。
- 未显式绑定时，`connect()` 可结合目标地址和端口选择临时端口，也可能恰好选中本机目标端口。

`/proc/sys/net/ipv4/ip_local_port_range` 控制自动分配范围。Linux 常见默认值为 32768–60999，10000–65535 是另一种配置。范围大小不能直接用作系统总连接数上限。
