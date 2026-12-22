---
name: evidence-impact
description: 比较已发布工作区的任务与 API 契约，识别受影响能力和回归范围。
---

# 变更分析

需要一个已发布的基线工作区，路径记为 BASE。使用当前工作区作为目标。在仓库根目录依次执行以下命令，分别保留退出状态与输出。

```sh
scripts/evidence export --verify
scripts/evidence impact --baseline-workspace "$BASE"
scripts/evidence diff "$BASE" . --format json
```

1. 基线缺失、发布不同步或 oasdiff 不可用时报告阻断原因，不能把工具失败记为兼容。检查基线和目标的模型标识与摘要。
2. 区分业务规则、依赖、任务和验证输入的变化与 API 兼容性变化。接口兼容不能推断业务行为未变。
3. 按受影响的切片和调用实例，用 scripts/tasks FLOW 输出涉及的 service、client、verification 任务，标记删除项、既有故事回归范围、新增验收范围和必须确认的破坏性变更。交给 evidence-plan，不自动修改发布物。
