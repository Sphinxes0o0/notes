---
type: index
tags: [cpp, modern-cpp, stl]
created: 2026-05-22
---

# Modern C++ & STL

> C++11/14/17/20 features and the standard template library

## Modern C++ Features

| Entity | Description | Tags |
|--------|-------------|------|
| [[entities/cpp/move-semantics]] | Move semantics: rvalue references, std::move, std::forward, value categories | cpp, modern-cpp |
| [[entities/cpp/smart-pointers]] | Smart pointers: shared_ptr, unique_ptr, weak_ptr | cpp, modern-cpp |
| [[entities/cpp/lambda-expressions]] | Lambda expressions: capture, mutable, generic lambdas | cpp, modern-cpp |
| [[entities/cpp/auto-type-deduction]] | Type deduction: auto, decltype, decltype(auto) | cpp, modern-cpp |
| [[entities/cpp/constexpr]] | constexpr: compile-time evaluation, C++11/14/17/20 | cpp, modern-cpp |
| [[entities/cpp/raii]] | RAII: automatic resource management via constructor/destructor | cpp, modern-cpp |
| [[entities/cpp/concurrency]] | Concurrency: std::thread, mutex, atomic, future | cpp, modern-cpp |
| [[entities/cpp/variadic-templates]] | Variadic templates: parameter pack expansion, sizeof..., fold expressions | cpp, modern-cpp |
| [[entities/cpp/if-constexpr]] | if constexpr: compile-time branching, compile-time polymorphism | cpp, modern-cpp |
| [[entities/cpp/cpp20-features]] | C++20: Concepts, Modules, Coroutines, Ranges | cpp, modern-cpp, cpp20 |

## STL Components

| Entity | Description | Tags |
|--------|-------------|------|
| [[entities/cpp/cpp-stl-containers]] | Containers: vector/deque/list/set/map, unordered containers | cpp, stl |
| [[entities/cpp/cpp-stl-algorithms]] | Algorithms: sort/find/remove/transform, iterator配合 | cpp, stl |
| [[entities/cpp/cpp-stl-iterators]] | Iterators: categories, invalidation rules, adaptors | cpp, stl |
| [[entities/cpp/cpp-stl-functors]] | Function objects: functors, lambdas, function adaptors | cpp, stl |
| [[entities/cpp/cpp-stl-string]] | String: string implementation, string_view, efficient operations | cpp, stl |
| [[entities/cpp/cpp-stl-allocators]] | Allocators: memory management, custom allocators, allocator_traits | cpp, stl |

## Additional Topics

| Entity | Description | Tags |
|--------|-------------|------|
| [[entities/cpp/cpp-serialization]] | Serialization: JSON/XML/Protobuf/Boost/MessagePack, format comparison, versioning, security | cpp, serialization |
| [[entities/cpp/cpp-object-lifetime]] | Object lifetime control: restricting allocation to heap or stack via access control | cpp, object-lifetime |
| [[entities/cpp/cpp-reflection]] | C++26 compile-time reflection: `^^`, `[: :]` splice, `std::meta::info`, meta functions | cpp, cpp26, reflection |
| [[entities/cpp/cpp-safety]] | Safety-first C++: defense-in-depth (sandbox/harden/detect/prevent), C++26 Contracts | cpp, safety, security |
| [[entities/cpp/cpp-perf-optimization]] | CPU cache optimization, SIMD, branch prediction, profiling tools (perf/eBPF/IPT) | cpp, performance |
| [[entities/cpp/cpp-llm-inference]] | C++ for LLM inference: PD/EPD separation, KV Cache pooling, xLLM architecture | cpp, llm, ai |
| [[entities/cpp/cpp-recsys-optimization]] | C++ for recommendation training: RecIS, Four Walls (Python/CPU/Memory/Compute), GPU HashTable | cpp, recsys, performance |
| [[entities/cpp/cpp-templates]] | C++ Templates: metaprogramming, specialization, SFINAE, CRTP, variadic templates, fold expressions | cpp, templates, metaprogramming |
| [[entities/cpp/cpp-concurrency-action]] | C++ Concurrency in Action (Williams 2nd Ed): std::thread/mutex/atomic, lock-free data structures, C++17 parallel algorithms | cpp, concurrency |
| [[entities/cpp/cpp-high-performance]] | C++ High Performance (Andrist & Sehr 2nd Ed): zero-cost abstractions, memory management, ranges/views, templates | cpp, performance |
| [[entities/cpp/cpp-templates-v2]] | C++ Templates 2nd Ed (Vandevoorde/Josuttis/Gregor): 823pp template complete guide, concepts, sfinae, variadic, move semantics | cpp, templates, metaprogramming |
| [[entities/cpp/cpp-memory-management]] | C++ 内存管理：智能指针、RAII、自定义分配器、缓存优化、内存池 | cpp, memory-management |
| [[entities/cpp/cpp-memory-model]] | C/C++ Memory Model：Sequential Consistency、Acquire/Release、memory_order、Memory Barriers | cpp, c, concurrency, memory-model, atomics |
| [[entities/c/c-language]] | C Language：C89/C99/C11标准、指针、数组、结构体、malloc/free、函数、头文件 | c, programming-language, systems-programming |
| [[entities/cpp/large-scale-cpp]] | Large-Scale C++ Software Design：物理设计、组件、层级、依赖管理 | cpp, architecture, physical-design |

## Sources

| Source | Description | Date |
|--------|-------------|------|
| [[sources/pdf-cpp-ai-inference]] | AI/ML inference: Mooncake, RTP-LLM, DeepSeek, LazyLLM, FlagScale, on-device LLM, RecIS | 2025-12 |
| [[sources/pdf-cpp-safety-standards]] | C++ safety & standards: Bjarne@40, Michael AI stack, David AI code risks | 2025-12 |
| [[sources/pdf-cpp-compiler-toolchain]] | Compiler/toolchain: MLIR fuzzing, RISC-V AI compiler, FlagOS compiler, heterogeneous architecture | 2025-12 |
| [[sources/pdf-cpp-perf-engineering]] | Performance engineering: kernel bypass, Bcache Btree, distributed caching, RDMA transfer, crash diagnosis | 2025-12 |
| [[sources/pdf-cpp-engineering-practices]] | Engineering practices: AI coding (Baidu/Meituan), testing, maturity model, Xiaomi Vela, CLI tools, object lifetime, robotics build | 2025-12 |
| [[sources/pdf-cpp-templates]] | C++ Templates 2nd Ed: Vandevoorde, Josuttis, Gregor — metaprogramming, SFINAE, CRTP, specialization | 2017 |
| [[sources/pdf-cpp-templates-books]] | C++ Templates 合集 3册：完整指南 + 模板元编程实战 | 2023 |
| [[sources/pdf-cpp-modern-books]] | Modern C++ 合集 6册：C++20/23、Professional C++、21st Century C++、C++17、Large-Scale C++ | 2024 |
| [[sources/pdf-cpp-perf-memory]] | C++ 性能与内存管理 4册：内存管理高级指南、性能优化、Cache 内存 | 2025 |
| [[sources/abseil-fast-hints]] | abseil 官方 C++ Performance Hints：8 章 (Estimation/Measurement/Algorithmic/Memory/Allocations/Code-size/Parallelization/absl containers) + absl::* 容器实战 | 2026-06 |
| Abseil C++ Tips of the Week | 下方按主题列出 83 篇笔记，编号沿用原系列。 | #1–234 |
| [[sources/pdf-cpp-concurrency]] | C++ 并发编程 2册：Concurrency with Modern C++ + C++ Concurrency in Action | 2023 |
| [[sources/pdf-cpp-nginx-module]] | Nginx module dev with C++11 + Boost: Luó Jiànfēng — module architecture, HTTP/stream, Boost integration | 2015 |
| [[sources/pdf-crypto-books]] | OpenSSL Cookbook + Illustrated Cryptography 3rd Ed: key management, TLS testing, crypto basics | 2024 |

## Abseil C++ Tips of the Week

### 字符串

- 视图与字面量：[[sources/web-totw-001-string-view|#1 string_view]]、[[sources/web-totw-005-disappearing-act|#5 临时对象消失]]、[[sources/web-totw-064-raw-string-literals|#64 原始字符串]]。
- 拆分与拼接：[[sources/web-totw-003-string-concatenation-and-operator-vs-strcat|#3 StrCat]]、[[sources/web-totw-010-splitting-strings-not-hairs|#10 拆分字符串]]、[[sources/web-totw-036-new-join-api|#36 Join]]、[[sources/web-totw-059-joining-tuples|#59 拼接元组]]。
- 格式化：[[sources/web-totw-018-string-formatting-with-substitute|#18 Substitute]]、[[sources/web-totw-124-absl-strformat|#124 StrFormat]]、[[sources/web-totw-215-stringifying-custom-types-with-abslstringify|#215 AbslStringify]]。

### 所有权与生命周期

- 拷贝与移动：[[sources/web-totw-024-copies-abbrv|#24 拷贝]]、[[sources/web-totw-077-temporaries-moves-and-copies|#77 临时对象与移动]]、[[sources/web-totw-117-copy-elision-and-pass-by-value|#117 拷贝消除与按值传参]]、[[sources/web-totw-166-when-a-copy-is-not-a-copy|#166 何时没有发生拷贝]]。
- 引用安全：[[sources/web-totw-101-return-values-references-and-lifetimes|#101 返回值与引用]]、[[sources/web-totw-107-reference-lifetime-extension|#107 生命周期延长]]、[[sources/web-totw-116-keeping-references-on-arguments|#116 保存参数引用]]、[[sources/web-totw-149-object-lifetimes-vs-delete|#149 对象生命周期与 delete]]、[[sources/web-totw-180-avoiding-dangling-references|#180 避免悬空引用]]。
- 智能指针：[[sources/web-totw-055-name-counting-and-unique-ptr|#55 unique_ptr 所有权]]、[[sources/web-totw-123-absl-optional-and-std-unique-ptr|#123 optional 与 unique_ptr]]、[[sources/web-totw-126-make-unique-is-the-new-new|#126 make_unique]]、[[sources/web-totw-134-make-unique-and-private-constructors|#134 私有构造函数]]、[[sources/web-totw-187-std-unique-ptr-must-be-moved|#187 移动 unique_ptr]]、[[sources/web-totw-188-be-careful-with-smart-pointer-function-parameters|#188 智能指针参数]]。

### 初始化与类型设计

- 构造：[[sources/web-totw-042-prefer-factory-functions-to-initializer-methods|#42 工厂函数]]、[[sources/web-totw-061-default-member-initializers|#61 成员默认值]]、[[sources/web-totw-074-delegating-and-inheriting-constructors|#74 委托与继承构造]]、[[sources/web-totw-142-multi-parameter-constructors-and-explicit|#142 多参数构造与 explicit]]。
- 初始化：[[sources/web-totw-088-initialization-and|#88 初始化语法]]、[[sources/web-totw-146-default-vs-value-initialization|#146 默认初始化与值初始化]]、[[sources/web-totw-172-designated-initializers|#172 指定初始化]]、[[sources/web-totw-182-initialize-your-ints|#182 整数初始化]]。
- 成员函数：[[sources/web-totw-131-special-member-functions-and-default|#131 特殊成员与 default]]、[[sources/web-totw-143-c-11-deleted-functions-delete|#143 删除函数]]、[[sources/web-totw-177-assignability-vs-data-member-types|#177 可赋值性]]。
- 类型与转换：[[sources/web-totw-086-enumerating-with-class|#86 enum class]]、[[sources/web-totw-141-beware-implicit-conversions-to-bool|#141 隐式布尔转换]]、[[sources/web-totw-198-tag-types|#198 标签类型]]。

### 函数接口与错误处理

- 参数：[[sources/web-totw-093-using-absl-span|#93 Span]]、[[sources/web-totw-094-callsite-readability-and-bool-parameters|#94 布尔参数的可读性]]、[[sources/web-totw-109-meaningful-const-in-function-declarations|#109 函数声明中的 const]]、[[sources/web-totw-163-passing-std-optional-parameters|#163 optional 参数]]、[[sources/web-totw-173-wrapping-arguments-in-option-structs|#173 选项结构体]]、[[sources/web-totw-234-pass-by-value-by-pointer-or-by-reference|#234 值、指针与引用]]。
- 返回值：[[sources/web-totw-011-return-policy|#11 返回策略]]、[[sources/web-totw-120-return-values-are-untouchable|#120 返回值的使用]]、[[sources/web-totw-176-prefer-return-values-to-output-parameters|#176 返回值与输出参数]]。
- 错误处理：[[sources/web-totw-076-use-absl-status|#76 Status]]、[[sources/web-totw-171-avoid-sentinel-values|#171 避免哨兵值]]、[[sources/web-totw-181-accessing-the-value-of-a-statusor-lt-t-gt|#181 读取 StatusOr]]。

### 容器与算法

- 插入与边界：[[sources/web-totw-065-putting-things-in-their-place|#65 原位构造]]、[[sources/web-totw-112-emplace-vs-push-back|#112 emplace 与 push_back]]、[[sources/web-totw-224-avoid-vector-at|#224 vector::at]]、[[sources/web-totw-227-be-careful-with-empty-containers-and-unsigned-arit|#227 空容器与无符号运算]]。
- 查找与哈希：[[sources/web-totw-136-unordered-containers|#136 无序容器]]、[[sources/web-totw-144-heterogeneous-lookup-in-associative-containers|#144 异构查找]]、[[sources/web-totw-152-abslhashvalue-and-you|#152 AbslHashValue]]、[[sources/web-totw-158-abseil-associative-containers-and-contains|#158 contains]]、[[sources/web-totw-231-between-here-and-there-some-minor-overlooked-algor|#231 容易忽略的算法]]。

### 名称查找与重载

- 命名空间：[[sources/web-totw-049-argument-dependent-lookup|#49 ADL]]、[[sources/web-totw-119-using-declarations-and-namespace-aliases|#119 using 声明与别名]]、[[sources/web-totw-130-namespace-naming|#130 命名]]、[[sources/web-totw-153-don-t-use-using-directives|#153 using 指令]]、[[sources/web-totw-186-prefer-to-put-functions-in-the-unnamed-namespace|#186 匿名命名空间]]。
- 接口扩展：[[sources/web-totw-099-nonmember-interface-etiquette|#99 非成员接口]]、[[sources/web-totw-108-avoid-std-bind|#108 std::bind]]、[[sources/web-totw-148-overload-sets|#148 重载集合]]、[[sources/web-totw-218-designing-extension-points-with-ftadle|#218 FTADLE 扩展点]]、[[sources/web-totw-229-ranked-overloads-for-template-metaprogramming|#229 重载优先级]]。

### 代码维护与测试

- 变量与常量：[[sources/web-totw-140-constants-safe-idioms|#140 常量写法]]、[[sources/web-totw-161-good-locals-and-bad-locals|#161 局部变量]]、[[sources/web-totw-168-inline-variables|#168 内联变量]]、[[sources/web-totw-175-changes-to-literal-constants-in-c-14-and-c-17|#175 字面量变化]]、[[sources/web-totw-232-when-to-use-auto-for-variable-declarations|#232 auto]]。
- 控制流与并发：[[sources/web-totw-147-use-exhaustive-switch-statements-responsibly|#147 穷举 switch]]、[[sources/web-totw-165-if-and-switch-statements-with-initializers|#165 带初始化的分支]]、[[sources/web-totw-197-reader-locks-should-be-rare|#197 读锁]]。
- 配置与测试：[[sources/web-totw-045-avoid-flags-especially-in-library-code|#45 库中的配置标志]]、[[sources/web-totw-090-retired-flags|#90 弃用标志]]、[[sources/web-totw-103-flags-are-globals|#103 标志与全局状态]]、[[sources/web-totw-122-test-fixtures-clarity-and-dataflow|#122 测试夹具]]、[[sources/web-totw-135-test-the-contract-not-the-implementation|#135 测试契约]]。

## Cross-References

- [[design-patterns-index]] — RAII and smart pointers encode creational patterns in C++; modern C++ idioms embody SOLID
- [[interview-index]] — Modern C++ features (move semantics, constexpr, concurrency) are key interview topics
- [[sys-prog-index]] — [[entities/cpp]] and C/C++ language fundamentals underpin all system programming work
- [[entities/ai-mlir-compilation]] — AI compilation and MLIR infrastructure for model optimization
- [[entities/risc-v-ai-ecosystem]] — RISC-V open ISA + AI software ecosystem
- [[entities/kernel-bypass-dpdk]] — Kernel bypass techniques for high-speed networking
