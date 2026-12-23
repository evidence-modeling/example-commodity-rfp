# 商品采购：采购企业与供货企业的协作依据

基线：[公开案例 `48bd63d` 的发布物](https://github.com/evidence-modeling/example-commodity-rfp/tree/48bd63d77ef59af2b37171bc6e261b297c7f0557/.evidence)，模型 `commodity-rfp`，OpenAPI `info.version` 为 `0.0.0`。以下按该提交定位，不用版本号单独辨认发布物。故事中的金额、时间和经办人是示例，验收计划列的是预期，不是实测结果。

从 [INDEX](../.evidence/INDEX.md) 进入。[旅程](../.evidence/stories/journeys.md) 未列显式旅程，按[业务故事](../.evidence/stories/story.md)的三个分支阅读。下文用 `流程#步骤` 定位一次调用：

- **谁能接手**：[交互映射](../.evidence/delivery/release/interaction-map.json) 看 `roles[].label / entryRels / operations`、`resources[].states[].links` 和 `problems[]`。用 `roleRef` 对照验收步骤的 `actingRoleRef`。
- **谁提供字段**：[清单](../.evidence/delivery/implementation/manifest.json) 按 `data.slices[].operations[].operationId` 找同项 `file`（相对清单），打开能力卡。按 `data.cases[]` 的 `flowId` 和 `occurrenceId` 选实例，读 `step.route`、`step.fields.<字段>.reason`；规则见 `data.rules[].definition`。[OpenAPI](../.evidence/delivery/release/openapi.json) 按 `paths[路径].post` 查 `parameters`、`requestBody.content["application/json"].schema` 和 `responses`，返回字段看 `components.schemas`。
- **如何核对**：[验收计划](../.evidence/acceptance/evidence-acceptance.json) 按 `data.flows[].id` 找流程，按 `steps[].occurrenceId` 看 `dependencies`、`navigation`、`requiredLinkRels`、`forbiddenLinkRels`；再用同一对 `flowId + occurrenceId` 查 `data.obligations[].assertion`，避免把别的流程复用的步骤混进来。

## 已发布事实：询价、报价与两条签约路径

故事中的**采购企业**在磋商时是询价方，在订单中是采购方；**供货企业**分别是报价方、供货方。经报价签约这一步仍由询价方办理，随后由供货方接手请款。四个角色在交互映射中各有独立的 `roleRef`，企业相同不等于账号自动取得另一角色。

[磋商故事](../.evidence/stories/story.md#story-order-from-quotation-procurement-negotiation)对应流程 `order-from-quotation-procurement-negotiation`：

| 步骤 | 谁做、接下来等谁 | 调用与依据 |
| --- | --- | --- |
| `#inquire` 商品询价书 | 询价方发出，等报价方回应 | `POST /inquiries`，提交货号 `sku`、件数 `quantity`，可附规格 `sku_id`。需 `Idempotency-Key`。服务端记发起时间，72 小时后截止。 |
| `#quote` 商品报价单 | 报价方回应，等询价方决定是否接受 | 在询价起止时间内（含两端）沿 `ev:propose-quotation` 调用 `POST /inquiries/{inquiryId}/quotation`，请求体 `{}`。价格计算器提供每件单价 `unit_price_minor`，服务端按询价件数乘单价得 `quoted_total_minor`。报价自发起起有效 48 小时。见 `rule.quotation-window`、`rule.quoted-total`。 |

**核对一份报价要读两张单据。** 在 OpenAPI 的 `components.schemas` 中，货号 `sku` 和件数 `quantity` 属于 `rfp_inquiry`；`proposal_quotation` 提供 `unit_price_minor`、`quoted_total_minor`、`started_at` 和 `expired_at`，不提供货号和件数。从报价沿可见的 `ev:rfp` 读取原询价，不按价格倒推数量。无法取得关联资料与“数量为零”不同。[独立试用及复核](quotation-review.md)记录了为什么要区分这两份输入。

两次签约共用**一张能力卡**和关系名 `ev:sign-commodity-order`，但不是同一个操作。以各实例 `step.route.operationId` 为准：

| 故事与实例 | 经办人、前置及实际调用 | 该实例的验收依据 |
| --- | --- | --- |
| [直接签约](../.evidence/stories/story.md#story-direct-order) `direct-order#sign` | 采购方直接发起，无询价或报价依赖。`POST /commodity-orders`，需 `Idempotency-Key`；`signContractCommodityOrder`。 | `dependencies` 为空，`navigation.kind` 为 `entry`；3 件 × 1500 分 = 4500 分。 |
| [经报价签约](../.evidence/stories/story.md#story-order-from-quotation) `order-from-quotation#sign` | 依赖上面的 `#quote`；询价方在 `order-from-quotation#sign#discover` 读取报价，沿返回动作 `POST /inquiries/{inquiryId}/quotation/commodity-orders`；`sign-from-proposal.quotationContractCommodityOrder`。 | `rule.quoted-price` 要求签订时间在报价起止时间内（含两端），单价等于报价单价。12 件 × 1250 分 = 15000 分；合同响应须有 `ev:proposal`。 |

两条路径都由调用方提交 `sku`、`quantity`、`unit_price_minor`（人民币分），包括已有报价时的单价。服务端生成 `id`、`signed_at` 和 `total_amount_minor`（合同件数 × 合同单价，`rule.order-total`）。两个实例都要求 `201`、`Location` 和同一种商品订单合同；没有第二次签字步骤。两条流程各自的 `__neg__sign__input-missing-required-quantity` 和 `__neg__sign__input-forbidden-field-total_amount_minor` 均预期 `422`。

## 已发布事实：合同之后谁发起、谁确认

在 `direct-order` 和 `order-from-quotation` 后分别拼接下列步骤。路径相对 `/commodity-orders/{contractId}`，申请均为 `POST`、请求体 `{}`；回执或确认均向对应路径追加 `/confirmation` 后 `POST`。有效期从各申请发起时算，时间由服务端提供。

| 申请人和故事依据 | 等谁接手、需要什么凭证 | 结果与字段责任 |
| --- | --- | --- |
| `#bill` 供货方凭合同请款，`/payment`，24 小时 | `#pay` 采购方凭支付申请，提交渠道支付凭证号 `payment_proof_id` | 货款支付回执；`paid_minor` 由合同总价得出，不由采购方填报。 |
| `#ship` 采购方凭支付回执申请交付，`/delivery`，72 小时 | `#deliver` 供货方凭交付申请和仓储发货单，提交实交件数 `delivered_quantity`、发货单号 `dispatch_note_id` | 商品交付回执。`rule.delivery-completed` 要求实交件数**等于**订购件数，确认时间在申请窗口内（含两端），才满足交付完成条件。 |
| `#invoice` 采购方凭支付和交付两张回执向供货方申请开票，`/invoice`，48 小时 | `#issued` 故事及验收的确认方是**税务开票服务**，不是申请人或申请接收人；请求体 `{}` | 发票开具确认；服务提供电子发票号 `invoice_number`、票面金额 `invoiced_minor`，`tax_minor` 非必有。 |

三类申请的 `requestState` 可为 `open`、`completed`、`breached`，不是合同总状态。能力卡 `data.requestLifecycles[].transitions` 中，交付列出完成转换，支付和开票未列转换。例：`direct-order#deliver#completed-direct-order#ship` 回读交付申请，须有 `ev:result`，不再有 `ev:confirm-delivery`。不要用本地时钟替服务端宣告违约。

## 已发布事实：读取、权限与失败

- 从 `GET /` 按实际返回的 `ev:inquiries`、`ev:commodity-orders` 读取集合，用 `_embedded`、分页链接和条目的 `_links.self` 找详情。两个集合的 GET 查询参数是 `cursor`、`limit`，未列按待办或来源筛选。询价上的 `ev:proposals` 读报价，报价上的 `ev:contracts` 读关联合同；合同上的 `ev:child-payment`、`ev:child-delivery`、`ev:child-invoice` 读申请，再按 `ev:result` 读结果。以上均以实际可见链接为准。
- 静态映射列出**可能**的操作；当前办理要看具体资源响应 `_links` 中的动作及其 `href`，由服务端校验主体和资源。例：`direct-order#sign` 对采购方禁止返回 `ev:request-payment`，`direct-order#bill#discover` 由供货方重读同一合同则必须返回它。不能沿用对方的动作。
- 对照映射 `problems[]` 与验收 `data.flows[].id` 的后缀：未认证 `auth-unauthenticated` 为 401，角色不符 `auth-forbidden-role` 为 403，经报价签约的 `auth-foreign-instance` 为 404，故 404 不足以断定单据从未产生。重复请款 `direct-order__neg__bill__state-duplicate-singleton` 为 409。报价计算 `QUOTE_EXPIRED` 为 409；开票 `ISSUANCE_REJECTED` 为 422、`TAX_SERVICE_UNAVAILABLE` 为 503。`application/problem+json` 用 `errors[].pointer` 定位字段，无字段时读 `detail`；不能把所有失败都当作可重试。

## 有依据的推导、产品候选与未决问题

**推导（限这两条路径）**：已知直签调用可判为直接订购，不虚构前序单据。经报价签约可从合同 `ev:proposal` 回查报价，再沿 `ev:rfp` 回查询价。只有摘要、缺少可见链接或读取受限时，来源尚不能确定；不能按单价相同或缺链接判为直签。同理，已看到报价不等于当前可以签约。

**产品候选，待产品确认**：按“轮到我办理”和“等对方或服务回应”区分工作，因为同一合同的下一位经办人会变化。是否提醒、何时提醒、怎样排序，以及尚未取得凭证时用什么措辞，均由产品决定。

**请业务确认，不预设答案**：

1. 交互映射也为供货方列出直签和开票确认；故事分别由采购方、税务开票服务办理。供货方在哪些授权条件下可发起或代办？同一企业的磋商与订单身份如何关联？
2. `rule.quoted-price` 校验时限和单价，示例中货号、数量也相同。是否必须与询价一致？若数量可变，如何处理与整单报价的差额？
3. 两个流程的 `#invoice` 步骤在 `dependencies` 中都列出支付和交付回执，但 `#pay` 响应已要求 `ev:request-invoice`，直签示例的合同响应甚至已有此动作。未交付时能否申请开票？故事顺序、动作出现和服务端拒绝条件不能相互替代。
