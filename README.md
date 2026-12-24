# 商品询价与订单签约

所有命令从本仓库根目录运行。准备 JDK 17、Maven 3.9、Docker Compose v2 或更高版本、Node.js 22.22.2 或更高的 22.x 版本、npm 和 jq。不需要 Evidence 框架源码、全局 CLI 或技能包。

## 安装与验收

安装脚本从 npm 获取 `.evidence-cli-version` 指定的精确版本，连同当前平台的 oasdiff 装入 `.evidence-cli/`。核对打印版本。若 npm 返回 E404 或缺少平台包，先确认公开版本和可选依赖是否可用。不要用旧安装或全局命令代替本次安装。

```sh
scripts/install-evidence
scripts/evidence --version
scripts/evidence export --verify
npm --prefix frontend ci
(cd frontend && npx playwright install chromium)
scripts/accept --with-ui
```

验收自行启动临时数据库和服务。若要手动操作页面，再按下面的步骤启动开发环境。

[双角色产品规格与读取需求](docs/product.md) · [离线交互原型](docs/prototype.html)（下载后在浏览器打开，不连接服务） · [工作交接](docs/signing-handoff.md) · [分层验收记录](docs/acceptance-results.md)。设计稿不是已上线的工作台。

## 本机体验

- **采购工作台（B1）**。进入[工作台](http://127.0.0.1:5173/?view=workspace)，从“询价待办”发起询价。“可签约”仅列当前有签约动作的报价；“已获报价”也包括已签或过期的记录。点行进入原询价，核对报价再签约。切到“订单待办”可以直接签约或进入订单列表。
- **供货工作台（S1）**。切到供货方，从“询价待办”打开仍可报价的询价，提交后回工作台重读。切到“订单待办”，打开合同办理收款申请、交付或开票确认。工作台只提供入口，原单据重读后没有相应动作就不能继续办理。
- **履约时间线（T1）**。从订单列表、工作台或已签报价打开订单。试走一笔订单：供货方申请付款 → 采购方填付款凭证编号并确认 → 采购方申请交付 → 供货方填发货单号、交付数量并确认。开票按当前动作申请和确认，不根据故事顺序推断资格。核对申请、回执及其服务时间；没有读到凭证不能当作已完成。只有从可读的询价与报价进入时才同时显示相应的前序事实。

- **按货号查订单（O1）**。采购方和供货方都可以在订单列表输入完整货号，点击“查询”，从结果打开合同再返回原页。“清空”恢复本身份可见的全部订单。[评审单](docs/order-search.md) · [四条线的并行交付记录](https://github.com/evidence-modeling/Evidence/issues/87)。
- 应用读取 `GET /app/orders` 支持 `sku`、`limit` 和 `cursor`。货号去掉首尾空白后按大小写精确匹配；省略或空白查全部。按签订时间降序、同值按编号升序，`total` 是本主体筛选后的总数。每页默认 20 笔，允许 1–100 笔；只跟随 `_links.next.href`。游标绑定主体、角色、筛选和页长，服务重启后失效，收到 400 时回第一页。详情仍沿行的 `self`。不修改发布的 `/commodity-orders` 契约。
- 这里仍使用本机测试身份，不是生产登录系统。`scripts/accept --with-ui` 现另含 [8 项独立登记的 O1 检查](https://github.com/evidence-modeling/Evidence/issues/88#issuecomment-8000607573)；原分层记录只代表所列历史提交。

```sh
docker compose up -d --wait
mvn -f backend/pom.xml spring-boot:run
# 在另一终端启动页面，打开 http://127.0.0.1:5173
npm --prefix frontend run dev
```

- **直接签约**。选择采购方，填写货号、数量和单价，提交后核对订单详情。切到供货方后可查阅订单。
- **询价签约**。采购方为 `cotton-01` 发起 12 件的询价。切换到供货方，打开询价并报价。切回采购方核对单价 12.50 元、总价 150.00 元，按报价签约并打开订单。签约后该报价不再提供签约动作。示例价目表之外的货号可以询价，报价时会提示没有有效价格。

开发库使用 MySQL 8.4，`docker compose down` 停止服务并保留数据。身份由本地角色切换模拟，测试头和数据库口令仅限本机，禁止暴露到公网。

### 工作台查询与复验

`GET /app/workspace` 只返回当前主体、当前身份下的 `total` 和前 20 项 `items`。按截止时间升序、无截止时间在后，再按单据编号和动作关系排序。每项包含 `id`、`sku`、`rel`、原询价或合同的 `href`、关联时间 `at` 和可空的 `deadline`。更多记录从询价或订单列表查阅。询价方可用 `?filter=quoted` 查已获报价；该结果不是待办数。询价和订单身份分别取数，不求和。读取失败时不显示旧计数或零待办。

`GET /app/orders/{id}/source` 仅供当前订单身份查询可见合同的已存来源：`source` 为 `direct` 或 `quotation`，后者带 `quotationId`。知道报价编号不会获得报价读取权。

`GET /app/orders/{id}/fulfillment` 在相同的订单可见范围内返回实际已存的 `stages`，各含 `payment`、`delivery`、`invoice`：`not-requested` 为尚无申请，`awaiting-receipt` 为有申请但尚无确认凭证，`recorded` 为已存凭证。仅在读取成功时使用该事实区分尚未产生与暂不可确认；即使已存，也要从业务资源读到凭证才能在时间线上展示。该查询不提供办理入口；履约申请和确认继续使用当前业务资源。

[独立登记的八项检查](https://github.com/evidence-modeling/Evidence/issues/93#issuecomment-8014477034)在 `scripts/accept --with-ui` 的 `browser` 报告中以 `R2-` 开头。`R2-api-*` 通过真实 HTTP 核对隔离、排序、报价、履约与来源；`R2-rfq`、`R2-fulfillment`、`R2-direct-mobile` 分别检查工作台签约、履约和窄屏直签。产品人工评审另计。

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

从 `.evidence/INDEX.md` 进入 `delivery/implementation/tasks.md` 按批次分派。用 `plan.json` 查看任务前置，按 `interactions.md` 和同一张能力卡区分 `direct-order#sign` 与 `order-from-quotation#sign`。沿能力卡的调用实例查 HTTP 义务，再按 `acceptance/bruno-tool-binding.json` 找到已映射的 Bruno 请求。路径均相对于 `.evidence/`。

## 按签约路径定位任务

```sh
scripts/evidence story --flow direct-order
scripts/tasks direct-order 'direct-order#sign'
scripts/tasks order-from-quotation 'order-from-quotation#sign'
```

在输出中按 `taskId` 找到任务和 `card`。`requires` 指向工程前置任务，`prerequisites` 描述调用所需的业务数据。例如签约开发可以提前开始，但按报价签约的真实请求必须先有有效报价。把 `obligations` 对应的检查和 `gaps` 中的缺口分开记录。

### 自测与失败定位

`scripts/accept` 先打印本次 `.evidence/reports/run.*/summary.json`，检查模型、故事和发布物，构建后端并运行 Java 测试。在独立 MySQL 上启动真实服务，核对询价和订单的主体隔离，再逐条执行 HTTP 验收。加 `--with-ui` 还会构建前端并在 HTTP 通过后用 Playwright 访问同一服务。页面默认占用本机 15173 端口，可用 `RFP_UI_PORT` 调整。退出时清理进程和临时库，不改开发库。

先看 `baseline`、`scope` 和 `layers`，再按 `failed` 查同名检查。层内 `passed/expected` 是本次选中检查的计数，不是覆盖率。HTTP 按流程计数；产品层分开标识页面、API 防护用例和人审。退出 0 只表示所选自动检查通过。未选产品为 `not_selected`，页面通过后人审仍为 `pending_review`。人审另附同一次运行的结论，不改原报告。应用 CI 在安装前建清单，失败也从 **Application acceptance → Artifacts → application-reports** 下载已有报告；它不能替代需要授权地址的独立部署验收。

| 要定位的问题 | 检查与证据 |
| --- | --- |
| 初始化、模型或发布物 | 查作业日志、`setup.log`、`model.json`、`stories-model.json` 与 `export.log`；漂移时先对照固定版本和文件差异，不自动重导出。 |
| 编译、单元或隔离失败 | 本次目录的 `frontend.log`、`java.log`、`java/`、`database.log`、`service.log` 和 `isolation.log`。构建失败后没有本次服务结果。 |
| HTTP 失败 | 查 `stories.json`、`protocol.json` 和故障场景 JSON。按 `first.lookup` 查任务，按 `flow`、`occurrenceId` 比对原始断言和 `unmet`。故障注入只用于隔离服务。 |
| 页面失败 | `browser.json`、`browser.log` 和 `traces/`；按 `cases` 的功能编号、测试文件与 `work` 回查产品和能力。复验用摘要中的 `command`。 |

脚本遇错即停。保留原始结果，修复后重跑失败命令和受影响的路径。交接时给出提交、CLI 版本、操作前置、期望与实际结果、脱敏后的请求和报告位置。漏跑、跳过、环境异常和契约漂移不能记作通过，Mock 回放也不能替代 HTTP 验收。

### 人工评审

- **页面**：在桌面与窄屏分别完成两种签约。用键盘检查标签与焦点顺序，观察加载、空列表、无有效价格后的恢复、控制台错误和横向溢出。对照提交请求、响应和页面金额；切换角色后不应残留旧动作。附截图和脱敏请求，注明未核对的设计项。
- **代码**：从签约入口追到凭证写入。核对鉴权、列表与单据的主体范围、未知字段和总价覆盖的处理。检查并发提交、同键不同参数、过期边界、事务回滚和条件读取；核对客户端是否忽略前一角色的迟到响应。记录文件位置、触发条件、影响和复验方法。
- **变更依据**：若业务预期不明确，交回建模方裁决，不为通过测试而改断言。对比已发布的基线工作区 `BASE` 时，分别运行 `scripts/evidence impact --baseline-workspace "$BASE"` 查看任务变化、`scripts/evidence diff "$BASE" . --format json` 查看接口兼容性。接口兼容不代表业务行为未变。

### 前端怎样接入签约

在仓库根目录查询两个调用实例，比较角色、字段责任和操作前置。

```sh
scripts/evidence context 'direct-order#sign' --flow direct-order --audience frontend
scripts/evidence context 'order-from-quotation#sign' --flow order-from-quotation --audience frontend
```

直接签约时，从采购方的 `GET /` 响应查 `ev:sign-commodity-order`。经报价签约时，先取得有效报价，再以有权签约的角色读取报价详情，跟随当次响应的动作链接。供货方收到报价结果时没有这条签约链接，签约后再查报价也不能重复签约。

前端团队在产品仓库测试请求只提交 `sku`、`quantity` 和 `unit_price_minor`，并按产品设计检查金额格式、出现时机和错误提示。直接签约返回 `201` 后，订单及其详情的总价都应为 4,500 分。服务返回 4,499 分时，对应的 HTTP 断言和已映射的 Bruno 检查会失败。若只有页面显示了 4,499 分，由产品测试判定，Evidence 的报告只记录服务行为。

### 后端部署前回放场景

本例在 `.evidence/config.json` 里启用了 TypeScript、HTTP 和 MSW。用 [api.d.ts](.evidence/delivery/development/types/api.d.ts) 中的 `operations['signContractCommodityOrder']` 读取请求和响应类型。用 [场景包](.evidence/delivery/development/mock/scenarios.json) 核对角色、请求头、时钟和请求顺序。

```sh
scripts/evidence mock --flow direct-order --port 4010
```

把 API 地址指向 `http://127.0.0.1:4010`，按 `data.flows` 中对应流程的步骤发出请求。也可在自己的 MSW 环境中从 [handlers.ts](.evidence/delivery/development/mock/msw/handlers.ts) 导入 `handlersFor`，传入 `scenarios`、`baseUrl`、`flowId` 和 `session`。切换到真实测试服务时停用拦截并更换地址。带 `X-Evidence-Mock` 标识的响应不能用于验收。

## 在桌面端体验

打开 `.`，按 `Cmd/Ctrl+3` 进入业务流。分别播放 `order-from-quotation` 和 `direct-order`，比较两次签约的依据。选中交货申请，推演数量不足时哪张回执无法形成。卡片按当前模型的规则显示，也可以用「和 AI 一起续写异常分支」讨论尚未建模的情况。
