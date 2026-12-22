<!-- EVIDENCE:START -->

## Evidence

This repository maintains its domain model, OpenAPI contracts, and Bruno acceptance suite under `.evidence/`. Treat it as just-in-time reference context, not required startup reading.

- Do not recursively scan or preload `.evidence/` at task start. Avoid preloading `.evidence/acceptance/evidence-acceptance.json` or `.evidence/cache/`.
- Start at `.evidence/INDEX.md` and choose a task in `.evidence/delivery/implementation/tasks.md` or a capability card in `.evidence/delivery/implementation/manifest.json`. Read its operation excerpts for client inputs, rules and prerequisites for service implementation, or instances and obligations for testing.
- Follow operation pointers, model sources and instance references from the card. For a live snapshot use `evidence context <operationId> --audience full` or select `frontend`, `backend` or `testing`.
- Use the current OpenAPI contract and service reports. Bruno replay covers only its mapped assertions. Keep UI tests in the client project. Never run live checks during export or saving. When changing endpoints, run only affected slices (C ∪ D) before wider gates.
- Do not hand-edit generated files under `.evidence/delivery/` or `.evidence/acceptance/`; update the model and regenerate with `evidence export`.

<!-- EVIDENCE:END -->

## 商品采购应用

在本仓库根目录工作。`.agents/skills/dev-build` 负责组织实现、开发自测、界面评审和代码评审。先明确故事、调用实例、受影响的能力卡和验收义务，再决定实现方案。运行方法见 README。`.agents/harness` 保留 AI4SE 安装清单和上游许可。

- 业务权限、规则、接口和验收预期归 Evidence 管理。业务变更交回建模方审阅并重新发布。应用负责持久化、事务、页面和浏览器测试。禁止根据测试名称或预期响应实现业务。
- `backend/` 是本机测试服务。仅在回环地址使用角色和主体测试头。`frontend/` 使用当前角色的 HAL 链接，签约请求不带总价。页面显示来自服务端的金额。
- 自测使用隔离的 MySQL。记录命令、范围和失败的流程或断言。通过客户端测试不能代替 HTTP 验收，验收通过也不能推断页面正确。
