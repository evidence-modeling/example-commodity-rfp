---
name: evidence-understand
description: 接手采购需求时，从发布物识别故事、角色、可写字段、服务端结果和需要产品决策的缺口。
---

# 业务交接

从仓库根目录执行。输入为故事 ID、调用实例和产品问题。先运行 scripts/evidence export --verify。发布不同步时报告差异，请建模方审阅，不自动覆盖。

1. 从 .evidence/INDEX.md 进入故事报告和交互说明。用 scripts/evidence story --flow direct-order 核对场景，沿角色列出动作、前置与结果。换场景时替换故事 ID。
2. 用 scripts/evidence context 'direct-order#sign' --flow direct-order --audience frontend 获取当前身份的读写边界。后端切换到 backend，验收切换到 testing。跨故事调用必须保留原 occurrenceId，不能根据步骤名拼接。
3. 用 scripts/tasks direct-order 'direct-order#sign' 定位卡片，核对发布来源。区分同一张卡里的不同入口。用操作的 OpenAPI 指针核对请求和错误，运行时动作以当前 HAL 响应为准。
4. 交给 evidence-plan 一张表，列出故事、调用实例、角色、业务前置、操作、允许输入、只读结果、拒绝条件和来源。另列未决的页面交互与业务歧义，后者交回上游。
