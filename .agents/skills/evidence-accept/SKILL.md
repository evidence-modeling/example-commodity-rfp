---
name: evidence-accept
description: 在隔离的 MySQL 和真实 Spring Boot 服务上执行 HTTP 验收，定位失败并安排复测。
---

# 独立验收

在本仓库根目录按 README 准备工具。独立验收运行 `scripts/accept`，开发自测运行 `scripts/accept --with-ui`。命令核对发布、启动临时服务，按计划分组执行 HTTP 验收并核对实际流程集合。带 `--with-ui` 时还要通过真实浏览器验证。仅将退出码为零、没有跳过和漂移的本次范围标为通过。不要对共享环境注入故障。

1. 保存命令输出的报告目录。比较 expected 与 actual，按 JSON 的 suites[].steps[] 找出 flow、name、status、failureDetails 和 driftIssues。服务未启动先读 service.log。
2. 按失败流程、步骤和义务回查 .evidence/delivery/implementation/triage.json、能力卡和 OpenAPI 指针。用 scripts/evidence context 加调用实例、--flow 与 --audience testing 核对预期。区分环境、权限、输入、状态、核算和上游依赖错误。
3. 向 dev-build 返回失败条件、关联任务、实际值、期望和报告路径。修复实现后重新执行，保留原始结果。不得改断言、放宽权限或将 Mock 回放算作验收。页面结果单独由 dev-ui-review 记录。
