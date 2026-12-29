---
title: "plantegg: Linux Network Packet Flow"
description: "结合网卡、softnet_stat 和 qdisc 统计区分 Linux 收发路径上的队列压力。"
---
# plantegg: Linux Network Packet Flow

## 沿收发路径定位积压

对照 [Linux 收发路径](./linux-network-packet-flow.md)，在同一时间窗口比较各层计数器的增量。下列数值是常见配置，实际值随内核和设备而异。

- **网卡 RX**：`ethtool -S <接口>` 查看 `rx_fifo_errors`、`rx_dropped`、`overruns` 等。字段名和计数范围由驱动决定，先核实是否指向硬件缓冲区不足。
- **CPU 输入队列**：`/proc/net/softnet_stat` 每行对应一个 CPU，计数以十六进制显示。第 2 列 `dropped` 增长时检查该 CPU 的 backlog。`netdev_max_backlog`（1000）限制这条软件队列的长度，并非所有 NAPI 收包都经过它。
- **NAPI 轮询**：第 3 列 `time_squeeze` 增长表示本轮处理触及包数或时间预算。结合 `netdev_budget`（300）和 `netdev_budget_usecs` 检查；该计数本身不代表丢包数。
- **出口队列**：用 `tc -s qdisc show` 查看 `backlog` 和 `dropped`。设备的 `txqueuelen`（1000）可供部分 qdisc 初始化队列长度，实际限制还要看具体 qdisc。
