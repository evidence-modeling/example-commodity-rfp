# 服务交接：按签约来源读取商品订单

- 入口：使用根资源的 `_links['ev:commodity-orders'].href`（`/commodity-orders`）。新页面首次请求 `GET /commodity-orders?source=all`；其它两项为 `?source=direct`（直接签约）、`?source=quotation`（按报价签约）。接受 `application/hal+json`，用当前订单角色的 `x-evidence-role` 和 `x-evidence-actor: <主体>:<同一角色 ID>`。采购及供货角色各自沿用原订单读取凭据，不使用询价或报价角色的凭据。没有 `source` 的旧请求仍按原契约查全部，包括未改动的旧游标格式和链接。
- 默认每页 20 条，可选 `limit=1` 至 `100`，如 `GET /commodity-orders?source=quotation&limit=2`。`_embedded['ev:commodity-orders']` 是数组，摘要形状不变（`id`、`signed_at`、`sku`、`quantity`、`unit_price_minor`、`total_amount_minor`、`_links`）。不要从单条摘要判断来源：摘要没有 `ev:proposal` 不代表直签。服务按主体与合同的实际报价关联筛选，再按原列表 `sequence_no` 倒序分页，不查报价有效期、不逐行查详情。
- 照原样跟随 `_links.next.href`，不要解析或跨条件复用 `nextCursor`。例如 `_links.next.href` 形如 `/commodity-orders?cursor=quotation.<合同ID>&limit=2&source=quotation`；`_links.first.href` 保留来源和页长，`_links.search` 在新请求中保留来源并提供分页模板。切换来源重新请求首屏，不发送 `cursor`；同一主体详情返回可保留原列表请求及翻页链接。末页没有 `_links.next` 且 `nextCursor` 为 `null`；无匹配是 `200`、空数组及末页语义。
- 详情：访问该摘要的 `_links.self.href`（`/commodity-orders/{id}`），继续使用同一订单角色。以详情的 `id` 核对合同编号，`total_amount_minor` 为整数分（例如 2500 即 25.00 元），由数量乘单价决定。详情及其履约动作、直接签约和报价签约均不改。
- 错误：无效来源或游标（包括旧条件游标拼到新条件、锚点不属于当前主体或来源）、无效 `limit` 为 `400 request.malformed`；无效身份是 `401 auth.unauthenticated`；有身份但非订单角色是 `403 role.forbidden`；按现有订单权限无法找到详情是 `404 resource.missing`。错误为 `application/problem+json`，不要当成空集。

示例：`GET /commodity-orders?source=quotation&limit=1` 在当前主体还有下一笔匹配时，返回 `200`（以下仅摘录相关 HAL 字段）：

```json
{
  "_links": {
    "first": {"href": "/commodity-orders?limit=1&source=quotation"},
    "next": {"href": "/commodity-orders?cursor=quotation.10b9d011-05d8-4e05-b2ba-7b4ddd600a1c&limit=1&source=quotation"}
  },
  "_embedded": {"ev:commodity-orders": [{
    "id": "10b9d011-05d8-4e05-b2ba-7b4ddd600a1c",
    "signed_at": "2026-01-02T03:04:05Z",
    "sku": "SKU-1",
    "quantity": 2,
    "unit_price_minor": 1250,
    "total_amount_minor": 2500,
    "_links": {"self": {"href": "/commodity-orders/10b9d011-05d8-4e05-b2ba-7b4ddd600a1c"}}
  }]},
  "nextCursor": "quotation.10b9d011-05d8-4e05-b2ba-7b4ddd600a1c"
}
```

依据：`brief.md`、`sdd/{spec,plan,tasks}.md`；现有 `FixtureIdentity`、`Caller`、`OrderController`、`OrderService`、`OrderStore`、`Hal`、`Rejection`、`InquiryService`、`InquiryStore`，以及 `schema.sql`。报价签约事务把合同写入 `commodity_orders` 并关联到 `quotations.contract_id`；唯一键和外键把关联限定在同一主体。包内无 `reference/`，无待裁决业务问题。

Q1（协调决定）：沿用现有整数分的 API 和页面金额表示、读写范围，不改变 JSON 类型、输入或计算规则。超出 JavaScript 安全整数范围的数字在现有客户端存在精度风险，该边界不在本轮增量验证范围。
已检查：对五个改动的 Java 文件执行静态语法扫描，未发现 Java 解析错误节点；未安装依赖。Maven 构建、真实 MySQL 请求、分页、浏览器与既有契约回归留待协调人统一验证。