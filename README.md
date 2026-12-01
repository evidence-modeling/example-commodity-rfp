# 商品询价与订单签约

供应商可以先报价，也可以按双方已有的价格直接接单。两条签约路径使用同一种商品订单。采购企业可从付款回执查到渠道流水，从交付回执查到仓储发货单，从开票确认核对电子发票号码与金额。

| 协议或磋商 | 参与方 | 权责与凭证 |
| --- | --- | --- |
| 商品询价磋商 | 采购方、供货方 | 从顶层 `/inquiries` 发起询价。询价书有效期 72 小时，报价有效期 48 小时。报价引用定价角色，CEL 规则按询价数量和报价单价计算整单金额。 |
| 商品销售订单 | 采购方、供货方 | 供货方请求收款并出具交货回执，采购方确认付款并请求交货。经报价签约的订单可追溯至中选报价和询价书。 |

## 故事演练

| 故事 | 签约入口 | 金额断言 |
| --- | --- | --- |
| `order-from-quotation` | 在询价下选中报价后签约 | 12 件 × 1,250 分，订单总价 15,000 分。 |
| `direct-order` | 直接向 `/commodity-orders` 签约 | 3 件 × 1,500 分，订单总价 4,500 分。 |

两条故事分别从空业务记录开始。先尝试在签约请求中把 `total_amount_minor` 填为 1，预期返回 HTTP 422。随后只提交货号、数量和单价，核对服务端总价、实付货款及实际交付件数。

快捷支付渠道用一个尚未展开的服务占位扮演支付凭证。付款回执记录 `payment_proof_id`，交付回执记录仓储服务的 `dispatch_note_id`。采购方随后申请开票，税务开票服务以 `role.tax-invoicing` 回调，验收断言核对电子发票号码和按实付货款派生的票面金额。

```sh
pnpm nx build cli
pnpm evidence check --workspace examples/commodity-rfp --scope context.commodity-order
pnpm evidence story --workspace examples/commodity-rfp --flow order-from-quotation --no-ai
pnpm evidence export --workspace examples/commodity-rfp --verify
```

建模参考见 [《8X Flow（下）· 多于一个例子》](https://time.geekbang.org/column/article/404292)。
