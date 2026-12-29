---
title: "Linux — Networking"
description: "Linux — Networking：技术要点与相关资料。"
type: index
tags: [linux, networking, tcp-ip, udp, webrtc, traffic-control]
created: 2026-05-29
---

# Linux — Networking

> Linux network stack: protocol implementations, traffic control, WebRTC, and load balancing

## Entities

| Entity | Description | Tags |
|--------|-------------|------|
| [webrtc-peer-connection](../../network/reference/linux/network/webrtc-peer-connection.md) | WebRTC PeerConnection: ICE, DTLS, SRTP, peer connection state machine | webrtc, p2p, real-time |
| [webrtc-signaling](../../network/reference/linux/network/webrtc-signaling.md) | WebRTC Signaling: SDP offer/answer, signaling server, WebSocket | webrtc, signaling, sdp |
| [webrtc-media-handling](../../network/reference/linux/network/webrtc-media-handling.md) | WebRTC Media: RTP/RTCP, jitter buffer, NACK, TWCC | webrtc, rtp, media |
| [webrtc-protocol-stack](../../network/reference/linux/network/webrtc-protocol-stack.md) | WebRTC Protocol Stack: SRTP, DTLS, ICE, TURN/STUN | webrtc, protocol, security |
| [tcp-congestion-control](../../network/reference/linux/network/tcp-congestion-control.md) | TCP Congestion Control: CUBIC, BBR, Reno, DCTCP | tcp, congestion, bbr |
| [traffic-control](../../network/reference/linux/network/traffic-control.md) | Traffic Control: qdisc, netem, tc-eBPF, packet scheduling | tc, qdisc, networking |
| [load-balancing](../../network/reference/linux/network/load-balancing.md) | Load Balancing: L4/L7, NAT, consistent hashing, service discovery | load-balancing, scalability |

## Cross-References

- [linux-ebpf-xdp](../reference/linux-ebpf-xdp.md) — XDP provides high-performance packet processing
- [linux-network-tc-ebpf-direct-action](../reference/linux-network-tc-ebpf-direct-action.md) — TC Direct Action works with XDP pipeline
- [Linux Kernel — Master Index · networking](../../kernel/reference/linux/kernel/index.md#networking) — Linux kernel network protocol implementation
