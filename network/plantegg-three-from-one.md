---
title: "plantegg: 举三反一 (Deriving One from Three)"
description: "从 CLOSE_WAIT 数与 somaxconn 同步变化的现象追查 accept() 失败。"
---
# plantegg: 举三反一 (Deriving One from Three)

## 从现象反推原因

服务端的 `CLOSE_WAIT` 数恰好等于 `somaxconn`，调整后两者又同步变化。这个案例把两种学习方法串在一起：先用 TCP 状态机解释现象，再用现场数据验证推断。
> "三次握手成功就变成 ESTABLISHED 了，不需要用户态来accept"

1. 内核完成握手后，连接可以留在全连接队列中等待 `accept()`。此时若对端先发 FIN，连接就可能在被应用取走前进入 `CLOSE_WAIT`。
2. 案例中进程的 `open files` 上限为 1024。文件描述符耗尽后，`accept()` 无法为新连接返回描述符，应用也就无法逐个 `close()` 这些连接。
3. `somaxconn` 限制监听 backlog，因而可能影响排队的连接数。已被应用取走的连接也可进入 `CLOSE_WAIT`，所以复查时还需核对[监听队列](./tcpip/tcp-troubleshooting-plantegg.md)和 `accept()` 是否报 `EMFILE`。

正常关闭发送方向时，本端发送 FIN，从 `CLOSE_WAIT` 进入 `LAST-ACK`。参见 [RFC 9293 §3.6](https://www.rfc-editor.org/rfc/rfc9293.html#section-3.6)。
