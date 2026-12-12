# 端到端旅程

[业务故事](story.md) · [交互地图](../delivery/release/interaction-map.json) · [OpenAPI](../delivery/release/openapi.json)

<a id="journey-order-from-quotation"></a>

## 经询价报价签约

起点故事 [`order-from-quotation`](story.md#story-order-from-quotation)

```mermaid
flowchart TD
  s1["1. 询价方 · 商品询价书"]
  s2["2. 报价方 · 商品报价单"]
  s1 --> s2
  s3["3. 询价方 · 商品订单合同"]
  s2 --> s3
  s4["4. 供货方 · 货款支付申请"]
  s3 --> s4
  s5["5. 采购方 · 货款支付回执"]
  s4 --> s5
  s6["6. 采购方 · 商品交付申请"]
  s5 --> s6
  s7["7. 供货方 · 商品交付回执"]
  s6 --> s7
  s8["8. 采购方 · 发票开具申请"]
  s7 --> s8
  s9["9. 税务开票服务 · 发票开具确认"]
  s8 --> s9
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-order-from-quotation-step-1"></a>1 | 商品询价磋商 · [经询价报价签约：商品询价磋商](story.md#story-order-from-quotation-procurement-negotiation) | `order-from-quotation-procurement-negotiation#inquire` | 询价方 · 商品询价书 | [`openRfpInquiry`](../delivery/release/paths/inquiries.json#/post) · `ev:open-inquiry` |
| <a id="journey-order-from-quotation-step-2"></a>2 | 商品询价磋商 · [经询价报价签约：商品询价磋商](story.md#story-order-from-quotation-procurement-negotiation) | `order-from-quotation-procurement-negotiation#quote` | 报价方 · 商品报价单 | [`proposeProposalQuotation`](../delivery/release/paths/inquiries--inquiryId--quotation.json#/post) · `ev:propose-quotation` |
| <a id="journey-order-from-quotation-step-3"></a>3 | 商品销售订单 · [经询价报价签约](story.md#story-order-from-quotation) | `order-from-quotation#sign` | 询价方 · 商品订单合同 | [`sign-from-proposal.quotationContractCommodityOrder`](../delivery/release/paths/inquiries--inquiryId--quotation--commodity-orders.json#/post) · `ev:sign-commodity-order` |
| <a id="journey-order-from-quotation-step-4"></a>4 | 商品销售订单 · [经询价报价签约](story.md#story-order-from-quotation) | `order-from-quotation#bill` | 供货方 · 货款支付申请 | [`requestRequestPayment`](../delivery/release/paths/commodity-orders--contractId--payment.json#/post) · `ev:request-payment` |
| <a id="journey-order-from-quotation-step-5"></a>5 | 商品销售订单 · [经询价报价签约](story.md#story-order-from-quotation) | `order-from-quotation#pay` | 采购方 · 货款支付回执 | [`confirmConfirmationPayment`](../delivery/release/paths/commodity-orders--contractId--payment--confirmation.json#/post) · `ev:confirm-payment` |
| <a id="journey-order-from-quotation-step-6"></a>6 | 商品销售订单 · [经询价报价签约](story.md#story-order-from-quotation) | `order-from-quotation#ship` | 采购方 · 商品交付申请 | [`requestRequestDelivery`](../delivery/release/paths/commodity-orders--contractId--delivery.json#/post) · `ev:request-delivery` |
| <a id="journey-order-from-quotation-step-7"></a>7 | 商品销售订单 · [经询价报价签约](story.md#story-order-from-quotation) | `order-from-quotation#deliver` | 供货方 · 商品交付回执 | [`confirmConfirmationDelivery`](../delivery/release/paths/commodity-orders--contractId--delivery--confirmation.json#/post) · `ev:confirm-delivery` |
| <a id="journey-order-from-quotation-step-8"></a>8 | 商品销售订单 · [经询价报价签约](story.md#story-order-from-quotation) | `order-from-quotation#invoice` | 采购方 · 发票开具申请 | [`requestRequestInvoice`](../delivery/release/paths/commodity-orders--contractId--invoice.json#/post) · `ev:request-invoice` |
| <a id="journey-order-from-quotation-step-9"></a>9 | 商品销售订单 · [经询价报价签约](story.md#story-order-from-quotation) | `order-from-quotation#issued` | 税务开票服务 · 发票开具确认 | [`confirmConfirmationInvoice`](../delivery/release/paths/commodity-orders--contractId--invoice--confirmation.json#/post) · `ev:confirm-invoice` |
