---
title: "树和二叉树 (Trees & Binary Trees)"
description: "树是一种分支关系与层次结构的数据结构，每个节点有零个或多个子节点。二叉树是每个节点最多有两个子节点的树。"
type: entity
tags: [数据结构, 树, 二叉树, 图]
created: 2026-05-20
sources: [notes-overview-datastructure, pdf-algorithms-books]
---

# 树和二叉树 (Trees & Binary Trees)

## 定义

树是一种**分支关系与层次结构**的数据结构，每个节点有零个或多个子节点。二叉树是每个节点最多有两个子节点的树。

## 关键要点

### 二叉树类型

- **满二叉树**：所有非叶子节点都有两个子节点
- **完全二叉树**：最后一层可能不满，但节点左对齐
- **平衡二叉树 (AVL)**：左右子树高度差 ≤ 1
- **红黑树**：近似平衡，插入/删除性能更好

### 二叉树遍历

| 遍历方式 | 顺序 | 应用 |
|---------|------|------|
| 前序 | 根 → 左 → 右 | 文件系统遍历 |
| 中序 | 左 → 根 → 右 | BST 排序输出 |
| 后序 | 左 → 右 → 根 | 目录大小计算 |
| 层序 | 按层 | BFS 最短路径 |

### 二叉搜索树 (BST)

- 左子树所有节点 &lt; 根节点 &lt; 右子树所有节点
- 查找、插入、删除平均 O(log n)
- 最坏情况退化为 O(n)（有序数据）

### 堆 (Heap)

- **最大堆**：父节点 ≥ 子节点
- **最小堆**：父节点 ≤ 子节点
- 查找最大/最小 O(1)，插入/删除 O(log n)

## 图的概念

- **BFS (广度优先搜索)**：用队列，按层次遍历
- **DFS (深度优先搜索)**：用栈或递归，按深度遍历
- **拓扑排序**：DAG 图的节点排序

## 相关概念

- [linear-data-structures](./linear-data-structures.md) — 线性对比
- [hash-table](./hash-table.md) — 哈希表 O(1) 查找
- [problem-solving-patterns](../../../interview/reference/interview/problem-solving-patterns.md) — BFS/DFS 在面试题中的应用

## 来源详情

- github-sphinxes0o0-notes-datastructure — `09_树和二叉树_分支关系与层次结构下_如何有效实现增删查`
