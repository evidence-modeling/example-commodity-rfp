# 服务交接：按签约来源读订单

## 调用约定

应用沿用订单首页 HAL 的 `ev:commodity-orders`（`/commodity-orders`），在首屏地址加 `source=all`（全部）、`source=direct`（直接签约）或 `source=quotation`（按报价签约）；参数区分大小写。可选 `limit` 为 1–100，默认 20。无 `source` 时兼容既有列表及旧游标；应用三种条件都显式传 `source`。Vite 前端仍用原有 `/api` 代理。三个首屏请求示例：

```http
GET /commodity-orders?source=all
GET /commodity-orders?source=direct&limit=2
GET /commodity-orders?source=quotation&limit=2
```

请求仍使用 `Accept: application/hal+json`、匹配的 `x-evidence-actor: <主体>:<订单角色 ID>` 和 `x-evidence-role: <订单角色 ID>`。按当前订单上下文的采购方或供货方请求，不使用询价方/报价方凭据。后续原样跟随 `_links.next.href`，不要解析或拼接 `nextCursor`；切换条件从不带 `cursor` 的请求开始。服务端筛选整个已授权集合，再按原列表的 `sequence_no DESC` 顺序游标分页；游标绑定来源且必须属于当前主体和对应集合，不是授权凭据。旧链接只能用于旧条件。无下一页时没有 `_links.next`，`nextCursor` 为 `null`。`first`、`self`、`search` 和 `next` 保留本次来源。

成功响应 `200 application/hal+json`（节选，示例页长 1，下面还有一条匹配订单）：

```json
{
  "_links": {
    "self": {"href":"/commodity-orders?source=quotation&limit=1"},
    "first": {"href":"/commodity-orders?source=quotation&limit=1"},
    "next": {"href":"/commodity-orders?source=quotation&cursor=quotation:11111111-1111-4111-8111-111111111111&limit=1"}
  },
  "_embedded": {"ev:commodity-orders": [{
    "id":"11111111-1111-4111-8111-111111111111", "sku":"对账示例", "signed_at":"2026-01-01T00:00:00Z",
    "quantity":2, "unit_price_minor":1250, "total_amount_minor":2500,
    "_links":{"self":{"href":"/commodity-orders/11111111-1111-4111-8111-111111111111"}}
  }]},
  "nextCursor":"quotation:11111111-1111-4111-8111-111111111111"
}
```

以相同订单凭据跟随每行 `_links.self.href` 打开原订单；核对 `id` 和 `total_amount_minor`（整数分，示例显示为 25.00 元）。摘要不承诺报价链接；详情的报价链接也不是重新签约的入口或授权。空集为 `200`、`_embedded["ev:commodity-orders"]: []`、无 `next`。身份缺失或不匹配为 `401`，角色不允许为 `403`，越主体或不存在的详情为 `404`；无效来源、页长或游标为 `400`，不是空集。网络或服务错误也不是空集，重试原失败请求。

## 实现依据与边界

只扩展应用列表的读取，不改无参数的核心 HAL、发布契约、详情、写入、履约、授权及计价。`quotations.(tenant, contract_id)` 是已成立订单的关联，按同一主体且与订单 ID 相等判断，不看报价期限、相似条款或签约人。关联缺失才是直接签约；读列表不逐行请求详情。采购与供货角色复用 `Caller.requireTradingParty()` 与现有订单的 tenant 范围。金额沿用 `Order.Terms.totalMinor()`；签约仍只接收原有字段，总价不能覆盖。

使用材料：`brief.md`、`sdd/{spec,plan,tasks}.md`、`reference/hand-off.md`；用随包 `reference/scripts/tasks` 复核了 `direct-order#sign` 与 `order-from-quotation#sign` 的调用定位及计划和清单的来源一致性，未执行文末练习。实现依据是 `backend/src/main` 中既有订单、询报价、身份与表结构；代理入口依据 `frontend/vite.config.ts`。

五份变更 Java 文件已按 Java 17 完成语法解析（不做类型链接或构建）。无待裁决事项；未在本岗位运行应用、真实 MySQL、两类签约链路、跨页或浏览器，留给统一集成复验。
