---
name: dev-self-test
description: 在隔离的采购服务中执行开发自测并记录各层结果。
---

# 开发自测

基于 AI4SE Harness 0.4.1 的 dev-self-test，已调整为本项目的自测命令。

1. 按故事和调用实例列出 DST 场景、前置、输入、操作、期望与关联义务。区分单元、服务、页面三层。
2. 按 README 安装依赖。运行 scripts/accept 构建服务并测试实际 HTTP 请求。用 npm --prefix frontend run build 检查客户端，在本地开发服务上执行 npm --prefix frontend run e2e。
3. 每个场景记录环境、执行命令、实际结果与报告路径。环境不可用、跳过或失败都不能计为通过。保留失败请求、状态和字段指针，隐去身份信息。
4. 修复后重跑失败场景和受影响的流程。不要改动上游断言或 QA 用例迁就实现。独立验收人员仍需复核业务行为。
