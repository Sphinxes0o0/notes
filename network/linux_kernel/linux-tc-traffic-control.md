---
title: "Linux TC流量控制"
description: "TC 队列调度、过滤器分类与 netem 网络损伤仿真。"
---
# Linux TC流量控制

**Source:** https://www.ilikejobs.com/posts/what-is-tc/

## 出口队列（qdisc）

HTB、CBQ、PRIO 等有类队列可以把流量分到不同的类，再为各类配置子队列。TBF、SFQ、RED 等无类队列直接处理入队的包。具体调度流程见 [Linux 流量调度](./qos_sched.md)。

| qdisc | 用途 |
|-------|------|
| `pfifo_fast` | 三个优先级带，带内 FIFO；曾是常用默认队列 |
| `sfq` | 随机公平排队，按流哈希分桶 |
| `red` | Random Early Detection，根据平均队长提前丢包或标记拥塞 |
| `netem` | 网络仿真（延迟、丢包、重排、损坏、复制） |
| `tbf` | Token Bucket Filter（带宽限速） |
| `htb` | Hierarchical Token Bucket（复杂带宽分配） |
| `cbq` | Class-Based Queue |
| `prio` | Priority Queue |
| `fq_codel` | Fair Queueing CoDel（减少bufferbloat） |
| `cake` | 高级队列管理 |

## 分类与动作
- **u32**: 基于协议/IP/端口分类
- **fw**：按 [Netfilter 设置的 mark](./linux-advanced-routing-tc.md) 分类。
- **TC eBPF direct-action**：程序直接返回放行、丢弃等动作码。

出口整形（shaping）可通过排队推迟发送。入口 policing 可对超速包执行丢弃等动作，不能靠入口过滤器本身排队平滑流量。

## 用 netem 测试 Snort3 的 TCP 重组

将采集点放在仿真链路下游，分别改变以下条件，对比抓包序列号与检测引擎的重组结果：
- 带宽限速: `rate 1mbit`, `200kbit`
- 延迟：固定 `delay 2ms` 或带抖动的 `delay 100ms 10ms`。
- 丢包：`loss 1%` 或 `loss 0.1%`，也可设置丢包相关性。
- 重排：`delay 10ms reorder 25%`，延迟需足以让后发包先到达。
- 复制与损坏：分别用 `duplicate` 和 `corrupt` 指定比例。

测试带宽变化时可用 TBF 限速。若检测流量与其他业务共享出口，可用 `u32` 或 `fw` 将其分到独立的 HTB 类，配置保障带宽和优先级。
