---
title: "Modern C++ & STL"
description: "Modern C++ & STL：技术要点与相关资料。"
type: index
tags: [cpp, modern-cpp, stl]
created: 2026-05-22
---

# Modern C++ & STL

> C++11/14/17/20 features and the standard template library

## Modern C++ Features

| Entity | Description | Tags |
|--------|-------------|------|
| [move-semantics](../../ccpp/reference/cpp/move-semantics.md) | Move semantics: rvalue references, std::move, std::forward, value categories | cpp, modern-cpp |
| [smart-pointers](../../ccpp/reference/cpp/smart-pointers.md) | Smart pointers: shared_ptr, unique_ptr, weak_ptr | cpp, modern-cpp |
| [lambda-expressions](../../ccpp/reference/cpp/lambda-expressions.md) | Lambda expressions: capture, mutable, generic lambdas | cpp, modern-cpp |
| [auto-type-deduction](../../ccpp/reference/cpp/auto-type-deduction.md) | Type deduction: auto, decltype, decltype(auto) | cpp, modern-cpp |
| [constexpr](../../ccpp/reference/cpp/constexpr.md) | constexpr: compile-time evaluation, C++11/14/17/20 | cpp, modern-cpp |
| [raii](../../ccpp/reference/cpp/raii.md) | RAII: automatic resource management via constructor/destructor | cpp, modern-cpp |
| [concurrency](../../ccpp/reference/cpp/concurrency.md) | Concurrency: std::thread, mutex, atomic, future | cpp, modern-cpp |
| [variadic-templates](../../ccpp/reference/cpp/variadic-templates.md) | Variadic templates: parameter pack expansion, sizeof..., fold expressions | cpp, modern-cpp |
| [if-constexpr](../../ccpp/reference/cpp/if-constexpr.md) | if constexpr: compile-time branching, compile-time polymorphism | cpp, modern-cpp |
| [cpp20-features](../../ccpp/reference/cpp/cpp20-features.md) | C++20: Concepts, Modules, Coroutines, Ranges | cpp, modern-cpp, cpp20 |

## STL Components

| Entity | Description | Tags |
|--------|-------------|------|
| [cpp-stl-containers](../../ccpp/reference/cpp/cpp-stl-containers.md) | Containers: vector/deque/list/set/map, unordered containers | cpp, stl |
| [cpp-stl-algorithms](../../ccpp/reference/cpp/cpp-stl-algorithms.md) | Algorithms: sort/find/remove/transform, iterator配合 | cpp, stl |
| [cpp-stl-iterators](../../ccpp/reference/cpp/cpp-stl-iterators.md) | Iterators: categories, invalidation rules, adaptors | cpp, stl |
| [cpp-stl-functors](../../ccpp/reference/cpp/cpp-stl-functors.md) | Function objects: functors, lambdas, function adaptors | cpp, stl |
| [cpp-stl-string](../../ccpp/reference/cpp/cpp-stl-string.md) | String: string implementation, string_view, efficient operations | cpp, stl |
| [cpp-stl-allocators](../../ccpp/reference/cpp/cpp-stl-allocators.md) | Allocators: memory management, custom allocators, allocator_traits | cpp, stl |

## Additional Topics

| Entity | Description | Tags |
|--------|-------------|------|
| [cpp-serialization](../../ccpp/reference/cpp/cpp-serialization.md) | Serialization: JSON/XML/Protobuf/Boost/MessagePack, format comparison, versioning, security | cpp, serialization |
| [cpp-object-lifetime](../../ccpp/reference/cpp/cpp-object-lifetime.md) | Object lifetime control: restricting allocation to heap or stack via access control | cpp, object-lifetime |
| [cpp-reflection](../../ccpp/reference/cpp/cpp-reflection.md) | C++26 compile-time reflection: `^^`, `[: :]` splice, `std::meta::info`, meta functions | cpp, cpp26, reflection |
| [cpp-safety](../../ccpp/reference/cpp/cpp-safety.md) | Safety-first C++: defense-in-depth (sandbox/harden/detect/prevent), C++26 Contracts | cpp, safety, security |
| [cpp-perf-optimization](../../ccpp/reference/cpp/cpp-perf-optimization.md) | CPU cache optimization, SIMD, branch prediction, profiling tools (perf/eBPF/IPT) | cpp, performance |
| [cpp-llm-inference](../../ccpp/reference/cpp/cpp-llm-inference.md) | C++ for LLM inference: PD/EPD separation, KV Cache pooling, xLLM architecture | cpp, llm, ai |
| [cpp-recsys-optimization](../../ccpp/reference/cpp/cpp-recsys-optimization.md) | C++ for recommendation training: RecIS, Four Walls (Python/CPU/Memory/Compute), GPU HashTable | cpp, recsys, performance |
| [cpp-templates](../../ccpp/reference/cpp/cpp-templates.md) | C++ Templates: metaprogramming, specialization, SFINAE, CRTP, variadic templates, fold expressions | cpp, templates, metaprogramming |
| [cpp-concurrency-action](../../ccpp/reference/cpp/cpp-concurrency-action.md) | C++ Concurrency in Action (Williams 2nd Ed): std::thread/mutex/atomic, lock-free data structures, C++17 parallel algorithms | cpp, concurrency |
| [cpp-high-performance](../../ccpp/reference/cpp/cpp-high-performance.md) | C++ High Performance (Andrist & Sehr 2nd Ed): zero-cost abstractions, memory management, ranges/views, templates | cpp, performance |
| [cpp-templates-v2](../../ccpp/reference/cpp/cpp-templates-v2.md) | C++ Templates 2nd Ed (Vandevoorde/Josuttis/Gregor): 823pp template complete guide, concepts, sfinae, variadic, move semantics | cpp, templates, metaprogramming |
| [cpp-memory-management](../../ccpp/reference/cpp/cpp-memory-management.md) | C++ 内存管理：智能指针、RAII、自定义分配器、缓存优化、内存池 | cpp, memory-management |
| [cpp-memory-model](../../ccpp/reference/cpp/cpp-memory-model.md) | C/C++ Memory Model：Sequential Consistency、Acquire/Release、memory_order、Memory Barriers | cpp, c, concurrency, memory-model, atomics |
| [c-language](../reference/c/c-language.md) | C Language：C89/C99/C11标准、指针、数组、结构体、malloc/free、函数、头文件 | c, programming-language, systems-programming |
| [large-scale-cpp](../../ccpp/reference/cpp/large-scale-cpp.md) | Large-Scale C++ Software Design：物理设计、组件、层级、依赖管理 | cpp, architecture, physical-design |

## Sources

| Source | Description | Date |
|--------|-------------|------|
| [pdf-cpp-ai-inference](../sources/pdf-cpp-ai-inference.md) | AI/ML inference: Mooncake, RTP-LLM, DeepSeek, LazyLLM, FlagScale, on-device LLM, RecIS | 2025-12 |
| [pdf-cpp-safety-standards](../sources/pdf-cpp-safety-standards.md) | C++ safety & standards: Bjarne@40, Michael AI stack, David AI code risks | 2025-12 |
| [pdf-cpp-compiler-toolchain](../sources/pdf-cpp-compiler-toolchain.md) | Compiler/toolchain: MLIR fuzzing, RISC-V AI compiler, FlagOS compiler, heterogeneous architecture | 2025-12 |
| [pdf-cpp-perf-engineering](../sources/pdf-cpp-perf-engineering.md) | Performance engineering: kernel bypass, Bcache Btree, distributed caching, RDMA transfer, crash diagnosis | 2025-12 |
| [pdf-cpp-engineering-practices](../sources/pdf-cpp-engineering-practices.md) | Engineering practices: AI coding (Baidu/Meituan), testing, maturity model, Xiaomi Vela, CLI tools, object lifetime, robotics build | 2025-12 |
| [pdf-cpp-templates](../sources/pdf-cpp-templates.md) | C++ Templates 2nd Ed: Vandevoorde, Josuttis, Gregor — metaprogramming, SFINAE, CRTP, specialization | 2017 |
| [pdf-cpp-templates-books](../sources/pdf-cpp-templates-books.md) | C++ Templates 合集 3册：完整指南 + 模板元编程实战 | 2023 |
| [pdf-cpp-modern-books](../sources/pdf-cpp-modern-books.md) | Modern C++ 合集 6册：C++20/23、Professional C++、21st Century C++、C++17、Large-Scale C++ | 2024 |
| [pdf-cpp-perf-memory](../sources/pdf-cpp-perf-memory.md) | C++ 性能与内存管理 4册：内存管理高级指南、性能优化、Cache 内存 | 2025 |
| [abseil-fast-hints](../library.md#ref-1) | abseil 官方 C++ Performance Hints：8 章 (Estimation/Measurement/Algorithmic/Memory/Allocations/Code-size/Parallelization/absl containers) + absl::* 容器实战 | 2026-06 |
| Abseil C++ Tips of the Week | 下方按主题列出 83 篇笔记，编号沿用原系列。 | #1–234 |
| [pdf-cpp-concurrency](../sources/pdf-cpp-concurrency.md) | C++ 并发编程 2册：Concurrency with Modern C++ + C++ Concurrency in Action | 2023 |
| [pdf-cpp-nginx-module](../sources/pdf-cpp-nginx-module.md) | Nginx module dev with C++11 + Boost: Luó Jiànfēng — module architecture, HTTP/stream, Boost integration | 2015 |
| [pdf-crypto-books](../sources/pdf-crypto-books.md) | OpenSSL Cookbook + Illustrated Cryptography 3rd Ed: key management, TLS testing, crypto basics | 2024 |

## Abseil C++ Tips of the Week

### 字符串

- 视图与字面量：[#1 string_view](../library.md#ref-115)、[#5 临时对象消失](../library.md#ref-117)、[#64 原始字符串](../library.md#ref-129)。
- 拆分与拼接：[#3 StrCat](../library.md#ref-116)、[#10 拆分字符串](../library.md#ref-118)、[#36 Join](../library.md#ref-122)、[#59 拼接元组](../library.md#ref-127)。
- 格式化：[#18 Substitute](../library.md#ref-120)、[#124 StrFormat](../library.md#ref-152)、[#215 AbslStringify](../library.md#ref-190)。

### 所有权与生命周期

- 拷贝与移动：[#24 拷贝](../library.md#ref-121)、[#77 临时对象与移动](../library.md#ref-133)、[#117 拷贝消除与按值传参](../library.md#ref-147)、[#166 何时没有发生拷贝](../library.md#ref-174)。
- 引用安全：[#101 返回值与引用](../library.md#ref-140)、[#107 生命周期延长](../library.md#ref-142)、[#116 保存参数引用](../library.md#ref-146)、[#149 对象生命周期与 delete](../library.md#ref-167)、[#180 避免悬空引用](../library.md#ref-182)。
- 智能指针：[#55 unique_ptr 所有权](../library.md#ref-126)、[#123 optional 与 unique_ptr](../library.md#ref-151)、[#126 make_unique](../library.md#ref-153)、[#134 私有构造函数](../library.md#ref-156)、[#187 移动 unique_ptr](../library.md#ref-186)、[#188 智能指针参数](../library.md#ref-187)。

### 初始化与类型设计

- 构造：[#42 工厂函数](../library.md#ref-123)、[#61 成员默认值](../library.md#ref-128)、[#74 委托与继承构造](../library.md#ref-131)、[#142 多参数构造与 explicit](../library.md#ref-161)。
- 初始化：[#88 初始化语法](../library.md#ref-135)、[#146 默认初始化与值初始化](../library.md#ref-164)、[#172 指定初始化](../library.md#ref-177)、[#182 整数初始化](../library.md#ref-184)。
- 成员函数：[#131 特殊成员与 default](../library.md#ref-155)、[#143 删除函数](../library.md#ref-162)、[#177 可赋值性](../library.md#ref-181)。
- 类型与转换：[#86 enum class](../library.md#ref-134)、[#141 隐式布尔转换](../library.md#ref-160)、[#198 标签类型](../library.md#ref-189)。

### 函数接口与错误处理

- 参数：[#93 Span](../library.md#ref-137)、[#94 布尔参数的可读性](../library.md#ref-138)、[#109 函数声明中的 const](../library.md#ref-144)、[#163 optional 参数](../library.md#ref-172)、[#173 选项结构体](../library.md#ref-178)、[#234 值、指针与引用](../library.md#ref-197)。
- 返回值：[#11 返回策略](../library.md#ref-119)、[#120 返回值的使用](../library.md#ref-149)、[#176 返回值与输出参数](../library.md#ref-180)。
- 错误处理：[#76 Status](../library.md#ref-132)、[#171 避免哨兵值](../library.md#ref-176)、[#181 读取 StatusOr](../library.md#ref-183)。

### 容器与算法

- 插入与边界：[#65 原位构造](../library.md#ref-130)、[#112 emplace 与 push_back](../library.md#ref-145)、[#224 vector::at](../library.md#ref-192)、[#227 空容器与无符号运算](../library.md#ref-193)。
- 查找与哈希：[#136 无序容器](../library.md#ref-158)、[#144 异构查找](../library.md#ref-163)、[#152 AbslHashValue](../library.md#ref-168)、[#158 contains](../library.md#ref-170)、[#231 容易忽略的算法](../library.md#ref-195)。

### 名称查找与重载

- 命名空间：[#49 ADL](../library.md#ref-125)、[#119 using 声明与别名](../library.md#ref-148)、[#130 命名](../library.md#ref-154)、[#153 using 指令](../library.md#ref-169)、[#186 匿名命名空间](../library.md#ref-185)。
- 接口扩展：[#99 非成员接口](../library.md#ref-139)、[#108 std::bind](../library.md#ref-143)、[#148 重载集合](../library.md#ref-166)、[#218 FTADLE 扩展点](../library.md#ref-191)、[#229 重载优先级](../library.md#ref-194)。

### 代码维护与测试

- 变量与常量：[#140 常量写法](../library.md#ref-159)、[#161 局部变量](../library.md#ref-171)、[#168 内联变量](../library.md#ref-175)、[#175 字面量变化](../library.md#ref-179)、[#232 auto](../library.md#ref-196)。
- 控制流与并发：[#147 穷举 switch](../library.md#ref-165)、[#165 带初始化的分支](../library.md#ref-173)、[#197 读锁](../library.md#ref-188)。
- 配置与测试：[#45 库中的配置标志](../library.md#ref-124)、[#90 弃用标志](../library.md#ref-136)、[#103 标志与全局状态](../library.md#ref-141)、[#122 测试夹具](../library.md#ref-150)、[#135 测试契约](../library.md#ref-157)。

## Cross-References

- [design-patterns-index](./design-patterns.md) — RAII and smart pointers encode creational patterns in C++; modern C++ idioms embody SOLID
- [interview-index](./interview.md) — Modern C++ features (move semantics, constexpr, concurrency) are key interview topics
- [sys-prog-index](./sys-prog.md) — [cpp](../reference/cpp.md) and C/C++ language fundamentals underpin all system programming work
- [ai-mlir-compilation](../reference/ai-mlir-compilation.md) — AI compilation and MLIR infrastructure for model optimization
- [risc-v-ai-ecosystem](../reference/risc-v-ai-ecosystem.md) — RISC-V open ISA + AI software ecosystem
- [kernel-bypass-dpdk](../reference/kernel-bypass-dpdk.md) — Kernel bypass techniques for high-speed networking
