---
title: "Workflow Engine 模块索引"
description: "Workflow Engine 模块索引：技术要点与相关资料。"
type: index
tags: [C++异步框架, Sogou, 模块索引]
created: 2026-05-25
updated: 2026-05-27
---

# Workflow Engine 模块索引

> Sogou C++ Workflow 异步引擎文档索引页

## 架构核心

### 任务模型
| Entity | 主题 |
|--------|------|
| [workflow-async-model](../../ccpp/reference/cpp/workflow/workflow-async-model.md) | 异步任务模型总览 |
| [workflow-go-task](../../ccpp/reference/cpp/workflow/workflow-go-task.md) | Go Task 计算任务 |
| [workflow-counter](../../ccpp/reference/cpp/workflow/workflow-counter.md) | Counter 计数器 |
| [workflow-timer](../../ccpp/reference/cpp/workflow/workflow-timer.md) | Timer 定时器 |
| [workflow-selector](../../ccpp/reference/cpp/workflow/workflow-selector.md) | Selector 多选一 |
| [workflow-conditional](../../ccpp/reference/cpp/workflow/workflow-conditional.md) | Conditional 条件任务 |
| [workflow-module-task](../../ccpp/reference/cpp/workflow/workflow-module-task.md) | Module 模块封装 |
| [workflow-graph-task](../../ccpp/reference/cpp/workflow/workflow-graph-task.md) | Graph DAG 图任务 |
| [workflow-resource-pool](../../ccpp/reference/cpp/workflow/workflow-resource-pool.md) | Resource Pool 资源池 |

### 基础设施
| Entity | 主题 |
|--------|------|
| [workflow-config](../../ccpp/reference/cpp/workflow/workflow-config.md) | 全局配置 |
| [workflow-error-handling](../../ccpp/reference/cpp/workflow/workflow-error-handling.md) | 错误处理 |
| [workflow-exit-handling](../../ccpp/reference/cpp/workflow/workflow-exit-handling.md) | 程序退出 |
| [workflow-timeout](../../ccpp/reference/cpp/workflow/workflow-timeout.md) | 超时机制 |
| [workflow-connection-context](../../ccpp/reference/cpp/workflow/workflow-connection-context.md) | 连接上下文 |

### 网络与协议
| Entity | 主题 |
|--------|------|
| [workflow-dns](../../ccpp/reference/cpp/workflow/workflow-dns.md) | DNS 解析与缓存 |
| [workflow-upstream](../../ccpp/reference/cpp/workflow/workflow-upstream.md) | Upstream 负载均衡 |
| [workflow-service-governance](../../ccpp/reference/cpp/workflow/workflow-service-governance.md) | 服务治理 |
| [workflow-tlv-message](../../ccpp/reference/cpp/workflow/workflow-tlv-message.md) | TLV 消息格式 |
| [workflow-user-defined-protocol](../../ccpp/reference/cpp/workflow/workflow-user-defined-protocol.md) | 自定义协议 |
| [workflow-name-service](../../ccpp/reference/cpp/workflow/workflow-name-service.md) | 命名服务 |

### 调试与工具
| Entity | 主题 |
|--------|------|
| [workflow-benchmark](../../ccpp/reference/cpp/workflow/workflow-benchmark.md) | 性能测试 |
| [workflow-known-bugs](../../ccpp/reference/cpp/workflow/workflow-known-bugs.md) | 已知问题 |
| [workflow-xmake](../../ccpp/reference/cpp/workflow/workflow-xmake.md) | xmake 编译构建 |

## 教程

### 入门
| Entity | 源文档 | 主题 |
|--------|--------|------|
| [workflow-tutorial-wget](../../ccpp/reference/cpp/workflow/workflow-tutorial-wget.md) | tutorial-01-wget | HTTP 抓取入门 |
| [workflow-tutorial-redis-cli](../../ccpp/reference/cpp/workflow/workflow-tutorial-redis-cli.md) | tutorial-02-redis_cli | Redis 异步客户端 |
| [workflow-tutorial-wget-to-redis](../../ccpp/reference/cpp/workflow/workflow-tutorial-wget-to-redis.md) | tutorial-03-wget_to_redis | Series 任务链 |

### HTTP Server
| Entity | 源文档 | 主题 |
|--------|--------|------|
| [workflow-tutorial-http-echo-server](../../ccpp/reference/cpp/workflow/workflow-tutorial-http-echo-server.md) | tutorial-04-http_echo_server | Echo Server |
| [workflow-tutorial-http-proxy](../../ccpp/reference/cpp/workflow/workflow-tutorial-http-proxy.md) | tutorial-05-http_proxy | HTTP 代理 |
| [workflow-tutorial-http-file-server](../../ccpp/reference/cpp/workflow/workflow-tutorial-http-file-server.md) | tutorial-09-http_file_server | 异步文件服务器 |

### 并行与计算
| Entity | 源文档 | 主题 |
|--------|--------|------|
| [workflow-tutorial-parallel-wget](../../ccpp/reference/cpp/workflow/workflow-tutorial-parallel-wget.md) | tutorial-06-parallel_wget | Parallel 并行任务 |
| [workflow-tutorial-sort-task](../../ccpp/reference/cpp/workflow/workflow-tutorial-sort-task.md) | tutorial-07-sort_task | 排序算法工厂 |
| [workflow-tutorial-matrix-multiply](../../ccpp/reference/cpp/workflow/workflow-tutorial-matrix-multiply.md) | tutorial-08-matrix_multiply | 自定义计算任务 |
| [workflow-tutorial-graph-task](../../ccpp/reference/cpp/workflow/workflow-tutorial-graph-task.md) | tutorial-11-graph_task | DAG 图任务 |

### 高级协议
| Entity | 源文档 | 主题 |
|--------|--------|------|
| [workflow-tutorial-user-defined-protocol](../../ccpp/reference/cpp/workflow/workflow-tutorial-user-defined-protocol.md) | tutorial-10-user_defined_protocol | 自定义协议 |
| [workflow-tutorial-name-service](../../ccpp/reference/cpp/workflow/workflow-tutorial-name-service.md) | tutorial-15-name_service | 自定义命名服务 |

### 数据库与消息
| Entity | 源文档 | 主题 |
|--------|--------|------|
| [workflow-tutorial-mysql-cli](../../ccpp/reference/cpp/workflow/workflow-tutorial-mysql-cli.md) | tutorial-12-mysql_cli | MySQL 异步客户端 |
| [workflow-tutorial-kafka-cli](../../ccpp/reference/cpp/workflow/workflow-tutorial-kafka-cli.md) | tutorial-13-kafka_cli | Kafka 异步客户端 |
| [workflow-tutorial-redis-subscriber](../../ccpp/reference/cpp/workflow/workflow-tutorial-redis-subscriber.md) | tutorial-18-redis_subscriber | Redis 订阅模式 |
| [workflow-tutorial-dns-cli](../../ccpp/reference/cpp/workflow/workflow-tutorial-dns-cli.md) | tutorial-17-dns_cli | DNS 客户端 |
| [workflow-tutorial-dns-server](../../ccpp/reference/cpp/workflow/workflow-tutorial-dns-server.md) | tutorial-19-dns_server | DNS 服务器 |

## 客户端与服务器总览
| Entity | 主题 |
|--------|------|
| [workflow-network-client](../../ccpp/reference/cpp/workflow/workflow-network-client.md) | HTTP/Redis/MySQL/Kafka/DNS 客户端 |
| [workflow-redis-features](../../ccpp/reference/cpp/workflow/workflow-redis-features.md) | Redis 订阅模式、Cluster |
| [workflow-http-server](../../ccpp/reference/cpp/workflow/workflow-http-server.md) | HTTP Server 教程 |
| [workflow-dns-server](../../ccpp/reference/cpp/workflow/workflow-dns-server.md) | DNS Server |

## 高级
| Entity | 主题 |
|--------|------|
| [workflow-parallel-tasks](../../ccpp/reference/cpp/workflow/workflow-parallel-tasks.md) | Series/Parallel 并行任务 |
| [workflow-compute-tasks](../../ccpp/reference/cpp/workflow/workflow-compute-tasks.md) | 计算任务与算法工厂 |

## 源文档

| Source | 说明 |
|--------|------|
| [workflow-engine](../sources/workflow-engine.md) | Sogou Workflow 文档汇总 |

## 核心概念

```text
┌─────────────────────────────────────────────────────────┐
│                    Workflow 异步模型                      │
├─────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │   Series    │  │  Parallel   │  │    Graph    │    │
│  │  (串行链)   │  │  (并行组)   │  │  (DAG图)    │    │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘    │
│         │                │                │            │
│  ┌──────┴────────────────┴────────────────┴──────┐    │
│  │              任务类型                           │    │
│  │  ┌─────┐ ┌─────┐ ┌──────┐ ┌──────┐ ┌─────┐   │    │
│  │  │HTTP │ │Redis│ │MySQL │ │Kafka │ │ DNS │   │    │
│  │  │Task │ │Task │ │ Task │ │ Task │ │Task │   │    │
│  │  └─────┘ └─────┘ └──────┘ └──────┘ └─────┘   │    │
│  │  ┌─────┐ ┌─────┐ ┌──────┐ ┌──────┐ ┌─────┐   │    │
│  │  │ Go  │ │Sort │ │ Timer│ │Counter│ │File │   │    │
│  │  │Task │ │Task │ │      │ │      │ │ IO  │   │    │
│  │  └─────┘ └─────┘ └──────┘ └──────┘ └─────┘   │    │
│  └──────────────────────────────────────────────┘    │
│                                                         │
│  ┌──────────────────────────────────────────────┐    │
│  │                 服务治理                        │    │
│  │  Upstream │ DNS │ 熔断 │ 负载均衡 │ 主备      │    │
│  └──────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
```

## 关键特性

- **13+ 协议支持**：HTTP、Redis、MySQL、Kafka、DNS、TLV、自定义
- **高性能**：500K QPS，优于 nginx
- **服务治理**：Upstream、熔断、负载均衡
- **异步 IO**：Linux aio、epoll/kqueue
- **线程池**：默认 CPU 核数

## 实体统计

- **架构实体**：35 个（任务模型 9 + 基础设施 5 + 网络协议 6 + 调试工具 3 + 客户端/服务器 4 + 高级 2 + 性能/设计 6）
- **教程实体**：33 个（tut 系列 15 + tutorial 系列 18）
- **总实体**：68 个
