# 商品询价与订单签约

在 Evidence 桌面端打开本仓库根目录。已安装 Evidence CLI 时，可以在这里运行 `evidence inspect --workspace .`。

下文的 `pnpm` 命令和参考服务使用 [Evidence 主仓库](https://github.com/evidence-modeling/Evidence) 的工具链。在主仓库根目录运行以下命令，后续命令也从该目录执行。

```sh
pnpm install
pnpm examples:fetch commodity-rfp
pnpm nx build cli
```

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

先在仓库根目录完成 `pnpm install` 和 `pnpm nx build cli`，然后执行以下三条命令。

```sh
pnpm evidence check --workspace examples/commodity-rfp --scope c4ba2d7b-cf05-58b9-95e4-d24365c36c34
pnpm evidence story --workspace examples/commodity-rfp --flow order-from-quotation
pnpm evidence export --workspace examples/commodity-rfp --verify
```

### 运行 HTTP 黑盒验收

Node.js 与 Python 版本共用同一组 HTTP 检查。以订单参与方身份访问 `GET /`，沿 `ev:commodity-orders` 进入订单集合。请求 `GET /commodity-orders?limit=1` 后可直接跟随 `_links.next.href` 翻页，末页的 `nextCursor` 为 `null`。签约时若提交服务端核算的总额，HTTP 422 的 `application/problem+json` 响应会指出 `errors[0].pointer` 为 `/total_amount_minor`。

案例自带零依赖参考后端（[reference-server/server.mjs](reference-server/server.mjs)）。可直接运行主流程，或用 `--rule` 核对特定的技术拒收：

```sh
# 终端 1：启动零依赖参考后端（默认端口 8080）
pnpm example:commodity-rfp:server

# 终端 2：加载只供本地使用的两个测试主体
export EVIDENCE_ACCEPTANCE_AUTH_PROFILES="$(node --input-type=module -e 'import { fixtureProfiles } from "./examples/commodity-rfp/reference-server/server.mjs"; console.log(JSON.stringify(fixtureProfiles()))')"

# 核对主流程的 15,000 分总价，并验证不可提交服务端字段
pnpm evidence test --workspace examples/commodity-rfp --target http://127.0.0.1:8080 --tier smoke --tier happy
pnpm evidence test --workspace examples/commodity-rfp --target http://127.0.0.1:8080 --rule input.forbidden_field
```

完整黑盒回归用以下命令。它在临时端口运行全部验收流，包括 401、跨主体拒绝、条件 GET、幂等重放及单例竞争。报价过期和开票能力错误由测试夹具注入；普通启动不会注入这些错误。示例主体只用于本机，不是生产认证凭据：

```sh
pnpm example:commodity-rfp:accept
```

### 用同一套验收切换到 Python

[Python 标准库参考后端](reference-server-py/server.py) 与 Node 版共用自包含 OpenAPI 和 AcceptancePlan，独立实现计价、订单状态和拒收逻辑。安装 Python 3.9+ 后从仓库根目录运行：

```sh
pnpm example:commodity-rfp:accept-python
```

它复用 Node 版的黑盒回归脚本和认证样例，验证所有验收流（含注入的报价、开票拒绝），不要求安装 Python 包。若只想启动服务，将原命令换成 `python3 examples/commodity-rfp/reference-server-py/server.py`，再用同一条 `evidence test --target` 命令访问本机端口。普通 Node 构建与验收不依赖 Python。

### 前端怎样接入签约

在仓库根目录查询两个调用实例，比较角色、字段责任和操作前置。

```sh
pnpm evidence context 'direct-order#sign' --flow direct-order --workspace examples/commodity-rfp --audience frontend
pnpm evidence context 'order-from-quotation#sign' --flow order-from-quotation --workspace examples/commodity-rfp --audience frontend
```

直接签约时，从采购方的 `GET /` 响应查 `ev:sign-commodity-order`。经报价签约时，先取得有效报价，再以有权签约的角色读取报价详情，跟随当次响应的动作链接。供货方收到报价结果时没有这条签约链接，签约后再查报价也不能重复签约。

前端团队在产品仓库测试请求只提交 `sku`、`quantity` 和 `unit_price_minor`，并按产品设计检查金额格式、出现时机和错误提示。直接签约返回 `201` 后，订单及其详情的总价都应为 4,500 分。服务返回 4,499 分时，对应的 HTTP 断言和已映射的 Bruno 检查会失败。若只有页面显示了 4,499 分，由产品测试判定，Evidence 的报告只记录服务行为。

### 后端部署前回放场景

本例在 `.evidence/config.json` 里启用了 TypeScript、HTTP 和 MSW。用 [api.d.ts](.evidence/delivery/development/types/api.d.ts) 中的 `operations['signContractCommodityOrder']` 读取请求和响应类型。用 [场景包](.evidence/delivery/development/mock/scenarios.json) 核对角色、请求头、时钟和请求顺序。

```sh
pnpm evidence mock --workspace examples/commodity-rfp --flow direct-order --port 4010
```

把 API 地址指向 `http://127.0.0.1:4010`，按 `data.flows` 中对应流程的步骤发出请求。也可在自己的 MSW 环境中从 [handlers.ts](.evidence/delivery/development/mock/msw/handlers.ts) 导入 `handlersFor`，传入 `scenarios`、`baseUrl`、`flowId` 和 `session`。切换到真实测试服务时停用拦截并更换地址。带 `X-Evidence-Mock` 标识的响应不能用于验收。

### 离线读取交付物

只需 Python 3.9+ 和一份 HTTP 计划，就能读取两次签约的调用实例、前置、总价断言、详情读取路径和禁填反例。以下命令从仓库根目录运行。

```sh
python3 libs/evidence-acceptance/tests/support/read-scenario-evidence.py procurement < examples/commodity-rfp/.evidence/acceptance/evidence-acceptance.json
```

这些是计划中的预期值。服务实际返回的金额和拒收结果需通过上面的 HTTP 黑盒验收核对。

`node --test examples/commodity-rfp/reference-server/plan-binding.spec.mjs` 让 Node.js 和 Python 在临时目录中读取同一份 HTTP 计划，检查它和实现清单的来源、摘要是否一致。这个检查不启动服务。需要在没有模型的目录重建 Markdown 时，按原路径复制同次发布的 `.evidence/markdown.json` 和其中所列的 JSON，再执行 `evidence render --workspace <dir>`。故事和旅程的输入是 `.evidence/stories/stories.json`。

## 在桌面端体验

打开 `examples/commodity-rfp`，按 `Cmd/Ctrl+3` 进入业务流。分别播放 `order-from-quotation` 和 `direct-order`，比较两次签约的依据。选中交货申请，推演数量不足时哪张回执无法形成。卡片按当前模型的规则显示，也可以用「和 AI 一起续写异常分支」讨论尚未建模的情况。
