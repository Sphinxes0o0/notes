---
title: "Linux Advanced Routing & Traffic Control HOWTO"
description: "多出口策略路由、Netfilter 标记与 TC 分类的配合。"
---
# Linux Advanced Routing & Traffic Control HOWTO

**Source:** https://lartc.org/howto/index.html

## 多出口策略路由

iproute2 的 `ip` 命令管理链路、地址、路由、ARP 邻居、隧道和组播地址（`link`、`addr`、`route`、`neigh`、`tunnel`、`maddr`）。

多条上行链路可以按源地址选择出口。路由策略数据库（RPDB）按优先级匹配 `ip rule`，规则指定查找哪张路由表；表内的等价多路径路由可在多个下一跳之间分担流量。动态路由由 OSPF/BGP 守护进程学习，再通过 Zebra 等组件写入内核路由表。

## Netfilter 标记与 TC 分类

以转发包为例，Netfilter 在路由查找前设置的 `fwmark` 可以同时供 `ip rule` 选表和出口 TC 的 `fw` 过滤器分类。标记保存在本机的 `sk_buff` 中；若要跨包复用，需配合连接跟踪保存和恢复标记。参见 [DSCP 与 MARK](./netfilter_dscp_mark.md) 和 [TC 队列与分类器](./linux-tc-traffic-control.md)。

HOWTO 还涉及按路由结果分类（`route`）、哈希分流（`hash`）、区分服务标记（DSmark）和 ATM 链路仿真。

## 其他场景
- Reverse Path Filtering (反欺骗)
- IPSEC隧道 (manual/自动keying, X.509)
- GRE隧道 (封装流量)

- SYN flood防护
- 透明web缓存架构
- 桥接和proxy ARP配置

分析 Snort3 捕获的流量时，先确认采集点位于 NAT 的哪一侧，再用[连接跟踪](./nf_conntrack_subsystem.md)关联转换前后的地址和端口。
