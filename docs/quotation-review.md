# Q1 · 收到报价后，能否进入签约？

[试用时的双角色材料](https://github.com/evidence-modeling/example-commodity-rfp/blob/1f677f2a537da9d7a6c7ac21826d7c3a3b73190f/docs/product-context.md)的独立试用，供 [#48](https://github.com/evidence-modeling/Evidence/issues/48) 评审。基线为 [48bd63d](https://github.com/evidence-modeling/example-commodity-rfp/tree/48bd63d77ef59af2b37171bc6e261b297c7f0557)。这是产品候选，不是已实现页面、权限裁决或产品验收结果。

## 试用条件和原型

未参与材料整理的助手只收到双角色材料正文和任务“采购方收到报价后判断能否进入签约”，不能读取仓库、既有界面、会话或网络。第一次调用没有产生稿件，不计为有效试用。下面是一次有效试用的规格和文本原型。助手报告的查找顺序是索引 → 故事 → 交互映射 → 能力卡 → OpenAPI → 验收计划；它读到的是材料对这些来源的说明，未自行打开原文件。后面的核对由另一方查发布物完成。

采购企业以询价方身份查看当前报价，核对条款并决定是否进入签约。**产品选择**：用两种状态区分“可进入”和“当前无入口”，进入后再确认提交。用户只是在查看时不能产生合同。

```text
A  可进入签约                     B  当前无签约入口
商品报价单 · 询价方               商品报价单 · 询价方
货号 / 件数 / 单价 / 报价总额      货号 / 件数 / 单价 / 报价总额
报价有效期：起止时间              报价有效期：起止时间
                                 当前未提供签约动作
[进入签约] [刷新]                 [刷新] [返回询价]
```

A 的“进入签约”只打开核对步骤。最终确认才向当前报价提供的 `ev:sign-commodity-order` 的 `href` 发起请求。刷新重读后可在 A、B 间切换。B 不拼地址、不自动转直签，也不把动作消失解释为一定过期。读取失败不是 B：401 提示重新认证，403 提示核对身份，404 提示当前无法访问，其他失败展示适用的字段或问题详情。失败后可返回询价或主动刷新；不自动重发签约请求。

## 给应用团队的读取需求

仅在当前询价方的可见范围内，从 `GET /` 的 `ev:inquiries` 跟随分页、条目 `self` 和 `ev:proposals`，查看选中的一份报价。沿用服务返回次序，不新增筛选或排序。保留原询价入口。若从报价开始，按可见的 `ev:rfp` 找对应询价。换主体、换单据或读取失败时，不复用旧动作。

**试用中发现的遗漏**：原型把货号、件数和价格同排展示，第一版读取说明只写了“获取报价详情及当前可见动作”。实际 `proposal_quotation` 不含 `sku` 和 `quantity`。这两个字段取自关联的 `rfp_inquiry`；`unit_price_minor`、`quoted_total_minor`、`started_at`、`expired_at` 取自报价。若关联询价不可见，显示“询价资料暂不可用”，不填零、不按总价倒推数量，暂不进入确认。这是防止误操作的产品决定，不宣称服务新增拒绝规则。

## 逐项复核

以下均为设计验收条件，不是执行结果。对照 [OpenAPI](../.evidence/delivery/release/openapi.json)、[交互映射](../.evidence/delivery/release/interaction-map.json)、[验收计划](../.evidence/acceptance/evidence-acceptance.json) 和[签约工作条目](signing-handoff.md)。正向流程固定 `order-from-quotation`，不能仅凭关系名匹配直签。

| 试用稿的业务陈述 | 查到的依据与处理 |
| --- | --- |
| 询价方查看报价并决定签约 | `order-from-quotation#sign#discover` 返回 200，并要求 `ev:rfp`、`ev:sign-commodity-order`。交互映射中询价方有 `sign-from-proposal.quotationContractCommodityOrder`。办理身份不是订单上下文的采购方。 |
| 有动作时进入，无动作时刷新 | A/B 是产品选择。检查 `_links` 和 `href`，不靠角色名称推断。链接存在不能保证提交成功，动作也可能在核对期间失效。 |
| 报价 48 小时有效，含起止端点，签订单价等于报价单价 | 报价期限来自 `rule.proposal.quotation-deadline`，签约时限和单价来自 `rule.quoted-price`。显示服务时间，不在客户端硬编码 48 小时。若规则改变，重验显示与失效处理。 |
| 货号、件数、单价必填，不提交总额 | `POST /inquiries/{inquiryId}/quotation/commodity-orders` 的请求模式和 `order-from-quotation#sign` 的 `fields`。`order-from-quotation__neg__sign__input-missing-required-quantity`、`order-from-quotation__neg__sign__input-forbidden-field-total_amount_minor` 均预期 422。 |
| 成功后取得订单位置 | `order-from-quotation#sign` 要求 201、`Location` 和 `ev:proposal`。签约成功不等于当前磋商身份能读取订单；只在有权切换并读取时进入，否则保留成功反馈，不重复签约。 |
| 异常时不误导用户 | `problems[]` 和异主体签约的 `auth-foreign-instance`（404）支持区分身份、权限和不可访问。提示措辞与返回路径由产品决定。 |

**仍需裁决**：同一企业如何从询价身份切换到订单身份？`rule.quoted-price` 是否还应明确限制货号和数量？当前示例的 `Inquiry.requireMatchingTerms` 拒绝不一致，属于实现证据，不把它升级为已发布的通用条款。试用稿沿用原询价值，不开放修改；需要改变时交业务方确认。开票时机与这项功能无关，保留在双角色材料的未决清单中。

## 工具决定

先改善阅读导航，不新增 CLI、MCP 或 DSL。一次试用已能区分身份和当前动作，但没有指出跨单据字段的来源。因此在[双角色材料](product-context.md)中增加询价与报价字段对照，明确读到哪个资源才能展示什么。现有 `flowId + occurrenceId` 足以定位两次调用，尚没有反复拼接失败的证据。下一次独立交接若仍需手工合并多个来源才找得到这些字段，再收集实际失败样例评审是否需要接口。
