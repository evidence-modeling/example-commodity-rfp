# 签约验收：服务正确与页面正确分开判定

[应用与脚本 `4523d52`](https://github.com/evidence-modeling/example-commodity-rfp/tree/4523d527799b186877d6dbfb3146ccb33200ef56) · [同提交的应用 CI 与原始报告](https://github.com/evidence-modeling/example-commodity-rfp/actions/runs/51377032050) · [签约工作条目](signing-handoff.md) · [产品追踪表](product.md#双向追踪表) · [验收任务 #51](https://github.com/evidence-modeling/Evidence/issues/51)

## 工作台与履约时间线

[集成提交 a2ee139](https://github.com/evidence-modeling/example-commodity-rfp/tree/a2ee1398cdcb00e3dfbc5dac941164faeb122d29) · [应用 CI](https://github.com/evidence-modeling/example-commodity-rfp/actions/runs/51474558042) · [原始报告](https://github.com/evidence-modeling/example-commodity-rfp/actions/runs/51474558042/artifacts/17721573276) · [功能与用例](product.md#双向追踪表)

在这次干净检出的 `scripts/accept --with-ui` 报告中，模型 5/5、工程 17/17、业务 117/117。产品 22/23，状态为 `pending_review`：22 项 Playwright 自动检查通过，其中 10 项页面、12 项 API；尚缺人工评审。按 `summary.json → layers.product.checks` 的用例编号回查：

- D1、I1、Q1：原有 4 项页面和 2 项报价防护检查在此提交重跑。
- O1：5 项 API 检查核对范围、翻页、游标、筛选和拒绝；采购、供货和窄屏 3 项页面检查验证按货号查询与回读合同。
- B1、S1、T1：5 项 API 检查核对隔离、排序、报价、履约动作与来源。3 项页面检查覆盖工作台询报价签约、双角色办理并回读三类凭证，以及窄屏直签。没有据此认定所有异常恢复、键盘体验或生产授权都已验证。

[独立部署验收](https://github.com/evidence-modeling/example-commodity-rfp/actions/runs/51474568940)缺少获授权的测试地址，未发出请求。上述应用结果不能替代部署验收，也不适用于后续修改。

## 同一提交的两次独立运行

以下为旧版 `4523d52` 的分层演练，不含工作台。

以下是两次本机执行的 `summary.json` 摘录。两次均为干净检出，使用独立的 MySQL 8.4 和实际 Spring Boot 服务，没有启用 Mock。模型、策略摘要同工作条目，验收计划 SHA-256 为 `7eb1e54e53e07b808a63aac31775f71fa590f81494089535ab9c56371912bc7b`。环境：macOS arm64、Node 22.23.4、npm 10.9.9、Evidence CLI 0.1.0-rc.1、Temurin 17.0.21、Maven 3.9.16、Docker Compose 5.6.1、jq 1.7.1；页面使用 Playwright 1.66.1 的 Chromium。CI 使用自己的环境和独立报告，不与本机拼接。

| 层 | `scripts/accept` · `run.V7lQFD` | `scripts/accept --with-ui` · `run.GdBHdf` |
| --- | --- | --- |
| 模型 | `passed` 5/5：检查、3 条故事、导出一致 | `passed` 5/5 |
| 工程 | `passed` 14/14：环境、10 项 Java、服务启动、询价与订单两项隔离 | `passed` 15/15，另含前端类型检查与构建 |
| 业务 | `passed` 117/117，8,873 项义务有通过证据 | `passed` 117/117，8,873 项义务有通过证据 |
| 产品 | `not_selected`，没有页面结论 | `pending_review` 6/7：4 个页面用例、2 个 API 防护用例通过；1 项人审待办 |
| 命令 | 退出 0，`automated_passed` | 退出 0，`automated_passed`，**不是完整产品验收通过** |

业务层按计划逐个核对流程、调用顺序、状态和义务 ID。6 个故事与读取流程、107 个协议反例、4 个隔离故障场景合计 117 个。`stories.json` 中 `direct-order#sign` 返回 201，预期与实收均为 4,500 分；`order-from-quotation#sign` 返回 201，均为 15,000 分。真实服务中，两个不同主体分别验证了自有记录可列可读、另一主体列表为空且详情返回 404。尚未验证 #49 的聚合计数和跨页范围。

### 按功能回查

- **D1 → O1**：`D1-O1` 在桌面直签并切换供货方重读同一份合同；`D1-mobile` 在 375×812 纠正单价。页面直签用 3 × 12.34 元，不能照搬 HTTP 故事的金额。
- **I1 → Q1 → O1**：`I1-Q1-O1` 在桌面询价、切换报价、签约并从历史询价重开合同；`Q1-mobile` 在 375×812 验证无目录价后可退回。四项页面用例均监测未捕获异常与控制台错误。另两项 `Q1-expiry`、`Q1-terms` 是通过请求验证报价和条款的防护，不算操作过页面。
- **B1、S1、T1 及新查询**：正式工作台、待办、时间线和按货号跨页查找尚待 [#49](https://github.com/evidence-modeling/Evidence/issues/49)。上面实测的是已有页面，不是全部新设计。人工评审按 [README](../README.md#人工评审) 另附同一运行的证据。未执行独立部署地址的 DoD。

**原型单独评审。** 在 Chromium 1440×900 与 390×844 打开[离线原型](prototype.html)，从空数据完成 E1、E2：经供货工作台报价、采购工作台核对、双方从订单列表重开同一合同；直签进入相同详情，没有询价与报价来源。E3 检查了空表单、键盘打开与退出核对、已签不可重签、无动作、关联询价不可读、凭证尚未产生和三种已有凭证展开。所查视图无页面横向溢出或控制台异常。成功后没有订单读取权的状态仍须在正式应用复验。这些观察不证明授权、接口或真实数据正确。

## 六次隔离演练

各自在独立工作区只改表中一处，执行 `scripts/accept --with-ui`，不改发布的验收预期。六次命令均退出 **1**；已通过的层保留，不把没运行的部分算成功。

| 输入变化 | 首个失败检查与判定 | 后续证据 |
| --- | --- | --- |
| OpenAPI 增加一个空格 | `export` → `contract_drift`，`export.log` 指向发布文件 | 构建、HTTP、页面均未运行 |
| `OrderTest` 故意断言错误的错误码 | `java` → `assertion_failed`，9/10 | 前端构建、服务、HTTP、页面均未运行 |
| 服务端口指定为无效字符串 | `database` → `environment_error`，查 `service.log` | 隔离检查、HTTP、页面均未运行 |
| `Hal.terms` 响应总额多 1 分 | `stories` → `assertion_failed`，1/117 有通过证据 | 协议与故障分组、页面未运行 |
| `OrderReceipt.vue` 仅在显示时多 1 分 | `browser` → `assertion_failed`，4/6 自动用例通过 | 117 条 HTTP 已通过，两条订单详情用例失败，人审未运行 |
| 首组只选 smoke | CLI 退出 0，但 `stories` 只完成 2/6，整次 `assertion_failed` | 另 4 条缺失，后续组和页面均未运行 |

安装中断另测：`setup` 记为 `environment_error`，业务仍保留 117 的分母、通过数为 0。以独立报告副本分别移去一项义务、跳过一步、清空步骤、替换计划摘要，均未获通过；缺 Java、HTTP 或浏览器原始报告同样失败。

**从报告接手。** [失败 CI](https://github.com/evidence-modeling/example-commodity-rfp/actions/runs/51376087934) 是故意让 Java 测试失败的隔离分支，不合入交付。已下载其 [application-reports](https://github.com/evidence-modeling/example-commodity-rfp/actions/runs/51376087934/artifacts/17681147866)，其中有 `summary.json`、`java/` 下的 `OrderTest` 失败记录，业务和产品均为 `blocked`。报告按 GitHub 保留期提供；到期可在隔离检出重跑。正常交付请用页首提交，不使用故障分支。

1. 业务失败：从 `layers.business.checks` 的 `first` 找到 D1、`direct-order#sign` 及 `total_amount_minor` 的 4,500 / 4,501。执行其 `lookup`，即 `scripts/tasks direct-order 'direct-order#sign'`，查 `service` 任务 `22479d54` 和共用签约卡。虽然返回 201，服务仍须修复。
2. 页面失败：从 `layers.product.checks` 的 `cases` 找到 `D1-O1`、`I1-Q1-O1`，`browser.json` 的订单详情分别找不到 37.02、150.00 元。按 `work.lookup` 查两种签约的 `client` 任务 `b89a82d0`，对照真实响应、失败跟踪和 `OrderReceipt.vue`。不修改业务断言。
3. 分别去掉隔离改动，按报告的 `command` 在页首干净提交复验。上表带页面的运行覆盖两处失败：两笔 HTTP 总额匹配，两条页面用例均通过。复验保留新运行目录，不覆盖旧报告。

交给 [#52](experiment/protocol.md) 的是计数办法和回归范围，不是实验成绩。固定输入、125 条分母和增量用例另按实验规程处理，不把未执行的 8 项、待人审或本页演练计入任何一组通过数。
