---
title: "Distributed Systems"
description: "Distributed systems is the field of study about multiple independent computers that appear to users as a single coherent system — coordinating through message passing, sh"
type: entity
tags: [distributed-systems, distributed-computing, architecture]
created: 2026-05-29
sources: [bookmark-hld-handbook, book-ddia]
---

# Distributed Systems

## Definition

Distributed systems is the field of study about multiple independent computers that appear to users as a single coherent system — coordinating through message passing, sharing nothing, and dealing with partial failures.

## Key Challenge Areas

- **[distributed-consensus](../../midware/reference/distributed-systems/distributed-consensus.md)** — Paxos, Raft, Byzantine fault tolerance
- **[transactions](../../midware/reference/distributed-systems/transactions.md)** — ACID, 2PC, Sagas
- **[replication](../../midware/reference/distributed-systems/replication.md)** — Leader-based, multi-leader, leaderless
- **[partitioning](../../midware/reference/distributed-systems/partitioning.md)** — Sharding strategies, consistent hashing

## Core Properties

- **Consistency vs Availability** (CAP theorem)
- **Failure Detection** — Heartbeats, phi accrual detector
- **Time in Distributed Systems** — Lamport clocks, vector clocks, TrueTime

## Related Concepts

- [raft-consensus](./raft-consensus.md) — Raft consensus algorithm
- [paxos-consensus](./paxos-consensus.md) — Paxos consensus algorithm
- [service-mesh](./service-mesh.md) — Service mesh for distributed service communication
- [load-balancing](./load-balancing.md) — Load balancing in distributed systems

## Sources
- [bookmark-hld-handbook](../sources/bookmark-hld-handbook.md) — System Design resources
-  — Designing Data-Intensive Applications
