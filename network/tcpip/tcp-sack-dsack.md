---
title: "TCP SACK and DSACK Implementation"
description: "Linux TCP 发送端如何记录 SACK 区间、估算在途数据和识别重复接收。"
---
# TCP SACK and DSACK Implementation

## SACK Overview
SACK (Selective Acknowledgment) allows receivers to explicitly acknowledge **out-of-order** segments. DSACK reports duplicate data reception.

## Scoreboard Tags
Linux stores the tags in `TCP_SKB_CB(skb)->sacked` on the sender's queued skbs. `tcp_sock` maintains aggregate counters:
- **S** (TCPCB_SACKED_ACKED): Acknowledged via SACK
- **R** (TCPCB_SACKED_RETRANS): Retransmission counted as in flight
- **L** (TCPCB_LOST): Sender considers the segment lost

## In-flight estimates per segment

The sender estimates `packets_out - sacked_out - lost_out + retrans_out`. These counts describe the sender's view; a SACK block identifies bytes and cannot distinguish an original transmission from its retransmission.

| Tag | InFlight | Description |
|-----|----------|-------------|
| 0 | 1 | Normal segment |
| S | 0 | Receiver reported these bytes via SACK |
| L | 0 | Sender inferred loss |
| R | 2 | Both transmissions still counted |
| L\|R | 1 | Only the retransmission still counted |

## Key Functions
- `tcp_sacktag_one()`: Tags individual packet's scoreboard
- `tcp_sacktag_skip()`: Finds skb at given sequence
- `tcp_sacktag_walk()`: Traverses skbs within SACK block
- `tcp_mark_lost_retrans()`: Detects lost retransmits in Recovery state

## Historical SACK walks (v18 vs v37)

The labels refer to the implementations compared in these notes. In **v18**, restarting at the queue head for every block can cost `O(num_sacks × cwnd)` for a window of `cwnd` queued segments. **v37** uses `recv_sack_cache` and `highest_sack` to skip ranges already processed.

## DSACK Detection
Under [RFC 2883 §4](https://www.rfc-editor.org/rfc/rfc2883.html#section-4), the first block reports duplicate bytes if either condition holds:

1. Its entire range lies below the cumulative ACK (exclusive right edge at or below the ACK).
2. It is contained within the second SACK block above the cumulative ACK.

## Lost Retransmission Detection
In the historical `tcp_mark_lost_retrans()` path, the sender records `snd_nxt` in `ack_seq` at retransmission time. If SACK progress later passes that boundary while the retransmitted bytes remain unacknowledged, the sender can infer a lost retransmission during recovery. The saved boundary identifies later data; the retransmission itself retains its original sequence range.
