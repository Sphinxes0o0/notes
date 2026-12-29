---
title: "OpenBMC — BMC 固件与服务器管理"
description: "OpenBMC — BMC 固件与服务器管理：技术要点与相关资料。"
type: index
tags: [openbmc, bmc, embedded-linux, server-management]
created: 2026-05-22
---

# OpenBMC — BMC 固件与服务器管理

> OpenBMC 开源基板管理控制器：硬件控制、IPMI、Redfish、安全、启动与固件更新

## Entities

| Entity | Description | Tags |
|--------|-------------|------|
| [openbmc-overview](../reference/linux/openbmc/openbmc-overview.md) | OpenBMC 整体架构：硬件控制、安全子系统、技术栈总览 | openbmc, bmc, hardware-control |
| [openbmc-ipmi](../reference/linux/openbmc/openbmc-ipmi.md) | IPMI 协议栈：KCS/SMIC 接口、FRU/SEL/SDR、内核驱动 | openbmc, ipmi, protocol |
| [openbmc-redfish](../reference/linux/openbmc/openbmc-redfish.md) | Redfish RESTful API：资源层级、会话认证、JSON Schema、OEM 扩展 | openbmc, redfish, rest-api |
| [openbmc-boot](../reference/linux/openbmc/openbmc-boot.md) | 启动控制与固件更新：A/B 双镜像、Flash 布局、entity-manager | openbmc, boot, firmware |

## Source

| Source | Description |
|--------|-------------|
| [notes-openbmc](../sources/notes-openbmc.md) | OpenBMC 深度技术分析：5 篇文档覆盖硬件控制、安全、Redfish、IPMI、启动更新 |

## Cross-References

- [Linux Kernel — Master Index](../../kernel/reference/linux/kernel/index.md) — OpenBMC 运行在 Linux 内核之上，依赖 crypto、locking、time 等子系统
- [os-index](./os.md) — systemd/D-Bus 是 OpenBMC 的进程管理和 IPC 基础设施
- [Linux Kernel — Master Index · networking](../../kernel/reference/linux/kernel/index.md#networking) — BMC 网络接口依赖内核网络栈
