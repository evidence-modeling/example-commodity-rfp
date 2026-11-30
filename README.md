# 商品询价与订单签约

供应商可以先报价，也可以按双方已有的价格直接接单。两条签约路径使用同一种商品订单，服务端按合同数量和每件单价派生总价，随后分别记录付款和交货。

| 协议或磋商 | 参与方 | 权责与凭证 |
| --- | --- | --- |
| 商品询价磋商 | 采购方、供货方 | 采购方按货号和数量发出询价书，有效期 72 小时。供货方回应单价，报价有效期 48 小时。 |
| 商品销售订单 | 采购方、供货方 | 供货方请求收款并出具交货回执，采购方确认付款并请求交货。经报价签约的订单可追溯至中选报价和询价书。 |

## 故事演练

| 故事 | 签约入口 | 金额断言 |
| --- | --- | --- |
| `order-from-quotation` | 在询价下选中报价后签约 | 12 件 × 1,250 分，订单总价 15,000 分。 |
| `direct-order` | 直接向 `/commodity-orders` 签约 | 3 件 × 1,500 分，订单总价 4,500 分。 |

两条故事分别从空业务记录开始。先尝试在签约请求中把 `total_amount_minor` 填为 1，预期返回 HTTP 422。随后只提交货号、数量和单价，核对服务端总价、实付货款及实际交付件数。

```sh
pnpm nx build cli
pnpm evidence check --workspace examples/commodity-rfp --scope context.commodity-order
pnpm evidence story --workspace examples/commodity-rfp --flow order-from-quotation --no-ai
pnpm evidence export --workspace examples/commodity-rfp --verify
```

建模参考见 [《8X Flow（下）· 多于一个例子》](https://time.geekbang.org/column/article/404292)。
