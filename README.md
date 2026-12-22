# 商品询价与订单签约

在 Evidence 桌面端打开本仓库根目录。已安装 Evidence CLI 时，可以在这里运行 `evidence inspect --workspace .`。

本仓库包含 Evidence 发布物和使用它们的采购应用。所有命令从本仓库根目录运行。应用需要 JDK 17、Maven 3.9、Docker Compose v2 或更高版本、Node.js 22.22+、npm 和 jq。`scripts/evidence` 使用已安装的 Evidence CLI。在 [Evidence 主仓库](https://github.com/evidence-modeling/Evidence) 的 `examples/commodity-rfp` 中可先在主仓库执行 `pnpm install && pnpm nx build cli`，直接使用构建结果。

```sh
npm --prefix frontend ci
(cd frontend && npx playwright install chromium)
docker compose up -d --wait
mvn -f backend/pom.xml spring-boot:run
# 在另一终端启动页面，打开 http://127.0.0.1:5173
npm --prefix frontend run dev
```

- **直接签约**。选择采购方，填写货号、数量和单价，提交后核对订单详情。切到供货方后可查阅订单。
- **询价签约**。采购方为 `cotton-01` 发起 12 件的询价。切换到供货方，打开询价并报价。切回采购方核对单价 12.50 元、总价 150.00 元，按报价签约并打开订单。签约后该报价不再提供签约动作。示例价目表之外的货号可以询价，报价时会提示没有有效价格。

开发库使用 MySQL 8.4，`docker compose down` 停止服务并保留数据。身份由本地角色切换模拟，测试头和数据库口令仅限本机，禁止暴露到公网。

## 业务背景

供应商可以先报价，也可以按双方已有的价格直接接单。两条签约路径使用同一种商品订单。采购企业可从付款回执查到渠道流水，从交付回执查到仓储发货单，从开票确认核对电子发票号码与金额。

## 核心建模模式

| 协议或磋商   | 参与方         | 权责与凭证                                                                                                                           |
| ------------ | -------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 商品询价磋商 | 采购方、供货方 | 从顶层 `/inquiries` 发起询价。询价书有效期 72 小时，报价有效期 48 小时。报价引用定价角色，CEL 规则按询价数量和报价单价计算整单金额。 |
| 商品销售订单 | 采购方、供货方 | 供货方请求收款并出具交货回执，采购方确认付款并请求交货。经报价签约的订单可追溯至中选报价和询价书。                                   |

| 故事                   | 签约入口                        | 金额断言                               |
| ---------------------- | ------------------------------- | -------------------------------------- |
| `order-from-quotation` | 在询价下选中报价后签约          | 12 件 × 1,250 分，订单总价 15,000 分。 |
| `direct-order`         | 直接向 `/commodity-orders` 签约 | 3 件 × 1,500 分，订单总价 4,500 分。   |

两条故事分别从空业务记录开始。直接签约提交货号、数量和单价。经报价签约跟随报价详情的 `ev:sign-commodity-order` 链接，提交 `{"sku":"cotton-01","quantity":12,"unit_price_minor":1250}`。服务端核算总价，后续读取核对各自的金额。尝试覆盖 `total_amount_minor` 时返回 HTTP 422，由 `input.forbidden_field` 用例验证。

价格计算器按商品、询价数量和报价时点核定单价，报价单据此计算总额。快捷支付渠道用一个尚未展开的服务占位扮演支付凭证。付款回执记录 `payment_proof_id`，交付回执记录仓储服务的 `dispatch_note_id`。采购方随后申请开票，税务开票服务以 `role.tax-invoicing` 回调，返回电子发票号码和根据实付货款开具的票面金额。

## 产物流转与探索入口

- [完整故事报告](.evidence/stories/story.md) · [OpenAPI 3.1 契约](.evidence/delivery/release/openapi.json) · [HTTP 验收计划](.evidence/acceptance/evidence-acceptance.json)
- [实现清单](.evidence/delivery/implementation/manifest.json) · [离线 Scalar 接口文档](.evidence/delivery/docs/index.html) · [Bruno 交接说明](.evidence/acceptance/README.md)

从 `.evidence/INDEX.md` 进入 `delivery/implementation/tasks.md` 按批次分派。用 `plan.json` 查看任务前置，按 `interactions.md` 和同一张能力卡区分 `direct-order#sign` 与 `order-from-quotation#sign`。沿能力卡的调用实例查 HTTP 义务，再按 `acceptance/bruno-tool-binding.json` 找到已映射的 Bruno 请求。路径均相对于 `.evidence/`。

## 运行案例

```sh
scripts/evidence story --flow direct-order
scripts/tasks direct-order 'direct-order#sign'
scripts/tasks order-from-quotation 'order-from-quotation#sign'
scripts/accept --with-ui
```

`scripts/accept --with-ui` 构建前后端，核对已发布的交付物并运行 Java 单元测试。它在独立 MySQL 上启动真实服务，先执行完整 HTTP 验收，再用 Playwright 访问同一服务。页面测试默认占用本机 15173 端口，可用 `RFP_UI_PORT` 调整。省略 `--with-ui` 仅执行服务端检查。退出时自动清理测试进程和临时库，不改开发库。

原始报告和服务日志保存在 `.evidence/reports/run.*/`。`expected` 与 `actual` 分别列出计划与执行的流程。报价和开票故障仅由测试进程通过独立文件注入。失败时按报告中的 `flow` 与 `occurrenceId` 定位能力卡，修复后重跑相同命令。脚本遇到错误即停止，修复由开发者或 `dev-build` 组织的编码助手执行。

### 领取任务

| 技能 | 使用时机 |
| --- | --- |
| `evidence-understand` | 选择故事和调用实例，核对角色、字段和拒绝条件 |
| `evidence-plan` | 用 `scripts/tasks` 按实现批次领取任务，区分工程依赖与调用前置 |
| `evidence-accept` | 在隔离环境验收、定位失败并交回 `dev-build` 复测 |
| `evidence-impact` | 与已发布基线比较业务任务影响和 OpenAPI 兼容性 |

开发时可以在运行中的服务上单独执行 `npm --prefix frontend run e2e`。用例验证真实页面和 API 交互。开发自测、界面评审与代码评审使用 [AI4SE Harness 0.4.1](https://github.com/InspireChina/ai4se-harness-suite/tree/615a3cbe8479e2be22013fd5849092a7059e57de) 的四个开发技能，已按本例调整路径和检查项。上游技能适用 [Apache-2.0](.agents/harness/LICENSE)。

### 前端怎样接入签约

在仓库根目录查询两个调用实例，比较角色、字段责任和操作前置。

```sh
scripts/evidence context 'direct-order#sign' --flow direct-order --audience frontend
scripts/evidence context 'order-from-quotation#sign' --flow order-from-quotation --audience frontend
```

直接签约时，从采购方的 `GET /` 响应查 `ev:sign-commodity-order`。经报价签约时，先取得有效报价，再以有权签约的角色读取报价详情，跟随当次响应的动作链接。供货方收到报价结果时没有这条签约链接，签约后再查报价也不能重复签约。

前端团队在产品仓库测试请求只提交 `sku`、`quantity` 和 `unit_price_minor`，并按产品设计检查金额格式、出现时机和错误提示。直接签约返回 `201` 后，订单及其详情的总价都应为 4,500 分。服务返回 4,499 分时，对应的 HTTP 断言和已映射的 Bruno 检查会失败。若只有页面显示了 4,499 分，由产品测试判定，Evidence 的报告只记录服务行为。

### 后端部署前回放场景

本例在 `.evidence/config.json` 里启用了 TypeScript、HTTP 和 MSW。用 [api.d.ts](.evidence/delivery/development/types/api.d.ts) 中的 `operations['signContractCommodityOrder']` 读取请求和响应类型。用 [场景包](.evidence/delivery/development/mock/scenarios.json) 核对角色、请求头、时钟和请求顺序。

```sh
scripts/evidence mock --flow direct-order --port 4010
```

把 API 地址指向 `http://127.0.0.1:4010`，按 `data.flows` 中对应流程的步骤发出请求。也可在自己的 MSW 环境中从 [handlers.ts](.evidence/delivery/development/mock/msw/handlers.ts) 导入 `handlersFor`，传入 `scenarios`、`baseUrl`、`flowId` 和 `session`。切换到真实测试服务时停用拦截并更换地址。带 `X-Evidence-Mock` 标识的响应不能用于验收。

## 在桌面端体验

打开 `examples/commodity-rfp`，按 `Cmd/Ctrl+3` 进入业务流。分别播放 `order-from-quotation` 和 `direct-order`，比较两次签约的依据。选中交货申请，推演数量不足时哪张回执无法形成。卡片按当前模型的规则显示，也可以用「和 AI 一起续写异常分支」讨论尚未建模的情况。
