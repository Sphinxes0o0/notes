---
title: "技术专题与阅读索引"
description: "技术专题与阅读索引：技术要点与相关资料。"
type: index
tags: [navigation]
created: 2026-05-22
---

# 技术专题与阅读索引

[全部概念与来源](./index.md)

## 专题导航

### Linux Kernel
| Index | Domain | Entities |
|-------|--------|----------|
| [Linux Kernel — Master Index · virtualization](../kernel/reference/linux/kernel/index.md#virtualization) | KVM, Virtio virtualization | 2 |
| [Linux Kernel — Master Index · io-uring--vfs](../kernel/reference/linux/kernel/index.md#i-o-io-uring-vfs) | io_uring, VFS | 2 |
| [Linux Kernel — Master Index · networking](../kernel/reference/linux/kernel/index.md#networking) | Socket/sk_buff, Netfilter, TCP/IP protocols | 4 |
| [Linux Kernel — Master Index · network-protocols--physical-layer](../kernel/reference/linux/kernel/index.md#network-protocols-physical-layer) | Protocol details, full-stack path, PHY/MAC layer | 3 |
| [Linux Kernel — Master Index · memory-management](../kernel/reference/linux/kernel/index.md#memory-management) | SLUB, page fault, swap, reclaim, mmap | 5 |
| [Linux Kernel — Master Index · scheduler](../kernel/reference/linux/kernel/index.md#scheduler) | CFS, context switch, load balancing | 4 |
| [Linux Kernel — Master Index · block-layer](../kernel/reference/linux/kernel/index.md#block-layer) | bio/request, blk-mq, IO schedulers | 3 |
| [Linux Kernel — Master Index](../kernel/reference/linux/kernel/index.md) | Crypto, locking, IPC, RCU, time, sound | 6 |
| [Linux Kernel — Master Index](../kernel/reference/linux/kernel/index.md) | Linux/Kernel书籍索引：内核/TLPI/APUE/CSAPP/网络/并发 (9 books) | 3 |
| [ebpf-index](./guides/ebpf.md) | XDP, TC, Cilium, Falco, CO-RE, eBPF ecosystem, saBPF, Security Observability, 10 papers | 7 |

### Emulation
| Index | Domain | Entities |
|-------|--------|----------|
| [qemu-index](./guides/qemu.md) | QOM, memory, CPU, migration, block layer | 5 |

### Operating System
| Index | Domain | Entities |
|-------|--------|----------|
| [os-index](./guides/os.md) | Process/thread, virtual memory, I/O models, Linux subsystems | 7 |
| [arm-index](./guides/arm.md) | ARMv8-A, Cortex-A9, TrustZone/OP-TEE, computer architecture | 4 |

### Programming & Algorithms
| Index | Domain | Entities |
|-------|--------|----------|
| [datastructure-index](./guides/datastructure.md) | DSA: complexity, linear, sorting, DP, recursion, hash, trees | 7 |
| [design-patterns-index](./guides/design-patterns.md) | SOLID, creational, structural, behavioral | 23 |
| [interview-index](./guides/interview.md) | Coding patterns, system design basics | 3 |
| [cpp-index](./guides/cpp.md) | Modern C++ (C++11-20), STL containers/algorithms/iterators, serialization | 22 |
| [cpp-modern-index](./guides/cpp-modern.md) | Modern C++ Skills (C++17+Master): 13 C++17 skills + 15 Master mental models | 28 |
| [cpp-books-index](./guides/cpp-books.md) | C++ Books: Modern/Templates/Concurrency/Performance/Memory/Design (16 PDFs) | 14 |
| [cpp-modern-index](./guides/cpp-modern.md) | C++ Conference Talks (Batch N, 21 talks): Bjarne/安全/AI推理/编译器/RISC-V/嵌入式/AI Coding/异构计算 | 37 |
| [rust-index](./guides/rust.md) | Rust language: ownership, borrowing, lifetimes, traits, concurrency | 1 |
| [sys-prog-index](./guides/sys-prog.md) | C/C++, Linux, middleware, security | 4 |
| [math-index](./guides/math.md) | 非线性动力学与混沌 | 1 |
| [se-index](./guides/se.md) | 人月神话、项目管理、软件架构 | 1 |

### Security
| Index | Domain | Entities |
|-------|--------|----------|
| [security-index](./guides/security.md) | 商用密码(SM2/3/4)、mbedtls、TLS/DTLS、PKI | 2 |

### Snort3 NIDS/NIPS
| Index | Domain | Entities |
|-------|--------|----------|
| [snort3-index](./guides/snort3.md) | Snort3 IDS/IPS 源码分析：框架、检测引擎、IPS选项、动作、事件过滤、Flow追踪、连接器、基础设施、Codecs、控制启动 | 10 |

### C++ Frameworks & Libraries
| Index | Domain | Entities |
|-------|--------|----------|
| [workflow-index](./guides/workflow.md) | Sogou Workflow async engine: HTTP/Redis/MySQL/Kafka/DNS | 68 |
| [cpp-index](./guides/cpp.md) | Modern C++ (C++11-20), STL containers/algorithms/iterators, serialization | 22 |
| [cpp-modern-index](./guides/cpp-modern.md) | Modern C++ Skills (C++17+Master): 13 C++17 skills + 15 Master mental models | 28 |

### Tools & BMC
| Index | Domain | Entities |
|-------|--------|----------|
| [tools-index](./guides/tools.md) | tcpdump, netcat, masscan, nmap | 2 |
| [openbmc-index](./guides/openbmc.md) | IPMI, Redfish, boot/firmware update, hardware control | 4 |

---

## Sources

| 来源 | 描述 | 日期 | 类型 |
|------|------|------|------|
| [notes-net-deep](./sources/notes-net-deep.md) | 网络深度笔记合并：skbuff/NAT/路由 Trie/PHY-MAC/Conntrack/全栈路径 | 2026-05 | github |
| [notes-network-fundamentals](./sources/notes-network-fundamentals.md) | Linux 网络协议实现笔记（~78 .md 文件）| 2026-05 | github |
| [notes-net](./sources/notes-net.md) | Linux 内核网络子系统深度分析：Socket/sk_buff/Netdevice/Routing/Netfilter/TCP/UDP | 2026-05 | github |
| [notes-network](./sources/notes-network.md) | Linux 网络协议笔记：TCP/IP、IPv4/IPv6、BPF/XDP、桥接、路由、性能优化 | 2026-05 | github |
| [notes-netfilter](./sources/notes-netfilter.md) | Linux Netfilter/iptables/nftables/conntrack 深度分析 | 2026-05 | github |
| [notes-os](./sources/notes-os.md) | Linux 内核深度分析：VFS、调度器、SLUB 分配器、cgroups 架构详解 | 2026-05 | github |
| [notes-os-fundamentals](./sources/notes-os-fundamentals.md) | 操作系统基础：进程/线程、内存管理、文件系统、IO模型 | 2026-05 | github |
| [notes-qemu](./sources/notes-qemu.md) | QEMU 模拟器架构：TCG、QOM、KVM 集成、块设备、迁移 | 2026-05 | github |
| [notes-overview](./sources/notes-overview.md) | Sphinx 技术笔记索引页 | 2026-05 | github |
| [notes-kernel](./sources/notes-kernel.md) | Linux 内核各子系统深度分析：mm、sched、block、VFS、网络、虚拟化 | 2026-05 | github |
| [notes-kernel-crypto](./sources/notes-kernel-crypto.md) | Linux 内核密码学子系统：crypto_alg注册、skcipher、aead、ahash | 2026-05 | github |
| [notes-kernel-ipc](./sources/notes-kernel-ipc.md) | Linux 内核 IPC 子系统：msg、sem、shm、mqueue | 2026-05 | github |
| [notes-kernel-locking](./sources/notes-kernel-locking.md) | Linux 内核锁子系统：spinlock、mutex、rwsem、percpu、lockdep | 2026-05 | github |
| [notes-kernel-rcu](./sources/notes-kernel-rcu.md) | Linux 内核 RCU：Read-Copy-Update、无锁同步、grace period | 2026-05 | github |
| [notes-kernel-sound](./sources/notes-kernel-sound.md) | Linux 内核声音子系统：ALSA、PCM、ASoC、DAPM | 2026-05 | github |
| [notes-kernel-time](./sources/notes-kernel-time.md) | Linux 内核时间子系统：tick、hrtimer、timekeeping、posix-timers | 2026-05 | github |
| [notes-tools](./sources/notes-tools.md) | 工具使用笔记：tcpdump、netcat、masscan/nmap、移除 Snap | 2026-05 | github |
| [notes-openbmc](./sources/notes-openbmc.md) | OpenBMC 深度技术分析：硬件控制、安全、Redfish、IPMI、启动更新 | 2026-05 | github |
| [pdf-cpp-modern-tutorial](./sources/pdf-cpp-modern-tutorial.md) | Modern C++ Tutorial (C++11/14/17/20)：Lambda、智能指针、RAII、并发、Move语义 | 2026-05 | pdf |
| [pdf-cpp-effective-stl](./sources/pdf-cpp-effective-stl.md) | Effective STL (Scott Meyers)：50条STL最佳实践，容器/迭代器/算法/仿函数 | 2026-05 | pdf |
| [pdf-cpp-slides](./sources/pdf-cpp-slides.md) | C++ Conference Talks (37 talks)：Bjarne/安全/AI推理(RTP-LLM/Mooncake/xLLM)/编译器(RISC-V/MLIR)/AI Coding/嵌入式/异构计算 | 2026-05 | pdf |
| [pdf-cpp-ai-inference](./sources/pdf-cpp-ai-inference.md) | AI推理与MLIR编译优化：RTP-LLM(阿里)、xLLM、DeepSeek SGLang优化、MLIR Actor编译器 | 2026-05 | pdf |
| [pdf-cpp-compiler-toolchain](./sources/pdf-cpp-compiler-toolchain.md) | 编译器与工具链：MLIR fuzzing、RISC-V AI编译器、多元AI算子库、编译技术在AI软件栈的实践 | 2026-05 | pdf |
| [pdf-cpp-perf-engineering](./sources/pdf-cpp-perf-engineering.md) | 高性能C++工程：缓存/分布式计算加速、内核Btree块缓存、异构传输库优化 | 2026-05 | pdf |
| [pdf-cpp-safety-standards](./sources/pdf-cpp-safety-standards.md) | C++安全标准与安全优先演进：安全开发路线图、AI原生研发成熟度 | 2026-05 | pdf |
| [pdf-cpp-engineering-practices](./sources/pdf-cpp-engineering-practices.md) | C++工程实践：C++在Xiaomi Vela(嵌入式)、统一算力FlagScale/FlagOS、CodeBuddy终端、具身机器人多仓构建、AI重塑测试 | 2026-05 | pdf |
| [pdf-slides-cpp-standard](./sources/pdf-slides-cpp-standard.md) | C++语言演进与标准化 (8 talks)：Bjarne 40年/John Safe C++/Michael标准化/Pete工程/彭博反射/吴咏炜生命周期/董俊杰Vela/李彦博AI测试 | 2026-05 | pdf |
|  | AI Coding与开发工具 (6 talks)：Coding Agent/马良焰企业实践/汪晟杰AI Spec Coding/李彦博AI测试/CRASH_NG/Qoder CLI | 2026-05 | pdf |
| [pdf-slides-ai-compiler](./sources/pdf-slides-ai-compiler.md) | AI编译器与MLIR (5 talks)：MLIR fuzzing/崔慧敏AI软件栈/郑杨多元AI芯片/张洪滨RISC-V AI编译/谢涛RISC-V全栈生态 | 2026-05 | pdf |
| [pdf-slides-llm-inference](./sources/pdf-slides-llm-inference.md) | LLM推理优化 (11 talks)：Mooncake/RTP-LLM/xLLM/DeepSeek/王骁端侧部署/LazyLLM/FlagScale/王豪杰异构计算/麻津铭传输库/范颂颂缓存/RecIS | 2026-05 | pdf |
| [pdf-slides-kernel](./sources/pdf-slides-kernel.md) | Linux内核与调试工具 (4 talks)：CS744 kernel-bypass/邹涛CRASH_NG AI诊断/李勇Btree块设备/田文鑫具身机器人构建 | 2026-05 | pdf |
| [pdf-slides-tools](./sources/pdf-slides-tools.md) | 工具与杂项 (2 talks)：EPI Python算法面试/徐亮亮Qoder CLI终端AI伙伴 | 2026-05 | pdf |
| [pdf-ebpf-books](./sources/pdf-ebpf-books.md) | eBPF书籍3册：龙蜥白皮书(XDP/TC/CO-RE)、技术实践、Cilium创始人Liz Rice入门 | 2026-05 | pdf |
| [pdf-ebpf-papers](./sources/pdf-ebpf-papers.md) | eBPF论文10篇：Thomas Graf微内核、微服务感知OS、Apple Falco、Google KRSI、Rootkit攻防、UFMG XDP、生态库、saBPF容器审计、Isovalent安全可观测性、PTPsec | 2026-05 | pdf |
|  | Rethinking Linux Kernel (Thomas Graf 2020)：eBPF微内核+可组合服务层愿景 | 2020 | pdf |
| [pdf-bpf-microservices-os](./sources/pdf-bpf-microservices-os.md) | BPF Microservices-aware OS (Thomas Graf 2018)：Cilium/Hubble功能矩阵/Service Mesh加速 | 2018 | pdf |
| [pdf-google-bpf-audit](./sources/pdf-google-bpf-audit.md) | BPF Security Auditing at Google (Brendan Jackman)：KRSI BPF LSM/Atomics原子/Ringbuf promise/CO-RE | 2021 | pdf |
| [pdf-falco-apple](./sources/pdf-falco-apple.md) | Falco at Apple (eBPF Summit 2021)：BPF vs内核模块优势/LSM hook/高价值Syscall监控列表 | 2021 | pdf |
|  | eBPF Library Ecosystem (Kyle Quest)：Go/Rust/Python/C生态库：BCC/libbpf/cilium-ebpf/aya全面评测 | 2021 | pdf |
| [pdf-xdp-fast-packet](./sources/pdf-xdp-fast-packet.md) | XDP Fast Packet Processing (UFMG)：BPF指令格式详解/~20Mpps性能/XDP Actions部署 | 2021 | pdf |
| [pdf-infocom-ptpsec](./sources/pdf-infocom-ptpsec.md) | PTPsec (INFOCOM 2024)：IEEE 1588时间同步循环路径不对称分析/静态增量延迟攻击缓解 | 2024 | pdf |
| [pdf-ptp-security](./sources/pdf-ptp-security.md) | PTPsec：IEEE 1588时间同步延迟攻击检测与缓解 (INFOCOM 2024) | 2024 | pdf |
| [pdf-cpp-templates](./sources/pdf-cpp-templates.md) | C++ Templates 2nd Edition：模板权威指南（范德沃尔德/约祖蒂斯/格雷戈）| 2017 | pdf |
| [pdf-cpp-nginx-module](./sources/pdf-cpp-nginx-module.md) | Nginx模块开发指南：C++11 + Boost 扩展Nginx | 2015 | pdf |
| [pdf-crypto-books](./sources/pdf-crypto-books.md) | [DEPRECATED → pdf-security-crypto-books] OpenSSL Cookbook + 图解密码技术 | 2024 | pdf |
| [pdf-cpp-modern-books](./sources/pdf-cpp-modern-books.md) | Modern C++ 合集 6册：C++20/23、Professional C++、21st Century C++、Modern C、C++17、Large-Scale C++ | 2024 | pdf |
| [pdf-cpp-templates-books](./sources/pdf-cpp-templates-books.md) | C++ Templates 合集 3册：完整指南 + 模板元编程实战 | 2023 | pdf |
| [pdf-cpp-perf-memory](./sources/pdf-cpp-perf-memory.md) | C++ 性能与内存管理 4册：内存管理高级指南、性能优化指南、Cache 内存 | 2025 | pdf |
| [pdf-cpp-concurrency](./sources/pdf-cpp-concurrency.md) | C++ 并发编程 2册：Concurrency with Modern C++ + C++ Concurrency in Action | 2023 | pdf |
| [pdf-cpp-perf-books](./sources/pdf-cpp-perf-books.md) | C++性能优化与架构2册：Optimized C++ (string/algorithm/memory优化) + Large-Scale C++ Software Design (物理设计/组件/层级) | 2016-2019 | pdf |
| [pdf-c-language](./sources/pdf-c-language.md) | C 语言编程 2册：K&R C 第2版 + C in a Nutshell 第2版 | 2015 | pdf |
| [pdf-the-linux-programming-interface](./sources/pdf-the-linux-programming-interface.md) | TLPI (Michael Kerrisk, 1556页)：Linux/UNIX系统编程百科，500+系统调用，64章节覆盖进程/线程/内存/IPC/网络 | 2026-05 | pdf |
| [pdf-unix环境高级编程第三版](./library.md#ref-75) | APUE 第三版 (Stevens & Rago, 822页)：UNIX环境高级编程，POSIX标准系统编程经典（扫描版） | 2026-05 | pdf |
| [pdf-computer-systems-programmers-perspective](./sources/pdf-computer-systems-programmers-perspective.md) | CS:APP (Bryant & O'Hallaron, 1078页)：计算机系统程序员视角，机器码/缓存/虚拟内存/链接/并发，CMU 15-213 教材 | 2026-05 | pdf |
| [pdf-linux-sysprog](./sources/pdf-linux-sysprog.md) | Linux系统编程4册：TLPI+APUE+Unix工具+CSAPP深入理解计算机系统 | 2026-05 | pdf |
| [pdf-linux-kernel-books](./sources/pdf-linux-kernel-books.md) | Linux内核2册：深入理解Linux内核(架构)+Linux内核0.12完全注释 | 2026-05 | pdf |
| [pdf-linux-net-server](./sources/pdf-linux-net-server.md) | Linux网络/服务端3册：高性能服务器+muduo多线程编程+LwIP协议栈源码 | 2026-05 | pdf |
| [pdf-concurrency-perf](./sources/pdf-concurrency-perf.md) | 并发与并行编程2册：OSTEP线程锁+perfbook(Paul McKenney RCU/无锁同步) | 2026-05 | pdf |
| [pdf-design-patterns-cpp](./sources/pdf-design-patterns-cpp.md) | GoF 23种设计模式精解附C++实现源码 | 2026-05 | pdf |
| [pdf-ds-cpp](./sources/pdf-ds-cpp.md) | 数据结构C++语言版(第3版·清华大学邓俊辉)：向量/树/图/排序/串匹配 | 2026-05 | pdf |
| [pdf-rust-intro](./sources/pdf-rust-intro.md) | Rust 合集 3册：入门指北 + Programming Rust 2nd Ed + Rust 编程语言（官方中文版）| 2024 | pdf |
| [pdf-af-xdp-quic](./sources/pdf-af-xdp-quic.md) | B站 AF_XDP with QUIC 实践：QUIC网关性能优化 | 2024 | pdf |
| [pdf-someip-docs](./sources/pdf-someip-docs.md) | SOME/IP & vSOME/IP 技术文档6篇：CommonAPI/Franca/SD/Endpoints | 2024 | pdf |
| [notes-ccpp](./sources/notes-ccpp.md) | C/C++ 技术笔记：序列化、智能指针深度分析、堆栈对象创建策略、移动语义 | 2026-05 | github |
| [cpp-modern-skills](./sources/cpp-modern-skills.md) | Modern C++ Skills (C++17+Master): 26 skills covering ownership, templates, type-driven design, error handling, concurrency, DDD, performance, ecosystem, lifecycle | 2026-05 | github |
| [notes-datastructure](./sources/notes-datastructure.md) | 数据结构与算法：复杂度分析、线性结构、排序、DP、递归、哈希表、树与图（21章节+真题训练） | 2026-05 | github |
| [notes-design-patterns](./sources/notes-design-patterns.md) | 设计模式：SOLID原则、创建型5种、结构型7种、行为型11种共23种设计模式 | 2026-05 | github |
| [notes-interview](./sources/notes-interview.md) | 面试准备：方法论、问题解决模式、系统设计基础、NP完全性、位操作、进阶数据结构 | 2026-05 | github |
| [notes-midware](./sources/notes-midware.md) | 中间件：DoIP协议（ISO 13400）、SOME/IP服务通信、vSOME/IP开源实现 | 2026-05 | github |
| [notes-security](./sources/notes-security.md) | 安全工具：Masscan高速端口扫描、Falco K8s运行时安全、Snort 3 NIDS架构分析 | 2026-05 | github |
| [workflow-engine](./sources/workflow-engine.md) | Sogou Workflow C++ 异步引擎：架构核心17篇+教程18篇，13种协议支持 | 2026-05 | github |
| [notes-sys](./sources/notes-sys.md) | 系统编程：TTY/Shell/Console体系、ELF文件格式、Linux IPC、单例模式 | 2026-05 | github |
| [pdf-algo-ds-books](./sources/pdf-algo-ds-books.md) | 算法与数据结构7册：Sedgewick图算法、TAOCP Vol.1、邓俊辉数据结构、基础集合论 | 2026-05 | pdf |
| [pdf-interview-books](./sources/pdf-interview-books.md) | 编程面试2册：Cracking the Coding Interview 6th + EPI | 2026-05 | pdf |
| [pdf-algorithms-books](./sources/pdf-algorithms-books.md) | 算法与面试书籍合集8册：Sedgewick算法+图算法卷、Goodrich DS&A 2nd+3rd、Knuth TAOCP、石田算法书、CTCI 6th、EPI | 2026-05 | pdf |
| [pdf-epi-python](./sources/pdf-epi-python.md) | Python编程面试书：DS&A (数组/链表/树/图/哈希)、设计问题、OOD、Python 3实现 | 2017 | pdf |
| [pdf-security-crypto-books](./sources/pdf-security-crypto-books.md) | 安全与密码学6册：Bulletproof TLS/PKI、mbedtls、TrustZone/OP-TEE、商用密码考核 | 2026-05 | pdf |
| [pdf-security-crypto-books-updated](./sources/pdf-security-crypto-books-updated.md) | 安全与密码学更新3册：mbedtls开发实战、OpenSSL攻略、Bulletproof TLS/PKI | 2026-05 | pdf |
| [pdf-security-papers-ebpf](./sources/pdf-security-papers-ebpf.md) | eBPF安全论文3篇：Rootkit攻防(2024)、Apple Falco运行时检测(2021)、Google KRSI审计 | 2021-2024 | pdf |
|  | Isovalent O'Reilly报告：eBPF Four Golden Signals云原生安全可观测性(Cilium/Hubble) | 2022 | pdf |
| [pdf-sabpf-container-audit](./sources/pdf-sabpf-container-audit.md) | saBPF SoCC 2021论文：eBPF容器级LSM审计，零内核修改，provenance追踪 | 2021 | pdf |
| [pdf-arm-architecture](./sources/pdf-arm-architecture.md) | ARM体系结构4册：Armv8/Armv9参考手册、Cortex-A9 TRM、量化研究方法 | 2026-05 | pdf |
| [pdf-misc-books](./sources/pdf-misc-books.md) | 杂项3册：人月神话、非线性动力学与混沌、偏微分方程 | 2026-05 | pdf |
| [pdf-remaining-books](./sources/pdf-remaining-books.md) | 剩余书籍汇总 Batch O（38册）：C基础/嵌入式/ARM/Rust/数学/软件工程/其他 | 2026-05 | pdf |
| [pdf-security-crypto-books-updated](./sources/pdf-security-crypto-books-updated.md) | 安全与密码学更新3册：mbedtls开发实战、OpenSSL攻略、Bulletproof TLS/PKI | 2026-05 | pdf |
| [pdf-cpp-bjarne-40years](./sources/pdf-cpp-bjarne-40years.md) | Bjarne Stroustrup C++ 40年演讲：成功因素/AI时代定位/C++26方向 | 2026-05 | pdf |
| [pdf-mlir-fuzzing](./sources/pdf-mlir-fuzzing.md) | MLIR编译器模糊测试：覆盖率引导fuzzing发现pass间/跨dialect bug | 2026-05 | pdf |
| [pdf-ai-compiler-stack](./sources/pdf-ai-compiler-stack.md) | AI编译器软件栈：SigInfer推理引擎/国产卡CUDA兼容/AI编译器自动生成 | 2026-05 | pdf |
| [pdf-xllm-inference](./sources/pdf-xllm-inference.md) | xLLM大模型推理引擎C++实现：PD/EPD分离/电商场景/DAG调度/KVCache优化 | 2026-05 | pdf |
| [pdf-riscv-ai-compiler](./sources/pdf-riscv-ai-compiler.md) | RISC-V大模型推理AI编译器：软硬件协同/V扩展/代价模型/自动调优 | 2026-05 | pdf |
| [pdf-rtp-llm](./sources/pdf-rtp-llm.md) | RTP-LLM阿里推理引擎：MoE专家模型/投机采样/分布式架构/未来展望 | 2026-05 | pdf |
| [pdf-mooncake](./sources/pdf-mooncake.md) | Mooncake解耦式LLM推理：KVCache Pool分层/以存换算/vLLM兼容 | 2026-05 | pdf |
| [pdf-flagscale](./sources/pdf-flagscale.md) | FlagScale训练推理框架：FlagCX统一通信/FlagOS跨AI芯片生态 | 2026-05 | pdf |
| [pdf-llm-edge-storage](./sources/pdf-llm-edge-storage.md) | 端侧大模型部署：AIOS架构/存储挑战/分层KVCache/计算存储融合 | 2026-05 | pdf |
| [pdf-book-modern-cpp](./sources/pdf-book-modern-cpp.md) | The Book of Modern C++ 第二版：1053页多人合著C++20/23高级主题 | 2024 | pdf |
| [pdf-trustzone-optee](./sources/pdf-trustzone-optee.md) | TrustZone与OP-TEE技术详解：786页ARM硬件安全扩展权威著作 | 2018 | pdf |
| [pdf-commercial-crypto-assessment](./sources/pdf-commercial-crypto-assessment.md) | 商用密码评估考核题：622页SM算法/密评流程/等级保护2.0 | 2023 | pdf |
| [pdf-openssl-cookbook](./sources/pdf-openssl-cookbook.md) | OpenSSL Cookbook中文版：72页密钥生成/证书管理/SSL测试/漏洞检测 | 2015 | pdf |
| [pdf-ebpf-technical-practice](./sources/pdf-ebpf-technical-practice.md) | eBPF技术实践v2（龙蜥社区）：100页开发流程/工具链/应用场景 | 2023 | pdf |
| [pdf-ebpf-basics](./sources/pdf-ebpf-basics.md) | eBPF基础：80页入门/CO-RE/BTF/Maps/Pinning机制/11个64位寄存器 | 2023 | pdf |
| [pdf-计算机体系结构量化研究方法第五版中文版](./library.md#ref-77) | H&P计算机体系结构量化研究方法（第五版）：612页体系结构圣经 | 2017 | pdf |
| [pdf-onedrive-batch1](./sources/pdf-onedrive-batch1.md) | OneDrive Batch P (5 PDFs): OS concepts + C++ concurrency/high-performance/templates-v2 | 2026-05 | pdf |
| [notes-android](./sources/notes-android.md) | Android Treble 架构笔记（15篇）：HIDL/VNDK/VINTF/Stable-AIDL/HAL类型/模块化系统 | 2026-05 | github |
| [notes-network-traffic-analysis](./sources/notes-network-traffic-analysis.md) | 网络流量分析文献综述（62篇论文）：IDS/加密流量/DL方法/eBPF实时检测 | 2026-05 | github |
| [notes-ccpp-concurrency](./sources/notes-ccpp-concurrency.md) | C++ 并发编程实战：MPMC无锁队列/内存序/future-promise/async/yield | 2026-05 | github |
| [notes-kernel-handson](./sources/notes-kernel-handson.md) | Linux Kernel 动手实验：Rust RISC-V裸机管理程序 + C 1000行OS | 2026-05 | github |
| [bookmark-archbase](./sources/bookmark-archbase.md) | 计算机体系结构基础（龙芯第3版）：ISA/流水线/存储层次/多核/总线/启动/性能评价 | 2026-05 | bookmark |
| [bookmark-leveldb-handbook](./sources/bookmark-leveldb-handbook.md) | LevelDB Handbook中文版：LSM-tree/日志/MemTable/SSTable/缓存/布隆过滤器/Compaction/版本控制 | 2026-05 | bookmark |
| [bookmark-hypervisor-rust](./sources/bookmark-hypervisor-rust.md) | You Are The BIOS Now: Rust+KVM Type-II hypervisor，VCPU/内存映射/x86模式切换/VMExit | 2026-05 | bookmark |
| [bookmark-compiler-from-scratch](./sources/bookmark-compiler-from-scratch.md) | Build a Compiler from Scratch: Pylite→x86汇编，Lexer/Parser/语义分析/IR/优化/代码生成 | 2026-05 | bookmark |
| [bookmark-sdn-guide](./sources/bookmark-sdn-guide.md) | feiskyer SDN实践指南：TC/eBPF/XDP/OpenFlow/P4/OVS/DPDK/容器网络/SD-WAN | 2026-05 | bookmark |
| [bookmark-thebyte](./sources/bookmark-thebyte.md) | 深入高可用系统原理与设计：云原生/容器/K8s/负载均衡/Paxos/Raft/Service Mesh | 2026-05 | bookmark |
| [abseil-fast-hints](./library.md#ref-1) | abseil 官方 C++ Performance Hints：8 章 (Estimation/Measurement/Algorithmic/Memory/Allocations/Code-size/Parallelization/absl containers) + absl::* 容器实战 | 2026-06 | web |
| [web-totw-001-string-view](./library.md#ref-115) (代表) | abseil C++ Tips of the Week 系列 83 篇: C++ 性能/string/move/lifetime/span/optional/unique_ptr/StatusOr/StrCat/StrFormat/constexpr/flag/namespace/SFINAE/initializer/overload 实战 (索引页 https://abseil.io/tips/) | 2012-2022 | web |
| [web-totw-001-string-view](./library.md#ref-115) (代表) | abseil C++ Tips of the Week 系列 83 篇: C++ 性能/string/move/lifetime/span/optional/unique_ptr/StatusOr/StrCat/StrFormat/constexpr/flag/namespace/SFINAE/initializer/overload 实战 (索引页 https://abseil.io/tips/) | 2012-2022 | web |

---

## Synthesis

| 主题 | 描述 | 日期 |
|------|------|------|
| [topic-os-fundamentals](./synthesis/topic-os-fundamentals.md) | 操作系统基础综合：进程/线程、内存管理、文件系统、网络、并发 | 2026-05 |
| [topic-network-fundamentals](./synthesis/topic-network-fundamentals.md) | 计算机网络基础综合：TCP/IP 五层模型、Socket 编程、HTTP 缓存、安全 | 2026-05 |

---
