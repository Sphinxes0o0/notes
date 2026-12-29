---
title: "Linux System Programming (4 books)"
description: "4册Linux系统编程经典：TLPI Linux/UNIX系统编程接口、APUE UNIX环境高级编程（第三版·中文）、Stanford Unix编程工具(gcc/make/gdb/emacs)、CSAPP深入理解计算机系统(程序员视角)"
type: source
source-type: pdf
created: 2026-05-23
sources: [pdf-linux-sysprog]
author: "Michael Kerrisk; W. Richard Stevens; Nick Parlante, Julie Zelenski; Randal E. Bryant, David R. O'Hallaron"
date: 2026-05-23
size: large
path: raw/PDFs/books/The Linux Programming Interface.pdf, raw/PDFs/books/UNIX环境高级编程(第三版).pdf, raw/PDFs/books/UnixProgrammingTools.pdf, raw/PDFs/books/computer_systems_a_programmers_perspective.pdf
summary: "4册Linux系统编程经典：TLPI Linux/UNIX系统编程接口、APUE UNIX环境高级编程（第三版·中文）、Stanford Unix编程工具(gcc/make/gdb/emacs)、CSAPP深入理解计算机系统(程序员视角)"
tags: [linux, system-programming, books]
---

# Linux System Programming (4 books)

## Core Content

### 1. The Linux Programming Interface (Michael Kerrisk, 1556 pages)

The definitive Linux/UNIX system programming reference, covering the complete Linux/POSIX API surface.

**System Programming Fundamentals:**
- File I/O: file descriptors, buffering, scatter-gather I/O, file locking
- Processes: fork, exec, process creation/termination, credentials, capabilities
- Memory: brk/sbrk, mmap, shared memory, memory locking
- Signals: signal handlers, reentrancy, async-signal safety, real-time signals
- Timers: interval timers, POSIX clocks/timers, timerfd
- Threads: pthreads, mutexes, condition variables, thread pools
- IPC: pipes, FIFOs, message queues, semaphores, shared memory, sockets
- Sockets: UNIX domain sockets, TCP/UDP sockets, socket options, I/O multiplexing (select/poll/epoll)
- Advanced I/O: async I/O, memory-mapped I/O, /dev/fd
- Linux-specific: epoll, inotify, signalfd, eventfd, timerfd, capabilities, cgroups, namespaces

**Key Themes:**
- Portability between Linux and other UNIX systems (SUSv3/POSIX)
- Complete C function-level API coverage with error handling patterns
- Linux-specific extensions beyond POSIX standard
- Thread safety and reentrancy considerations

### 2. Advanced Programming in the UNIX Environment (W. Richard Stevens, 3rd Ed, 822 pages, scanned)

A classic UNIX system programming textbook covering the full POSIX API surface.

**Content Areas:**
- UNIX standardization and implementations
- File I/O: unbuffered I/O, file sharing, /dev/fd
- Files and directories: stat, file types, directory traversal
- Standard I/O library: buffering, streams, temp files
- System data files and information
- Process environment: main function, memory layout, environment variables, setjmp/longjmp
- Process control: fork, vfork, exec variants, wait, process accounting
- Process relationships: sessions, process groups, controlling terminal
- Signals: signal concepts, unreliable signals, POSIX reliable signals, sigaction
- Threads: pthread_create/join, thread synchronization, thread-specific data
- Daemon processes: coding rules, logging, SIGHUP handling
- Advanced I/O: non-blocking I/O, record locking, I/O multiplexing (select/poll), asynchronous I/O
- IPC: pipes, FIFOs, XSI IPC (message queues/semaphores/shared memory), POSIX IPC, network IPC (sockets)
- Pseudo terminals: architecture, PTY implementations (BSD/System V)

### 3. Unix Programming Tools (Stanford CS Education Library, Parlante/Zelenski)

A concise 16-page guide to the core Unix developer toolchain.

**Tools Covered:**
- **gcc compiler/linker**: compile-link process, common flags (-c, -o, -g, -O, -Wall), library linking (-l, -L)
- **make project utility**: Makefile syntax, targets/dependencies, variables, typical build patterns
- **gdb debugger**: breakpoints, stepping, backtrace, inspecting variables, core dump analysis
- **emacs editor**: basic editing, compile integration, debugger interface
- **Unix shell**: essential commands for the edit-compile-link-debug cycle

### 4. Computer Systems: A Programmer's Perspective (Randal E. Bryant, David R. O'Hallaron, 1078 pages)

The definitive textbook bridging computer architecture and systems programming.

**Content Sections:**
- **Information representation**: bits/bytes/words, integer/float encoding, data sizes
- **Machine-level programming**: x86-64 instruction set, control flow, procedures, arrays/structs/unions
- **Processor architecture**: Y86-64 ISA, pipelining, hazard detection, branch prediction
- **Memory hierarchy**: SRAM/DRAM, cache memories, locality, cache-friendly programming
- **Linking**: ELF object files, symbol resolution, relocation, shared libraries, position-independent code
- **Exception control flow**: exceptions, interrupts, signals, non-local jumps
- **Virtual memory**: address translation, page tables, TLB, memory mapping, dynamic memory allocation
- **System-level I/O**: UNIX I/O, file descriptors, redirecting I/O
- **Concurrent programming**: threads, synchronization, race conditions, semaphores

## Key Quotes

- "The Linux Programming Interface is the definitive reference for Linux system programming" — Michael Kerrisk
- "The UNIX system is called a multiuser system because it allows multiple users to use the system simultaneously" — W. Richard Stevens, APUE

## Related Pages

- [sys-prog-index](../guides/sys-prog.md) — System programming module index
- [os-index](../guides/os.md) — Operating system fundamentals
- [os-process-thread](../../os_fundamentals/reference/os/os-process-thread.md) — Process and thread model
- [os-virtual-memory](../../os_fundamentals/reference/os/os-virtual-memory.md) — Virtual memory
- [os-io-model](../../os_fundamentals/reference/os/os-io-model.md) — I/O models (select/poll/epoll)
- [linux-vfs](../../os_fundamentals/reference/os/linux-vfs.md) — VFS and file I/O
- [linux-kernel-io-uring-core](../../kernel/reference/linux/kernel/linux-kernel-io-uring-core.md) — io_uring async I/O
- [linux-kernel-sched-context-switch](../../kernel/reference/linux/kernel/sched/linux-kernel-sched-context-switch.md) — Context switching
- [linux-kernel-locking-core](../../kernel/reference/linux/kernel/linux-kernel-locking-core.md) — Kernel locking
- [linux-kernel-ipc-core](../../kernel/reference/linux/kernel/linux-kernel-ipc-core.md) — Kernel IPC
- [smart-pointers](../../ccpp/reference/cpp/smart-pointers.md) — RAII and resource management
- [concurrency](../../ccpp/reference/cpp/concurrency.md) — C++ concurrency
- [cpp-stl-containers](../../ccpp/reference/cpp/cpp-stl-containers.md) — STL containers
- [cpp-index](../guides/cpp.md) — Modern C++ and STL
- [Linux Kernel — Master Index · networking](../../kernel/reference/linux/kernel/index.md#networking) — Kernel networking
