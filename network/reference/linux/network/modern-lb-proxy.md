---
title: "Modern Load Balancing and Proxying"
description: "Modern load balancing is foundational to reliable distributed systems. Key aspects:"
type: entity
tags: [linux, networking, load-balancing, proxy, envoy, service-mesh, lb, l4, l7]
created: 2026-05-28
sources: [arthurchiao-modern-lb-proxy]
---

# Modern Load Balancing and Proxying

## Core Concepts

Modern load balancing is foundational to reliable distributed systems. Key aspects:

- **L4 vs L7 Load Balancing**: L4 operates at connection/session layer (bytes only); L7 operates at application protocol layer (HTTP, gRPC, Redis, etc.)
- **Topology Patterns**: Middle proxy, embedded library, sidecar
- **Scalability**: ECMP and Maglev consistent hashing

## Related Concepts

- [load-balancing](./load-balancing.md) — 负载均衡相关概念
- [net-stack-overview](./net-stack-overview.md) — Linux 网络栈
- [network-traffic-analysis](../../../../security/reference/security/network-traffic-analysis.md) — 网络流量分析
