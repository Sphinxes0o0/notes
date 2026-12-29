---
title: "TCP疑难问题汇总"
description: "结合监听队列、连接状态和抓包结果排查 TCP 无响应、吞吐受限与异常断开。"
---
# TCP疑难问题汇总

**Source:** https://plantegg.github.io/2021/02/14/TCP疑难问题案例汇总/

## 服务无响应：握手卡在哪一步？

- `ss -nt state syn-recv` 查看等待握手完成的连接。半连接堆积时，核对请求量、丢包和握手重传；单凭队列增长无法判定 SYN flood。
- `ss -lnt` 中监听 socket 的 `Recv-Q` 表示等待 `accept()` 的连接数，`Send-Q` 表示配置的 backlog 上限。Linux 会用 `somaxconn` 限制应用传给 `listen()` 的 backlog。
- `CLOSE_WAIT` 表示本端已收到 FIN，发送方向尚未关闭。检查应用的关闭逻辑、`accept()` 错误和文件描述符余量，参见 [CLOSE_WAIT 与文件描述符耗尽案例](../plantegg-three-from-one.md)。

## 传输慢：窗口够用吗？

用目标带宽乘以 RTT 得到带宽延迟积（BDP）。例如 100 Mbit/s × 40 ms = 4 Mbit，约需 500 kB 在途数据才能跑满链路。用 `ss -ti` 查看 RTT、拥塞窗口和重传，再结合接收端通告窗口、延迟 ACK 与 [SACK/DSACK](./tcp-sack-dsack.md) 判断限制因素。

## 连接断开：谁发出了 RST？

用 `tcpdump` 在通信两端抓包，以 Wireshark 或 `tshark` 对齐四元组、序列号和时间。对比 RST 与正常报文的 TTL、IPv4 Identification，可辅助判断防火墙等中间设备是否介入；这两个字段不足以确定来源主机或操作系统版本。

若问题出现在空闲后，用 `netstat -o` 或 `ss -o` 查看定时器，对照 TCP keepalive 探测、应用超时和防火墙连接跟踪超时。Unix 域 socket 可用 `ss -x` 查看，其数据不经过常规 TCP/IP 抓包接口。

相关：[Linux 网络栈](../stack_deep_dive.md) · [Snort3 流跟踪](../../security/nids/snort3/flow.md)
