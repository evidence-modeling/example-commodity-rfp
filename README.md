# 商品询价与订单签约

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

从 `.evidence/INDEX.md` 进入 `delivery/implementation/tasks.md` 按批次分派。用 `plan.json` 查看任务前置，按 `interactions.md` 和同一张能力卡区分 `direct-order#sign` 与 `order-from-quotation#sign`。客户端验收计划 `acceptance/interaction-acceptance.json` 与其 `client-binding.example.json` 在完整导出和 `--tests` 中一起生成。路径均相对于 `.evidence/`。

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

### 运行 Web 客户端验收

在仓库根目录安装依赖并构建 CLI。用 `pnpm exec playwright install chromium` 安装相配的 Chromium，或把 `EVIDENCE_CHROMIUM_EXECUTABLE` 指向本机可用的 Chromium 可执行文件。安装 Python 3.9+ 以同时验证两种后端。运行采购参考客户端的验证矩阵。

```sh
pnpm nx build cli
node examples/commodity-rfp/reference-client/matrix.mjs
```

矩阵在用完即清理的工作区副本中声明采购方可见最终总额，以及签约动作的角色和时机要求。它对 Node 和 Python 后端分别运行 HTTP 验收，再以同源测试网关部署真实页面。每轮重置账本，并按角色隔离测试身份。正常直接签约发出一次请求，提交 `sku`、`quantity`、`unit_price_minor`，并在读取详情后显示 4,500 分。服务返回 4,500 分而客户端显示 4,499 分时，HTTP 通过、客户端失败。服务返回 4,499 分时，服务验收与依赖该值的客户端验收各自失败。禁填反例核对 HTTP `422` 和 `/total_amount_minor`。汇总记录两侧运行身份、覆盖数与结论，矩阵按预期结果判定命令是否成功。

要单独离线读取同一业务场景，先准备一份空目录中的夹具，再用 Python 读取交互验收计划：

```sh
fixture=$(mktemp -d)
node examples/commodity-rfp/reference-client/prepare.mjs "$fixture"
python3 examples/commodity-rfp/reference-client/read-client.py "$fixture"
```

离线输出含 `interactionId`、调用实例、客户端义务和原始金额，`executed` 为 `false`。它证明规格可独立读取。实际客户端结论来自浏览器运行。生产项目请使用下游正式绑定和授权测试部署，见 [CLI 预检和执行](https://jayclock.github.io/Evidence/reference/cli#verify)。

## 在桌面端体验

打开 `examples/commodity-rfp`，按 `Cmd/Ctrl+3` 进入业务流。分别播放 `order-from-quotation` 和 `direct-order`，比较两次签约的依据。选中交货申请，推演数量不足时哪张回执无法形成。卡片按当前模型的规则显示，也可以用「和 AI 一起续写异常分支」讨论尚未建模的情况。
