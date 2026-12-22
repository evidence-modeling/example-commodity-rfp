---
name: evidence-plan
description: 将 Evidence 实现批次、场景前置和 HTTP 义务映射为可执行的前后端任务与自测计划。
---

# 任务分派

输入为已选故事、可选调用实例和技术边界。先完成 evidence-understand。从本仓库根目录运行 scripts/tasks direct-order 或 scripts/tasks order-from-quotation 'order-from-quotation#sign'。

1. 保留 source 与批次顺序。每个任务用 taskId 追踪，按 card 阅读对应能力。requires 是工程依赖，即使前置任务不在所选调用内也要按 ID 回查 plan.json。prerequisites 是场景数据依赖，不能用调整批次代替。
2. 用 scripts/evidence context 加调用实例、--flow 和 --audience backend 核对操作与计算规则。服务任务明确事务、持久化、并发和回滚。client 任务根据 frontend 上下文列出交互状态、动作、可写字段与展示基线。verification 任务关联 obligations 与 testing 上下文。gaps 不能记作已覆盖。
3. 输出功能范围、批次、责任、依赖、修改位置、验收命令、预期和风险。每个 DST 场景写明前置、操作、期望及页面或接口证据。将计划交给 dev-build，工程方案不得修改上游契约。
