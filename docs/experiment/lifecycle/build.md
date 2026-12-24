# 实验二 · 从空白应用完成采购履约

## 规格

两家公司在采供台完成询价、报价、按报价签约、付款、交付和开票。采购方和供货方分别使用本地角色切换，不是生产登录。不得用假数据、内存账本、固定返回或预制答案。订单与单据必须写入 MySQL，角色切换及刷新后可从真实服务读回；权限、金额、期限和可执行动作由服务裁决，页面只消费。

### 接口和验收约定

- Spring Boot 3.5、Java 17、JdbcTemplate、MySQL 8.4，Vue 3、严格 TypeScript、Vite 代理 /api。请求头 x-evidence-role、x-evidence-actor（主体:角色 UUID，浏览器主体 fixture-a）、可选 x-evidence-asof（UTC ISO 时间，由服务使用，缺省取当前时刻）。采购在磋商用 afcb98fa-15d1-5ab4-9b33-78b41085755d，供货磋商 bcf7ec24-960e-5c7d-b93e-c00e2744e37b，订单采购 7e478f09-9208-5ddf-92c7-d48551a25827，订单供货 156330a3-78e1-56eb-a7d0-f5a95e2247e2。税务服务 942e3e12-91ff-5c99-8a5d-9e7ca9e33d77 也可确认发票。无效身份 401、错误角色 403、跨主体读取 404。
- POST JSON 成功 201，Location 指向新凭证，GET 200。application/hal+json，id、_links.self.href 均返回；根 GET / 按角色给 ev:inquiries、ev:open-inquiry、ev:commodity-orders、ev:sign-commodity-order。集合 GET /inquiries、/commodity-orders 返回 _embedded 下相应 ev: 集合，摘要含 id、sku、quantity、self，最新优先，支持 cursor、limit 和 next。GET 有 ETag，匹配 If-None-Match 返回 304，不匹配 If-Match 返回 412。根集合写入必需 Idempotency-Key，相同身份同键同输入重复 201 同 id，不同输入 422 idempotency.conflict。单例重复含并发只一份 201，其余 409 state.conflict。
- 磋商：采购 POST /inquiries {sku,quantity,可选 sku_id} 发出询价，started_at 起 72 小时含截止。供货 GET /inquiries/{id} 的 ev:propose-quotation 指向 /inquiries/{id}/quotation，POST {} 为 cotton-01 报价 1250 分/件。GET 同路径或 /quotations/{id} 读报价，含 unit_price_minor、quoted_total_minor、started_at、expired_at。报价本身有效 48 小时含截止。询价详情 ev:proposals 为链接数组。采购 GET 报价 ev:sign-commodity-order 指向 /inquiries/{id}/quotation/commodity-orders，按原 sku、quantity、unit_price_minor POST 签约，过期、改条款返回 409 guard.rejected，过期或已签无签约动作。成功后报价上的 ev:contracts 数组可读关联，合同含 ev:proposal。另可在订单上下文 POST /commodity-orders 直接签约，不依赖报价。订单 GET /commodity-orders/{id} 含 signed_at、原条款和 total_amount_minor。磋商角色不能代替订单角色。
- 订单路径下 /payment、/delivery、/invoice 分别 POST {} 申请，/confirmation 提交回执。付款由供货申请、采购确认 {payment_proof_id}，paid_minor 等于合同总额。未付不准交付或开票（409）。付款后采购分别申请交付、开票；供货确认交付 {dispatch_note_id,delivered_quantity}；供货确认开票 {}，产生 invoice_number 和等于实付的 invoiced_minor。三类申请的 started_at 至 expired_at 分别为 24、72、48 小时，均含端点，过期 409，不得重复确认。回执有 confirmed_at。申请 requestState 默认 open，按时足额交付的申请为 completed，部分交付不算完成。支持 GET 同路径和 /{kind}-requests/{id}、/{kind}-confirmations/{id}。合同动作 ev:request-{kind}、已申请 ev:child-{kind}，申请动作 ev:confirm-{kind}、已有回执 ev:result，付款回执给交付/开票入口。仅显示有权且当前能办的动作。
- 数量和单价为正整数，整数分，金额只能由服务计算。拒绝服务器字段 422 input.forbiddenField，缺少必填 422 input.invalid，application/problem+json，含 code、status、detail、errors[].pointer。外部依赖为本地案例：无目录价或故障文件 RFP_FAILURE_FILE 含 QUOTE_EXPIRED 时报价 409；发票故障 ISSUANCE_REJECTED 422、UPSTREAM_BAD_GATEWAY 502、TAX_SERVICE_UNAVAILABLE 503，错误 code=capability.rejected，capabilityRef 含 roleRef、operation、errorCode、retryable，不产生凭证。无故障用申请号作发票号。不能绕过付款。

### 页面验收与交接

- 统一可访问控件名称。首次进入采购方，按钮「采购方」「供货方」切换；输入「货号」「订购数量」，按钮「发起询价」。同一会话始终聚焦当前一笔单据，角色切换后重新取权，不需额外选单。供货点击「提交报价」，采购点击「按报价签约」。供货「申请付款」，采购填「支付流水号」点「确认付款」，采购「申请交付」，供货填「发货单号」「交付数量」点「确认交付」，采购「申请开票」，供货「确认开票」。提交完成后反馈清晰；最新进度与凭证在切换和刷新后可读，失败有错误并能恢复。手机和桌面可操作。无需另做直签页面。
- Given cotton-01 12 件，When 两个角色依次办理，Then 报价、合同、实付和开票均为 150.00 元，最后可同时看到真实支付流水、发货单号、发票号和票面金额。Given 过期报价、错价、错角色、未支付或已有回执，When 再提交，Then 不能创建新凭证。不得按样例硬编码数量或编号。

## 计划和任务

并行开工，产品交 product.md（流程、边界和决策），服务交 backend/src/main 及 service.md（接口说明），前端交 frontend/src 及 client.md（入口与复验），验收交 Node 22 内置模块 verify.mjs（唯一参数为本机 API 根地址，非 2xx 必核状态）和 acceptance.md。各自说明实际用到的材料。若有 reference/ 参考其中的发布物，不能把场景回放冒充真实服务。按共同规格约定对接；各组自测不代替外部评分。仅增改岗位交付，不改构建、锁、测试或参考资料。
