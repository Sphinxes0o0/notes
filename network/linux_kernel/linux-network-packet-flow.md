---
title: "Linux Network Packet Flow"
description: "跟踪 Linux 本机 IPv4 收发路径，从网卡描述符、NAPI 到 socket 和出口队列。"
---
# Linux Network Packet Flow

## RX：本机接收 IPv4 数据

1. 驱动在 RX 描述符环中登记缓冲区的 DMA 地址。网卡通过 DMA 将帧写入缓冲区，更新描述符状态并触发中断。
2. 中断处理程序调度 [NAPI](./napi.md)。在常见的软中断路径上，`NET_RX_SOFTIRQ` 的处理函数 `net_rx_action()` 调用驱动的 `poll`。软中断可以在中断返回时处理，积压的工作也可由每 CPU 的 `ksoftirqd` 处理。
3. 驱动批量回收完成的描述符，为上送协议栈的帧准备 [`sk_buff`](./sk_buff.md)。它保存协议元数据，并可引用存放报文的页。
4. `ip_rcv` → Netfilter `PREROUTING` → 路由判定为本机 → `ip_local_deliver` → `LOCAL_IN` → `tcp_v4_rcv` / `udp_rcv`。
5. 数据可读时，协议栈通过 `sk_data_ready` 通知等待 socket 接收队列的应用。

## TX：本机发送 TCP 数据

1. 应用调用 `sendmsg`，TCP 将待发数据放入 `sk_write_queue`。发送时 `tcp_transmit_skb` 可克隆 skb 并构造 TCP 头，分段可推迟到 GSO/TSO 阶段。
2. `ip_queue_xmit` 使用或查找路由，报文经过 `LOCAL_OUT` 和 `POSTROUTING`。IPv4 仅在需要且允许时分片。
3. [出口 qdisc](./linux-tc-traffic-control.md) 调度发送，驱动将 DMA 映射写入 TX 描述符环，网卡读取数据并发送。
4. 许多驱动在 NAPI 轮询中回收已完成的 TX 描述符。`NET_TX_SOFTIRQ` 可处理待运行的 qdisc 和延迟释放的 skb，具体完成路径取决于驱动。

各阶段的计数器及队列参数见 [plantegg 阅读笔记](./plantegg-network-flow.md)。
