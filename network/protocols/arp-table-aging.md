---
title: "Linux ARP Table Aging Mechanism"
description: "Linux IPv4 邻居表的可达性确认、延迟探测与垃圾回收。"
---
# Linux ARP Table Aging Mechanism

## 已解析邻居的状态变化

1. `REACHABLE`：近期已确认可达。确认过期且条目闲置时可转为 `STALE`。
2. `STALE`：仍保存有效的 MAC 地址。再次发送时可以直接使用缓存，同时转为 `DELAY`。
3. `DELAY`：等待上层协议提供可达性确认，例如 TCP ACK。若一直没有确认，进入 `PROBE` 并主动探测；探测成功回到 `REACHABLE`，耗尽重试次数后进入 `FAILED`。

完整状态机见 [Linux 邻居子系统](../linux_kernel/neighbour.md)。

## 可达时间与垃圾回收

```text
reachable_time ≈ random(base_reachable_time / 2, 3 * base_reachable_time / 2)
```

随机化可达时间用于分散探测。表项何时回收还取决于最近使用时间、引用和表容量，不能把 `gc_stale_time` 加到可达时间上推算删除时刻。

| 参数 | 作用 |
|-----------|---------|
| `gc_thresh1` | 周期性回收的低水位，常见默认值为 128 |
| `base_reachable_time` | 基准可达时间（秒），毫秒接口为 `base_reachable_time_ms` |
| `gc_stale_time` | 周期性回收判断条目闲置时间的阈值 |

## 观察状态

`arping` 直接发送 ARP 请求；`ping` 发送 ICMP，可能先使用缓存，再由邻居子系统触发探测。因此 `ping` 成功后立即查看，条目仍可能处于 `DELAY`。

- `ip neigh show`、`ip -s neigh`：查看当前状态和统计。
- `ip monitor neigh`：持续观察邻居变化通知。
- `arp -a`：查看地址映射，不显示完整的邻居可达性状态。
