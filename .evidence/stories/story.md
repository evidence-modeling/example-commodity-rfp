# 业务故事

> 业务示例 · 非真实凭证

## 故事列表与分支

- **商品销售订单**
  - 直接签约 \(direct\-order\)
  - 经询价报价签约 \(order\-from\-quotation\)
- **商品询价磋商**
  - 经询价报价签约：商品询价磋商 \(order\-from\-quotation\-procurement\-negotiation\)

## 商品销售订单

<a id="story-direct-order"></a>

### 直接签约

**业务目标**：逐步核对直接签约中的单据流转、经办责任与履约依据。

#### 1. 采购方签署《商品订单合同》

2026年7月5日 12:00 UTC · 采购方（采购企业） → 供货方（供货企业）

[`signContractCommodityOrder`](../delivery/release/openapi.json#/paths/~1commodity-orders/post) · `ev:sign-commodity-order`

采购方与供货方签署《商品订单合同》，直接订购3件货号为 cotton\-01 的商品。合同单价为15元，合计45元。

##### 商品订单合同

- 订购数量：3 件
- 每件单价：¥15\.00
- 订购货号：cotton\-01
- 签订时间：2026年7月5日 12:00 UTC
- 订单总价：¥45\.00（按「订单总价按合同数量乘每件单价计算」自动核算）

> **协同待办**：待供货方接续货款支付申请。

#### 2. 供货方发出《货款支付申请》

2026年7月5日 13:00 UTC · 供货方（供货企业） → 采购方（采购企业）

[`requestRequestPayment`](../delivery/release/openapi.json#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/post) · `ev:request-payment`

- **承接第 1 步**：采购方签署《商品订单合同》

供货方根据《商品订单合同》向采购方发出《货款支付申请》，请付货款45元。付款申请有效至7月6日 13:00（UTC）。

##### 货款支付申请

- 发起时间：2026年7月5日 13:00 UTC
- 截止时间：2026年7月6日 13:00 UTC（按「货款支付申请自发起起 24 小时有效」自动核算）

> **协同待办**：待采购方于2026年7月6日 13:00 UTC前接续货款支付回执。

#### 3. 采购方出具《货款支付回执》

2026年7月5日 14:00 UTC · 采购方（采购企业） → 供货方（供货企业）

[`confirmConfirmationPayment`](../delivery/release/openapi.json#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/post) · `ev:confirm-payment`

- **承接第 2 步**：供货方发出《货款支付申请》

采购方按《货款支付申请》通过快捷支付渠道付款，取得《支付凭证》后向供货方出具《货款支付回执》。回执记载实付45元及对应的支付流水。

##### 货款支付回执

- 渠道支付凭证编号：direct\-order\-payment\-trace
- 确认时间：2026年7月5日 14:00 UTC
- 已付货款：¥45\.00（按「按合同总价支付货款」自动核算）

> **协同待办**：待采购方接续商品交付申请、发票开具申请。

#### 4. 采购方提交《商品交付申请》

2026年7月5日 15:00 UTC · 采购方（采购企业） → 供货方（供货企业）

[`requestRequestDelivery`](../delivery/release/openapi.json#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/post) · `ev:request-delivery`

- **承接第 3 步**：采购方出具《货款支付回执》

采购方凭《货款支付回执》向供货方提交《商品交付申请》，请求交付已付款的商品。申请截止时间为7月7日 03:00（UTC）。

##### 商品交付申请

- 发起时间：2026年7月5日 15:00 UTC
- 截止时间：2026年7月7日 03:00 UTC（按「商品交付申请自发起起 36 小时有效」自动核算）

> **协同待办**：待供货方于2026年7月7日 03:00 UTC前接续商品交付回执。

#### 5. 供货方出具《商品交付回执》

2026年7月6日 09:00 UTC · 供货方（供货企业） → 采购方（采购企业）

[`confirmConfirmationDelivery`](../delivery/release/openapi.json#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/post) · `ev:confirm-delivery`

- **承接第 4 步**：采购方提交《商品交付申请》

供货方根据《商品交付申请》，凭仓储履约服务出具的《发货单》完成3件商品交付，并向采购方出具《商品交付回执》。回执记载实际交付件数和发货单号。

##### 商品交付回执

- 实际交付件数：3
- 仓储发货单编号：direct\-order\-dispatch\-note
- 确认时间：2026年7月6日 09:00 UTC

> **协同待办**：待采购方接续发票开具申请。

#### 6. 采购方提交《发票开具申请》

2026年7月6日 10:00 UTC · 采购方（采购企业） → 供货方（供货企业）

[`requestRequestInvoice`](../delivery/release/openapi.json#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/post) · `ev:request-invoice`

- **承接第 3 步**：采购方出具《货款支付回执》
- **承接第 5 步**：供货方出具《商品交付回执》

采购方凭《货款支付回执》和《商品交付回执》向供货方提交《发票开具申请》，请求按实付的45元开票。申请有效至7月8日 10:00（UTC）。

##### 发票开具申请

- 发起时间：2026年7月6日 10:00 UTC
- 截止时间：2026年7月8日 10:00 UTC（按「发票开具申请自发起起 48 小时有效」自动核算）

> **协同待办**：待税务开票服务于2026年7月8日 10:00 UTC前接续发票开具确认。

#### 7. 税务开票服务出具《发票开具确认》

2026年7月6日 11:00 UTC · 税务开票服务 → 采购方（采购企业）

[`confirmConfirmationInvoice`](../delivery/release/openapi.json#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/post) · `ev:confirm-invoice`

- **承接第 6 步**：采购方提交《发票开具申请》

税务开票服务响应《发票开具申请》，开具《电子发票》，并将《发票开具确认》回传给采购方。确认单载明电子发票号码和45元票面金额。

##### 发票开具确认

- 确认时间：2026年7月6日 11:00 UTC
- 票面金额（分）：4500（由税务开票服务的「开具电子发票」提供）
- 电子发票号码：direct\-order\-invoice（由税务开票服务的「开具电子发票」提供）

<a id="story-order-from-quotation"></a>

### 经询价报价签约

**业务目标**：逐步核对经询价报价签约中的单据流转、经办责任与履约依据。

#### 1. 询价方签署《商品订单合同》

2026年7月2日 12:00 UTC · 询价方（采购企业） → 报价方（供货企业）

[`sign-from-proposal.quotationContractCommodityOrder`](../delivery/release/openapi.json#/paths/~1inquiries~1%7BinquiryId%7D~1quotation~1commodity-orders/post) · `ev:sign-commodity-order`


询价方在采购磋商渠道接受报价方的《商品报价单》，签署《商品订单合同》，订购12件货号为 cotton\-01 的商品。合同单价为12\.50元，合计150元。

##### 商品订单合同

- 订购数量：12 件
- 每件单价：¥12\.50
- 订购货号：cotton\-01
- 签订时间：2026年7月2日 12:00 UTC
- 订单总价：¥150\.00（按「订单总价按合同数量乘每件单价计算」自动核算）

> **协同待办**：待供货方接续货款支付申请。

#### 2. 供货方发出《货款支付申请》

2026年7月2日 13:00 UTC · 供货方（供货企业） → 采购方（采购企业）

[`requestRequestPayment`](../delivery/release/openapi.json#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/post) · `ev:request-payment`

- **承接第 1 步**：询价方签署《商品订单合同》

供货方根据《商品订单合同》向采购方发出《货款支付申请》，请付货款150元。付款申请有效至7月3日 13:00（UTC）。

##### 货款支付申请

- 发起时间：2026年7月2日 13:00 UTC
- 截止时间：2026年7月3日 13:00 UTC（按「货款支付申请自发起起 24 小时有效」自动核算）

> **协同待办**：待采购方于2026年7月3日 13:00 UTC前接续货款支付回执。

#### 3. 采购方出具《货款支付回执》

2026年7月2日 14:00 UTC · 采购方（采购企业） → 供货方（供货企业）

[`confirmConfirmationPayment`](../delivery/release/openapi.json#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/post) · `ev:confirm-payment`

- **承接第 2 步**：供货方发出《货款支付申请》

采购方按《货款支付申请》通过快捷支付渠道付款，取得《支付凭证》后向供货方出具《货款支付回执》。回执记载实付150元及对应的支付流水。

##### 货款支付回执

- 渠道支付凭证编号：order\-from\-quotation\-payment\-trace
- 确认时间：2026年7月2日 14:00 UTC
- 已付货款：¥150\.00（按「按合同总价支付货款」自动核算）

> **协同待办**：待采购方接续商品交付申请、发票开具申请。

#### 4. 采购方提交《商品交付申请》

2026年7月2日 15:00 UTC · 采购方（采购企业） → 供货方（供货企业）

[`requestRequestDelivery`](../delivery/release/openapi.json#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/post) · `ev:request-delivery`

- **承接第 3 步**：采购方出具《货款支付回执》

采购方凭《货款支付回执》向供货方提交《商品交付申请》，请求交付已付款的商品。申请截止时间为7月4日 03:00（UTC）。

##### 商品交付申请

- 发起时间：2026年7月2日 15:00 UTC
- 截止时间：2026年7月4日 03:00 UTC（按「商品交付申请自发起起 36 小时有效」自动核算）

> **协同待办**：待供货方于2026年7月4日 03:00 UTC前接续商品交付回执。

#### 5. 供货方出具《商品交付回执》

2026年7月3日 09:00 UTC · 供货方（供货企业） → 采购方（采购企业）

[`confirmConfirmationDelivery`](../delivery/release/openapi.json#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/post) · `ev:confirm-delivery`

- **承接第 4 步**：采购方提交《商品交付申请》

供货方根据《商品交付申请》，凭仓储履约服务出具的《发货单》完成12件商品交付，并向采购方出具《商品交付回执》。回执记载实际交付件数和发货单号。

##### 商品交付回执

- 实际交付件数：12
- 仓储发货单编号：order\-from\-quotation\-dispatch\-note
- 确认时间：2026年7月3日 09:00 UTC

> **协同待办**：待采购方接续发票开具申请。

#### 6. 采购方提交《发票开具申请》

2026年7月3日 10:00 UTC · 采购方（采购企业） → 供货方（供货企业）

[`requestRequestInvoice`](../delivery/release/openapi.json#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/post) · `ev:request-invoice`

- **承接第 3 步**：采购方出具《货款支付回执》
- **承接第 5 步**：供货方出具《商品交付回执》

采购方凭《货款支付回执》和《商品交付回执》向供货方提交《发票开具申请》，请求按实付的150元开票。申请有效至7月5日 10:00（UTC）。

##### 发票开具申请

- 发起时间：2026年7月3日 10:00 UTC
- 截止时间：2026年7月5日 10:00 UTC（按「发票开具申请自发起起 48 小时有效」自动核算）

> **协同待办**：待税务开票服务于2026年7月5日 10:00 UTC前接续发票开具确认。

#### 7. 税务开票服务出具《发票开具确认》

2026年7月3日 11:00 UTC · 税务开票服务 → 采购方（采购企业）

[`confirmConfirmationInvoice`](../delivery/release/openapi.json#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/post) · `ev:confirm-invoice`

- **承接第 6 步**：采购方提交《发票开具申请》

税务开票服务响应《发票开具申请》，开具《电子发票》，并将《发票开具确认》回传给采购方。确认单载明电子发票号码和150元票面金额。

##### 发票开具确认

- 确认时间：2026年7月3日 11:00 UTC
- 票面金额（分）：15000（由税务开票服务的「开具电子发票」提供）
- 电子发票号码：order\-from\-quotation\-invoice（由税务开票服务的「开具电子发票」提供）

## 商品询价磋商

<a id="story-order-from-quotation-procurement-negotiation"></a>

### 经询价报价签约：商品询价磋商

**业务目标**：逐步核对经询价报价签约：商品询价磋商中的单据流转、经办责任与履约依据。

#### 1. 询价方发出《商品询价书》

2026年7月2日 09:00 UTC · 询价方（采购企业） → 报价方（供货企业）

[`openRfpInquiry`](../delivery/release/openapi.json#/paths/~1inquiries/post) · `ev:open-inquiry`

询价方（采购企业）向报价方（供货企业）发出《商品询价书》，询问货号 cotton\-01 的12件商品如何计价。询价截止时间为7月5日 09:00（UTC）。

##### 商品询价书

- 订购数量：12 件
- 订购货号：cotton\-01
- 发起时间：2026年7月2日 09:00 UTC
- 截止时间：2026年7月5日 09:00 UTC（按「商品询价书自发起起 72 小时有效」自动核算）

> **协同待办**：待报价方于2026年7月5日 09:00 UTC前接续商品报价单。

#### 2. 报价方提交《商品报价单》

2026年7月2日 11:00 UTC · 报价方（供货企业） → 询价方（采购企业）

[`proposeProposalQuotation`](../delivery/release/openapi.json#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/post) · `ev:propose-quotation`

- **承接第 1 步**：询价方发出《商品询价书》

报价方就《商品询价书》向询价方提交《商品报价单》，每件12\.50元，12件共150元。须在7月3日 11:00（UTC）前签约。

##### 商品报价单

- 发起时间：2026年7月2日 11:00 UTC
- 整单报价金额（分）：15000（按「按询价数量和报价单价核算整单金额」自动核算）
- 每件单价：¥12\.50（由价格计算器的「核定报价单价」提供）
- 截止时间：2026年7月3日 11:00 UTC（按「商品报价单自发起起 24 小时有效」自动核算）
