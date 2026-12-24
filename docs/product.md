# 商品采购：从工作台找到下一张单据

[设计任务 #48][48] · [离线原型](prototype.html) · [交给 #49 的读取需求](#读取需求) · [双向追踪表](#双向追踪表) · [验收记录][results]

[按货号找订单（O1）](order-search.md)和[双工作台、履约时间线（B1/S1/T1）](../README.md#本机体验)使用真实服务。询价与订单各按当前身份查询，不合并两者的权限。原型只供评审导航、用词和操作反馈；演示数据、身份切换和模拟动作都不是授权依据或实测证据。本规格不新增竞价、审批、支付或授权规则，不修改发布物或 [#52 封存输入][52]。

依据是[案例发布基线 `48bd63d`][baseline]、[#53 双角色材料][context]及其 [Q1 独立试用][trial]。从 [INDEX][index] 到[业务故事][story]，再用[签约工作条目][handoff]核对模型 `commodity-rfp`、模型与策略摘要及 CLI `0.1.0-rc.1`；OpenAPI `0.0.0` 不能单独识别版本。已发布事实和业务条件到原件查，本页只确认产品选择、应用读取需求和体验验收标准。

## 目标、导航与用词

| 视角 | 首要问题与优先任务 | 入口和去向 |
| --- | --- | --- |
| 采购企业 | 哪些询价收到了报价、哪份报价当前能办理？签约后订单在哪、凭证出了没有？先查看待办，再发起询价或直接签约，然后查订单和履约。 | B1 → I1 → Q1 → O1 → T1；也可 B1 → D1 → 同一个 O1/T1。B1 可直接去 O1 列表。 |
| 供货企业 | 哪份询价等我报价？接下来哪张申请需要我办理？在哪核对回执？先看能办的事，再找已有单据。 | S1 → I1 → Q1 报价；S1 → O1 → T1 核对并办理。S1 可直接去 I1 或 O1 列表。 |

工作台始终标出当前企业/主体和经办身份。采购企业在磋商是**询价方**、在订单是**采购方**；供货企业分别是**报价方**和**供货方**；开票确认另有税务开票服务。企业视角用于组织导航，不把两个 `roleRef` 合并授权。正式页面从已认证上下文读取：换主体或身份，先清屏、清旧动作及分页游标，忽略迟到的旧响应，再拉取当前数据。跨上下文无权读取时保留已确认的成功反馈，不替用户授权。

统一用语：**询价**是要什么，**报价**是给出的条件，**签约**产生订单合同（不是进入确认页，也不是两次签字），**订单来源**是实际签约依据，**履约**是合同后的申请和结果，**凭证**是服务实际返回的合同、回执或开票确认。申请状态不是整个订单状态。“轮到我办理”以当前可见且可提交的动作作依据；没有动作仅表示本次响应未提供动作，不等于过期、已完成或轮到别人。

## 功能规格

| 功能 | 入口与操作 | 反馈、恢复、可观察标准 |
| --- | --- | --- |
| **B1 采购工作台** | 采购企业入口；看询价到报价、待办及订单入口；待办打开原单据，直签单独进入 D1。 | 空数据保留可用入口；有报价与可进入签约分开显示。点待办抵达同一单据；若刷新后动作消失，仍显示可见事实，不允许从卡片提交。 |
| **S1 供货工作台** | 供货企业入口；当前可报价的询价打开 I1 明细，订单待办打开 O1/T1 对应申请或凭证。 | 不把所有询价都称为等我报价。换主体、重读或断线时不显示旧待办、旧数量或旧动作；能回列表或重试读取。 |
| **I1 询价列表与发起** | B1/S1 → 列表 → 询价详情 → 可见报价；询价方沿当前入口发起，报价方从当前询价进入报价操作。 | 发起成功显示询价编号并可回详情；输入被拒定位字段并保留草稿；空列表不显示假记录。回列表保留同主体的筛选/翻页上下文。 |
| **Q1 报价详情与报价／按报价签约** | I1 详情进入报价或查看报价。询价方在报价详情先核对原询价与报价，再确认提交。报价方沿询价的实际动作发报价，不把签约动作交给报价方。 | 报价成功刷新原询价并展示已返回的报价。报价可见而动作缺失时显示“当前未提供签约动作”，可刷新或返回询价；原询价无法读取时标示资料不可用，不猜条款，暂不进入确认。确认中动作失效时重读，不重发、不转直签。签约成功按可读的 `Location` 进入 O1，否则保留成功反馈。 |
| **D1 直接签约** | B1 单独入口，核对独立填写的条款后沿当前根表示的直签动作提交；不从旧报价地址调用。 | 成功进入同一 O1 或保留成功反馈；输入拒绝回到原表单，动作失效刷新入口。已知直签的订单不出现虚构询价、报价及其链接。 |
| **O1 订单列表与详情** | 双方各自在当前订单身份下从工作台进列表或从签约成功进入详情；详阅订单合同、来源和 T1。 | 列表空、筛选无结果、详情不可访问和网络错误分别反馈，可清筛选、返回或重读。已知按报价签约可沿授权链接回溯；仅缺来源链接不能称为直签。两种入口打开同一详情结构。 |
| **T1 履约时间线** | 在 O1 中展示签约、可见的询价/报价依据、付款、交付、开票的申请和结果；双方从相应单据看凭证，沿当前资源的动作办理。 | 分开显示申请和凭证；无凭证时区分“不适用”“尚未产生”“暂不可确认/读取失败”。确认后刷新对应单据与待办；实际凭证出现才标已取得，不按故事顺序补齐，不猜当前经办人。 |

共用恢复：读取中的占位不是空数据；请求失败保留可操作的返回入口。`401` 引导重新认证，`403` 提示核对当前身份，`404` 统一为“当前无法访问”，不透露别的主体是否拥有单据。按 `application/problem+json` 的字段指针或详情反馈；状态冲突先刷新当前表示；暂时不可用允许主动重读。提交中防重复点击，提交失败保留可修改的输入；未知提交结果优先重新取得当前单据，不自动重发。金额显示用服务端返回值，真实提交与拒绝条件以[交互映射][map]、[OpenAPI][api]及[调用义务][accept]为准。

## 读取需求

### O1 首个交接项：在本主体的订单中按货号查找

**已确认，可独立交付给 [#49][49]；属应用查询，不是新的业务契约。** 发布的 `listContractCommodityOrder` 只支持 `cursor`、`limit`；基线 `OrderStore.page` 按 `sequence_no` 翻页，`OrderBook.vue` 沿 `next` 展示，没有全范围货号筛选。不按当前页做前端过滤，不将参数加进发布的业务 API。Web 页面复用现有 `readContractCommodityOrder` 作详情；工程团队决定应用查询的路由及表示形式。输入输出及验收如下：

| 项 | 可实施的要求 |
| --- | --- |
| 当前主体与保密范围 | 取服务端当前认证的**订单采购方或订单供货方**与主体，复用已成立的订单可见范围。先按此范围限制候选集，再筛选、计数、排序、分页。不接收界面传来的主体或角色作为授权参数；不把询价或报价身份当作订单身份。列表、计数、行链接及详情使用同一单据可见范围。仅返回匹配的可见订单及其列表字段，不返回其他主体的资料、数量、游标或可区分其存在的错误；不为补全数据查询跨主体报价。 |
| 字段与来源 | 每行：合同 `id`（编号）、`sku`（货号）、`quantity`（件数）、`signed_at`（签订时间）、`total_amount_minor`（总价，人民币分）、订单 `self`。取同一合同的已存事实，参考 `contract_commodity-order`；不要用客户输入、现价或报价补全。响应另有**同范围、同筛选、分页前**的精确 `total`，以及有下一页时的游标/链接。此列表不显示订单来源、不承载办理动作。 |
| 筛选 | 单个可选 `sku`；前后空白去除后为空＝全部，非空＝按货号原值精确、区分大小写匹配，不作模糊检索、不改变原货号。先筛选后分页；改变筛选或页大小回第一页，保留筛选的“清空”操作。 |
| 稳定排序 | `signed_at` 按时间点降序，同一时间按 `id` 字符串升序（区分大小写、非本地化），用同一排序键续页。不要从编号或页面次序推断签订时间。 |
| 分页边界 | 游标不透明，绑定当前主体、身份、筛选值和页大小；默认 `20`，允许整数 `1–100`。无游标从首行开始；下一页从游标行之后严格续读，最后一页不返回下一页。相同范围下无重叠、无漏项（固定数据集）；不承诺跨页快照。非法页大小、无效游标或与上下文不匹配返回 `400` 问题表示，不透露原因中涉及的主体或单据；页面可回第一页。上一页可用同一查询上下文已有页址；换主体不得复用。 |
| 空值、空页与错误 | 首次成功且 `total = 0`：未筛选显示“还没有订单”，筛选时显示“没有匹配的订单”并可清筛选。已续读的页因数据变化为空时可回第一页。旧集合摘要可能省略非必填字段，显示“查看详情”，不显示 `0` 或构造日期；本查询从合同事实返回明确字段，取数失败不是空集。直达一个不可访问的 `self` 不确认是否存在，沿正式详情接口处理。 |
| 跳转和动作来源 | 工作台 → 订单列表；点击行跟随 `self` 打开 O1 详情，然后从详情进入 T1。返回保留同上下文的筛选和页址。可操作能力仅来自当前详情、申请或回执表示的 HAL 链接，不使用列表行、计数或本地角色名授权。 |

**交付检查：** 用两个主体且覆盖双方订单身份，同主体建同货号同签订时间的多笔订单、另一货号，以及他主体同货号记录；以页大小 1 验证同值排序、跨页、`total`、末页、清筛选和无匹配。以另一主体重用游标及直接访问详情，均不能得到目标资料；切换身份后旧列表、计数、动作和迟到响应清除。至少一条记录从列表 `self` 到合同，页面数值与服务一致。#49 向客户端交查询契约，向 #51 交隔离与分页测试、真实页面结果；只用原型或场景包可准备客户端，不算通过。

### 其他读取入口：按功能交接

“复用”是按已发布资源读取；“聚合”只组合可见事实；业务裁决项单列在[分歧处理](#分歧处理)，不在应用查询中猜。单张单据无筛选、排序或分页。

| 功能 / 当前主体 | 读什么、怎样列 | 缺失含义、目的地与动作来源 | 分类 |
| --- | --- | --- | --- |
| B1 采购企业下当前获准的询价或订单身份 | 询价和报价来自 I1/Q1，订单与履约来自 O1/T1；“可办理”只收录针对具体单据、当前表示提供的动作，标明动作、单据编号和关联时间。询价中“已获报价”需读到报价；有报价和有签约动作分别筛选，不从单价或列表位置推断。 | 待办到 Q1 或 T1 对应单据，入口到 I1/O1/D1。无法读取的部分单列，不进“未收到”或待办计数；仅从实际返回的入口和单据取得动作。 | 复用入口；待办、筛选及总数需应用聚合。跨上下文能否同屏待业务裁决。 |
| S1 供货企业下当前获准的报价或订单身份 | 可报价询价来自当前详情 `ev:propose-quotation`；履约待办来自 O1/T1 中可用动作、具体申请或凭证。与 B1 共用待办取数约定。 | 跳 I1 询价或 T1 单据；缺动作不推断谁该办理，无法读取不计作“没有待办”。 | 复用入口；待办及总数需应用聚合。跨上下文授权待裁决。 |
| I1 询价方／报价方 | `GET /` → `ev:inquiries` → `_embedded` 的询价摘要，展示 `id/sku/quantity/started_at/expired_at`；从 `self` 读详情及可选规格 `sku_id`，从可见 `ev:proposals` 找报价。保留服务顺序，按其分页链接；不把当前页当作全量，不在既有集合加筛选。 | 摘要缺字段到详情；规格缺省不猜。无关联链接只显示“当前未见报价”，不能断言不存在。从根表示读 `ev:open-inquiry`，从询价详情读 `ev:propose-quotation`。到 Q1 看报价或办理报价。 | 集合、详情、动作已发布；B1/S1 的专用筛选不是原集合能力。 |
| Q1 询价方／报价方 | 沿 I1 的 `ev:proposals` 或已获准的报价 `self`。`proposal_quotation` 提供 `id/unit_price_minor/quoted_total_minor/started_at/expired_at`；`sku/quantity` 从关联 `rfp_inquiry` 取，报价入口用 `ev:rfp` 回读。 | 询价资料不可读则明确缺失，不填零或用报价倒算数量。只有询价方路径的当前报价提供动作时才可进入签约核对；最终提交由实时表示中的 `ev:sign-commodity-order` 引导。读到关联合同可沿 `ev:contracts`，签约成功沿可访问的 `Location` 进入 O1，均需当前权限。 | 复用发布资源；条款修改及身份衔接待裁决。 |
| D1 订单采购方 | 读取当前根表示的直签入口；核对表单只是用户输入，不读取或生成报价、也不展示预估的服务端总价当作结果。 | 缺入口则不可办理，刷新或回工作台；仅沿根的 `ev:sign-commodity-order`，成功后读 `Location`。 | 复用现有入口，供货方能否代办待裁决。 |
| O1 订单采购方／供货方 | 列表见上节。详情从当前可见 `self` 或 `Location` 读合同；有 `ev:proposal` 读报价后可沿 `ev:rfp` 尝试回查询价，不能跨上下文拼地址。 | 已知经过 D1 或实际来源记录为直签才显示“直接签约”；缺链接或关联读取失败时显示“来源暂不可确认”，不改状态。订单动作取详情，已有关联进入 T1。 | 详情复用；若需跨会话辨别来源，#49 只可聚合已存的来源事实，不从缺链接推断。 |
| T1 订单采购方／供货方 | 从 O1 合同的 `signed_at` 建签约节点；关联可读才展示询价/报价。跟随 `ev:child-payment`、`ev:child-delivery`、`ev:child-invoice` 取请求 `id/started_at/expired_at/requestState`，跟 `ev:result` 取各确认。按服务时间升序，同值按“询价、报价、签约、申请、确认”的展示次序、再按单据编号升序；无日期的提示单列，不当真实事件排序。单订单聚合不分页，无额外筛选。 | 从节点打开原单据；详情见支付确认 `confirmed_at/paid_minor/payment_proof_id`、交付确认 `confirmed_at/delivered_quantity/dispatch_note_id`、开票确认 `confirmed_at/invoice_number/invoiced_minor`，`tax_minor` 缺省则不展示。只在真实事实表明未生成时标“尚未产生”，已知直签的前序单据为“不适用”，被遮蔽或无法确定时不冒充未产生；读取失败可重试。申请或确认动作只取当前合同、申请或回执链接。 | 复用单据，需同范围聚合；开票时机、代办待业务裁决。 |

**待办展示约定（B1/S1）**：仅在有同一认证身份和主体的完整查询结果时显示计数。按可见关联的截止时间升序，无截止时间放末尾；同值按单据编号、动作关系名升序，展示前 20 条，列表入口可继续查阅。不得以汇总行的时间或顺序判断可办理资格；点击待办重读实际单据再操作。暂不做提醒推送或根据故事反推“等谁”的计时、分配逻辑。

### E3 签约、办理与凭证的判定

| 要判定什么 | 依据和页面行为 |
| --- | --- |
| **已经签约，接下来到哪里看** | 两条路径均以签约 POST 的 `201` 为成功，沿 `Location` 以当前获准的订单身份重读合同。Q1 从磋商切到详情由用户点击“查看已签订单”；历史报价仍可沿 `ev:contracts` 进入。订单不可访问时保留签约成功，不展示旧合同，不重发签约。直签回执里的 `ev:request-delivery`、`ev:request-invoice` 是发布契约要求的发现链接，不表示未付时可提交；按报价签约的回执有 `ev:proposal`，不提供三个履约申请动作。见 [工作条目][handoff]和[调用义务][accept]的 `direct-order#sign`、`order-from-quotation#sign`。 |
| **当前可以办理什么** | 单据重读后的合同或申请显示当前身份的办理动作；工作台只按同一业务条件给待办入口，不从签约回执凑待办。未确认付款时，订单详情与采购工作台都不提供申请交付或开票；即使手动沿直签回执的链接尝试提交，服务仍拒绝（`409`），不产生申请。付款确认后，采购方可从详情或相应待办发起尚不存在的申请；提交服务再次校验当前身份和条件。供货方沿其当前动作申请付款或确认可办理的交付、开票，工作台不替代详情的判断。 |
| **凭证尚未产生还是暂不可确认** | 订单双方从各自身份读取合同、申请和确认；只有真正读到单据才加入时间线。应用读取 `/app/orders/{id}/fulfillment` 只给本主体合同的已存事实：无申请时申请及凭证均尚未产生，有申请而未存确认时凭证尚未产生（即使当前身份或时间不允许操作）。缺动作不指示凭证是否存在。有关联但读取无权或失败，或缺少凭证链接且无明确未产生事实，显示“读取失败”或“暂不可确认”，不补造时间、编号、结果或操作；重新读取可以恢复。来源以已存记录为准；直签的询价/报价依据不适用，按报价签约但依据不可读时保留来源、不拼地址补读。 |

## 双向追踪表

按 [#50 最小引用][50]：版本见页首；能力按[清单][manifest]的 `data.slices[].operations[].operationId` 找 `file`，再在卡片的 `data.cases[]` 同查 `flowId + occurrenceId`，读 `step.route.operationId` 与义务。表内 `F#步骤` 即调用 ID，除派生流程外 `#` 前为流程 ID。以下简称只用于压缩表格：`N`＝`order-from-quotation-procurement-negotiation`，`Q`＝`order-from-quotation`，`D`＝`direct-order`，`RN`＝`read.context-procurement-negotiation-6d284460912e`，`RC`＝`read.context-commodity-order-6c9ecf5e9388`。`D/Q#x` 表示分别查两对引用，不是一个调用。

实现任务用[发布计划][plan]中 `implementation-task-` 后的唯一前缀表示，`c/s/v` 分别是客户端、服务、验证。用 `scripts/tasks FLOW OCCURRENCE` 从目标版本取全 ID、卡片、依赖和匹配义务；`requires` 是工程依赖，`prerequisites` 是场景前置。读操作的客户端任务可在对应 `read.context-*` 流程领取；不要把 `#discover` 当成单独客户端提交。表中应用聚合、展示或导航由 [#49][49] 领取，不另设任务库。纯体验行不借造能力或调用。

| 引用键 · 功能／页面 | 能力（清单定位操作） | 流程／调用 | 实现任务 | 验收依据／[#51][51] 结果 |
| --- | --- | --- | --- | --- |
| P-BS · B1/S1 工作台导航、空态、切换 | —，本页[信息架构](#目标导航与用词)及[待办展示](#读取需求) | — | [#49][49] 工作台及范围聚合 | E1、E3；[自动验收][workbench]：R2-rfq、R2-direct-mobile |
| N-L · I1 列表与询价详情，B1/S1 的询价数据 | `listRfpInquiry` / `readRfpInquiry` | `RN#get-1/-2`（列表）、`RN#get-7/-8`（详情） | 列表 `c:6ac0f97d/s:9c8d0a4e/v:20fe39e7`；详情 `c:bd5c9da3/s:4d46245f/v:1ba219f8` | [读取义务][accept]；E1、E3；[自动验收][workbench]：R2-api-isolation、R2-rfq |
| N-I · I1 发起，B1 入口 | `openRfpInquiry` | `N#inquire` | `c:acd55bfe/s:e812150b/v:2974a1ba` | [该调用义务][accept]；E1；[自动验收][workbench]：I1-Q1-O1 |
| N-Q · Q1 报价，I1 明细／S1 待办入口 | `readRfpInquiry` / `proposeProposalQuotation` / `read-from-rfp.inquiryProposalQuotation` | `N#quote#discover` / `N#quote` / `RN#get-3/-4` | 发现 `s:4d46245f/v:1ba219f8`；报价 `c:0e9164b6/s:03a66f20/v:76cc46dc`；关联读取 `c:bf5fcfe0/s:3d30f970/v:07b5c36b` | [报价及关联义务][accept]；E1、E3；[自动验收][workbench]：R2-rfq、Q1-mobile |
| Q-R · Q1 报价详情核对，B1 待办入口／O1、T1 来源回查 | `readProposalQuotation` | `Q#sign#discover`、`RN#get-5/-6` | `c:af9d616a/s:096ce199/v:9193ef00` | [发现与读取义务][accept]、[试用稿][trial]；E1、E3；[自动验收][workbench]：R2-api-quotations、R2-rfq |
| SIGN-Q · Q1 报价签约 → O1 合同与 T1 签约节点；B1 从工作台进入 | **共用签约卡**，此实例操作 `sign-from-proposal.quotationContractCommodityOrder` | `order-from-quotation` / `order-from-quotation#sign`（先查 `Q#sign#discover`） | 共用 `c:b89a82d0/s:22479d54/v:f433ea4b`，按该调用领取；[工作条目][handoff] | [报价签约义务][accept]；E1、E3；[自动验收][workbench]：R2-rfq、R2-api-source |
| SIGN-D · D1 直接签约 → 同一 O1 合同与 T1 签约节点；B1 独立入口 | **同一签约卡**，此实例操作 `signContractCommodityOrder` | `direct-order` / `direct-order#sign` | 共用 `c:b89a82d0/s:22479d54/v:f433ea4b`，按该调用领取；[工作条目][handoff] | [直签义务][accept]；E2、E3；[自动验收][workbench]：R2-direct-mobile、D1-O1 |
| O-L · O1 列表与详情；B1/S1 的订单数据、T1 父单据 | `listContractCommodityOrder` / `readContractCommodityOrder`；按货号查询是应用需求 | `RC#get-1/-2`（列表）、`RC#get-21/-22`（详情） | 列表 `c:7f1b37b9/s:7efb8c71/v:84a61b58`；详情 `c:89c3c7c8/s:36632e6f/v:f2d79e60`；[#49 应用查询][49] | [列表详情义务][accept]、[O1 读取需求](#o1-首个交接项在本主体的订单中按货号查找)；E1–E3；[自动验收][workbench]：O1-buyer、O1-supplier、O1-narrow、O1-api-* |
| O-R · Q1 报价的关联合同入口 → O1 详情 | `read-from-proposal.quotationContractCommodityOrder` | `read.context-procurement-negotiation-459f1e9bae1c` / 该流程的 `#get-1`、`#get-2` | `c:25121cf3/s:79970d63/v:910fd2da` | [关联读取义务][accept]；E1、E3；[自动验收][workbench]：I1-Q1-O1、R2-api-source |
| T-P · T1 付款；B1/S1 履约待办 | `requestRequestPayment` / `confirmConfirmationPayment`；申请、结果关联读取 `read-from-contract.commodity-orderRequestPayment` / `read-from-request.paymentConfirmationPayment` | `D/Q#bill`、`D/Q#pay`；`RC#get-7/-8`、`RC#get-13/-14` | 按调用用 `scripts/tasks`；[#49][49] 聚合 | [付款义务][accept]；E3；[自动验收][workbench]：R2-api-fulfillment、R2-fulfillment |
| T-D · T1 交付；B1/S1 履约待办 | `requestRequestDelivery` / `confirmConfirmationDelivery`；关联读取 `read-from-contract.commodity-orderRequestDelivery` / `read-from-request.deliveryConfirmationDelivery` | `D/Q#ship`、`D/Q#deliver`；`RC#get-3/-4`、`RC#get-9/-10` | 按调用用 `scripts/tasks`；[#49][49] 聚合 | [交付义务][accept]；E3；[自动验收][workbench]：R2-api-fulfillment、R2-fulfillment |
| T-I · T1 开票；B1/S1 履约单据 | `requestRequestInvoice` / `confirmConfirmationInvoice`；关联读取 `read-from-contract.commodity-orderRequestInvoice` / `read-from-request.invoiceConfirmationInvoice` | `D/Q#invoice`、`D/Q#issued`；`RC#get-5/-6`、`RC#get-11/-12` | 按调用用 `scripts/tasks`；[#49][49] 聚合 | [开票义务][accept]；E3；[自动验收][workbench]：R2-api-fulfillment、R2-fulfillment |

**怎样反查：** 从 Q1 报价详情先找 `Q-R` 读当次动作，再找 `SIGN-Q` 的 `order-from-quotation#sign`；从共用签约卡、任一签约 `operationId` 或任务 `implementation-task-f433ea4b…` 查 `SIGN-Q`、`SIGN-D`，分别回 Q1 与 D1，沿表回 B1、O1、T1。报价有效期变动从报价卡查 `N-Q`、`Q-R`，再看 B1/S1 待办与 `SIGN-Q` 的失效恢复，核对 O1/T1 来源展示，保留 `SIGN-D` 共卡回归但不加报价前置。报告从 `flow + occurrenceId` 或功能 ID 定位相同行；同一能力多调用、同一功能多卡、同一真实页面覆盖两种签约均保留，不以任一路径替代另一条。

## 演示与正式验收

上表按功能关联 [a2ee139 的自动验收][workbench]。用例编号说明哪些路径跑过，不代表整行需求或人工评审均通过。复验其他版本时，从 `scripts/accept --with-ui` 的 `layers.product.checks` 按以下编号查本次结果，不沿用[旧报告][results]。详见[工作台查询与复验](../README.md#工作台查询与复验)。

| 从功能查验收 | 真实服务检查 | 页面检查 |
| --- | --- | --- |
| [B1 采购工作台](https://github.com/evidence-modeling/Evidence/issues/93) / [S1 供货工作台](https://github.com/evidence-modeling/Evidence/issues/95) → P-BS、N-L、N-Q、Q-R、SIGN-Q | `R2-api-isolation`、`R2-api-ranking`、`R2-api-quotations` | `R2-rfq`：按当前身份进入询报价，签约后回看报价与动作 |
| [T1 履约时间线](https://github.com/evidence-modeling/Evidence/issues/94) → O-L、O-R、T-P、T-D、T-I | `R2-api-source`、`R2-api-fulfillment` | `R2-fulfillment`：从工作台打开原合同，办理并核对凭证；`R2-direct-mobile`：窄屏直签与缺失凭证 |

下列是**评审脚本和验收标准，不是已跑结果**。打开[离线原型](prototype.html)，只用标注的演示数据与角色切换；可从空态跑两次路径，再看边界状态。#49 在真实工作台复验并补录结果，不回写原型来证明授权或服务行为。

| 标准 | 评审步骤与可观察结果 |
| --- | --- |
| **E1 按报价签约** | 从空盘进入 B1，发起询价，I1 能看到单号；切到 S1，由该询价进入 Q1 报价；切回 B1，区分“已获报价”和当前签约动作；打开 Q1、核对条款并确认，进入 O1。双方各用自己的订单身份从列表重开同一订单，核对合同与来源；返回 Q1 重读不再有已消费的签约动作。 |
| **E2 直接签约** | 从 B1 进 D1，不先创建询价或报价。确认后进入同一 O1；双方能各自查看。来源显示直签，没有虚构询价、报价或跳转；T1 仍可查看合同和已有申请/凭证。 |
| **E3 异常与可用性** | 原型独立评审：体验报价无动作、直签无报价来源、履约凭证未产生，检查桌面和窄屏布局、键盘能发现入口、确认、回退。正式应用另验核对期间失效、成功后当前身份读不到订单、缺凭证与读取失败的区别、待办重读、清空与分页、切换主体不泄漏。加载和成功反馈可感知，页面无横向遮挡及异常控制台报错。API 范围隔离和真实 HTTP 断言只看真实服务证据。 |

正式复验在案例根执行 `scripts/accept --with-ui`；每次从脚本打印的 `.evidence/reports/run.*/summary.json` 及原始报告取证，在[验收记录][results]核对案例提交、发布依据、工具/环境和范围。`layers.model` 查发布一致性，`layers.business` 对调用和义务，`layers.engineering` 对查询隔离和实现任务，`layers.product` 对功能 ID、真实页面及人工评审。分别看每层的 `status`、`checks`；不带 `--with-ui` 的产品层为 `not_selected`，待人工评审为 `pending_review`。未实测的 #49 功能继续标待验证；不把自动用例通过、旧版、演练、Mock 或原型当作本版整体通过。

## 分歧处理

以下记录本规格对 [Q1 试用][trial]、[#53 材料][context]和发布物的处理，不表示业务评审已裁决。#53 可据此改进阅读示例；真正的权限、字段责任与拒绝规则只由业务负责人认定。

| 状态 / 依据 | 决定或待问事项 | 裁决人、阻塞及可继续工作 |
| --- | --- | --- |
| **采纳（Q1）** · [试用两态与恢复][trial] | 保留“先核对，后确认”。无签约动作不等于过期，不转直签；先查当前详情，失效则重读。 | 产品决定；Q1 只读、核对和恢复可以实现，不改业务验收。 |
| **纠正后采纳（Q1）** · [#53 复核][53]、[OpenAPI][api] | 试用初稿没有说明货号、件数来源；两字段从原询价读，不属于报价。不从报价金额倒算。关联不可读时显示资料不可用，暂不进入确认。 | 产品与客户端按实际单据改；把这项易误读与缺失反馈给 #53，采用已补的阅读示例，现阶段无新增 CLI/MCP 的证据。 |
| **采纳（B1/S1、O1/T1）** · [功能规格](#功能规格)、[读取需求](#读取需求) | 先显示当前可办理事项并跳原单据，保留 O1 单独入口。来源和凭证只展示有证据的事实，O1 货号查询不依赖待办。 | 产品决定；#49 可先做 O1 和单身份页面。 |
| **产品待定（B1/S1）** | 是否设置提醒、何时提醒、是否做专门的“等对方”队列，等真实工作台评审；目前仅显示可见事实与可办入口，按本页已定次序展示。 | 产品负责人根据任务评审裁决，不阻塞列表、单身份待办或签约。 |
| **回流业务（B1/S1、Q1、D1、O1/T1）** · [#53 身份待决][context] | 同一主体的询价/订单身份如何关联、是否允许供货方直签代办或确认开票、什么时候可以跨上下文看前序单据？静态映射与故事不足以答。 | 业务负责人明确授权并发布可判定依据；阻塞自动跨身份、扩展代办及跨角色补读。各已授权身份、同范围 O1 与真实 HAL 导航继续，不开放额外入口。 |
| **回流业务（Q1）** · [#53 条款待决][context]、[试用核对][trial] | 报价签约货号/件数需否与询价一致、改变后如何计算？现有实例与应用实现不能替代发布规则。 | 业务负责人裁决；阻塞修改条款的产品入口。Q1 先供核对原询价条款，改条款需求回业务，不将 UI 只读升级为服务拒绝规则。 |
| **回流业务（T1、B1/S1）** · [#53 开票待决][context] | 开票的故事依赖和动作出现时序不一致，未交付能否申请？ | 业务负责人确认动作与拒绝义务；阻塞自定义时机文案、提醒和资格派生。照当前可见动作与凭证展示，服务仍是最终裁决。 |

按 [#50 交接约定][50]区分两类变化。**预期不变**：先用失败报告对齐提交、调用与断言；响应错交服务，响应正确而显示错交客户端，保持预期不变，复验表中受影响路径。**预期有争议或确需变化**：记录可复现例、冲突出处、裁决方、决定及版本；业务决定重新发布后，用 `evidence impact` 查任务、`evidence diff` 查兼容性，再用本表反查页面与验收。即便 API 无差异也重验受影响行为。交回 [#53][53] 的业务疑问附相应流程和调用，把恢复文案、排序、导航等体验决定留在这里；将实际改动、受影响与未受影响项及理由、复验结果和不可沿用的旧证据回贴到任务与 [#51 记录][results]。[既有演练][drills]用于解释定位方法，不是本版产品验收。

[48]: https://github.com/evidence-modeling/Evidence/issues/48
[49]: https://github.com/evidence-modeling/Evidence/issues/49
[50]: https://github.com/evidence-modeling/Evidence/issues/50#issuecomment-7997153681
[51]: https://github.com/evidence-modeling/Evidence/issues/51
[52]: https://github.com/evidence-modeling/Evidence/issues/52#issuecomment-7997152533
[53]: https://github.com/evidence-modeling/Evidence/issues/53#issuecomment-7998492872
[baseline]: https://github.com/evidence-modeling/example-commodity-rfp/tree/48bd63d77ef59af2b37171bc6e261b297c7f0557/.evidence
[context]: https://github.com/evidence-modeling/example-commodity-rfp/blob/f1894b673524f0155cd0de85306c19b395f24c0f/docs/product-context.md
[trial]: https://github.com/evidence-modeling/example-commodity-rfp/blob/f1894b673524f0155cd0de85306c19b395f24c0f/docs/quotation-review.md
[handoff]: signing-handoff.md
[drills]: change-drills.md
[results]: acceptance-results.md
[workbench]: acceptance-results.md#工作台与履约时间线
[index]: ../.evidence/INDEX.md
[story]: ../.evidence/stories/story.md
[api]: ../.evidence/delivery/release/openapi.json
[map]: ../.evidence/delivery/release/interaction-map.json
[manifest]: ../.evidence/delivery/implementation/manifest.json
[plan]: ../.evidence/delivery/implementation/plan.json
[accept]: ../.evidence/acceptance/evidence-acceptance.json
