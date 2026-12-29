---
search: false
title: "Pi Agent"
description: "Pi 的实现与扩展方式，以及 pi-ai、oh-my-pi Hashline 和子代理任务分发的源码笔记。"
---
# Pi Agent

Pi（π）是 Mario Zechner 创建的终端编程助手。原版基于 TypeScript 和 Node.js，可通过 TypeScript 扩展、技能、提示词模板、主题和 Pi 包定制工作流。阅读源码时需区分原版、oh-my-pi 分支和 Rust 移植版。

## 分篇阅读

- [实现对比、架构与使用示例](./pi-agent/01-sections)
- [pi-ai 如何统一模型提供商的 API](./pi-agent/02-sections)
- [oh-my-pi Hashline：用内容哈希定位编辑位置](./pi-agent/03-sections)
- [关键文件索引与定制示例](./pi-agent/04-sections)
- [子代理任务分发（Subagent Task Fan-out）](./pi-agent/05-sections)

<script setup>
import LegacyAnchorRedirect from "../.vitepress/components/LegacyAnchorRedirect.vue"
import targets from "./pi-agent/legacy-anchors.json"
</script>

<LegacyAnchorRedirect :targets="targets" />
