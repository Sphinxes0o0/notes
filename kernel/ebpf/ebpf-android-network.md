---
title: "Android eBPF 网络控制"
description: "Android 如何加载和固定 BPF 对象，以及 Doze 模式如何按 UID 过滤网络流量。"
---
# Android eBPF 网络控制

## 启动时加载 BPF 对象

Android 的 `bpfloader` 在启动时读取 `/system/etc/bpf/`、`/vendor/etc/bpf/` 等目录中的 `.o` 文件。具体目录随系统版本和模块而异。

1. 解析 ELF 中的程序段和 Map 定义。
2. 创建或复用 Map，加载引用这些 Map 的程序。内核在加载时执行[验证和可选的 JIT 编译](./ebpf-how-ebpf-work)。
3. 将需要共享的对象固定到 `/sys/fs/bpf/`，使其他获授权的进程能在加载器退出后继续访问。固定对象不会自动挂载程序，也不会跨重启保存。

访问权限受 SELinux 策略约束，`neverallow` 规则在构建策略时禁止授予指定权限。

## Doze 模式下按 UID 过滤

以使用 `bpf_owner_match` 的 Android 实现为例，系统服务将 Doze 规则开关和各 UID 的允许状态写入 Map。挂载到 cgroup 入站和出站路径的 `cgroup_skb` 程序根据套接字所属 UID 查询规则，决定放行或丢弃。该路径可覆盖 TCP 和 UDP，更新规则无需重新编译内核。

阅读 TCP 接收路径时还会见到 `tcp_v4_do_rcv`、`bpf_skops_parse_hdr` 和 `BPF_CGROUP_RUN_PROG_SOCK_OPS`。其中 `sock_ops` 回调用于处理 TCP 套接字事件，与上述按包过滤的挂载点不同。
