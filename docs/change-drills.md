# 接手与变更复核：同一张签约卡，两条路径

[工作条目](signing-handoff.md) · [基线 48bd63d](https://github.com/evidence-modeling/example-commodity-rfp/tree/48bd63d77ef59af2b37171bc6e261b297c7f0557) · [原版完整验收与环境](https://github.com/evidence-modeling/Evidence/issues/46#issuecomment-7996299259)。下列故障和规则改动只在独立工作区演练，不修改公开应用或现行条款。

## 无原会话接手

接手者是一个无历史、无工具的独立助手。先只给工作条目，请它领取验收准备。它要求查 INDEX、清单和计划来源、两次 `scripts/tasks`、卡片、对应验收任务和历史报告。协调人按其查询返回离线包内的索引片段、任务查询结果、清单条目、卡片来源和两个完整 case；计划只摘取相应任务和部分数组。没有提供运行报告、仓库历史或安装环境。

接手者交付的结论（按实际文件复核）：两项都由 `verification` 任务（ID 前缀 `implementation-task-f433ea4b`）验证，依赖服务任务（前缀 `implementation-task-22479d54`）；两次任务查询可取完整 ID。同属 `rule.order-total`，目标均为 `$["total_amount_minor"]`，断言 `json-equal`，但须按流程和调用同时取值：

| 流程与调用 | 接手者找到的预期（分） | 依据 |
| --- | --- | --- |
| `direct-order` / `direct-order#sign` | 3 × 1500 = 4500 | smoke，采购方直签并提供幂等键 |
| `order-from-quotation` / `order-from-quotation#sign` | 12 × 1250 = 15000 | happy，先生成报价，询价方重新发现签约动作 |

接手者没有把“定位到预期”当成验收通过，指出缺少实际安装版本、实现版本证明及该次运行报告。它也没有据精简摘录中的空列表断定没有义务：完整计划中这项验收任务有 1429 个 `obligationRefs`，并非都属于这两个调用。后续交接提供查询和完整条目标识，不靠截断的计划片段判断覆盖。没有据此增加机器接口。

## 演练一：HTTP 成功，金额却多一分

在 `drill/amount` 分支只给 `backend/src/main/java/dev/evidence/commodity/Order.java` 的 `Terms.totalMinor()` 中 `Math.multiplyExact(quantity, unitPriceMinor)` 的结果加 1（`Math.addExact`）。不改模型、测试和前端。用下方命令在临时 MySQL 与实际 Spring Boot 服务上运行。

| 调用 | 注入后的 HTTP / 实际（分） | 恢复乘法后的 HTTP / 实际（分） |
| --- | --- | --- |
| `direct-order#sign` | 201 / 4501，未通过 | 201 / 4500，通过 |
| `order-from-quotation#sign` | 201 / 15001，未通过 | 201 / 15000，通过 |

原报告 `suites[].steps[]` 的 `assertions[].path` 为 `jsonpath.$["total_amount_minor"]`。按 `flow`、`occurrenceId` 找能力卡，再从 `Hal.terms` 追到共用计算。两条签约和复用签约的读取流程受影响；未执行的下游步骤无通过证据。报价金额由 `Inquiry.Quotation.totalMinor` 另算，不因本故障修改其公式。恢复乘法并重建后，原 6 条 smoke/happy 流程通过。

若同一调用的响应金额正确，只有页面显示错，应另查 `frontend/src/OrderReceipt.vue` 和 `format.ts`，重验显示和窄屏交互；本次没有模拟页面错误，不能用 HTTP 通过代替页面证据。

## 演练二：把报价有效期改为 24 小时

**模拟决定，不是业务批准。** 在 `drill/quotation-24h` 分支只改 `.evidence/model/rules/rule--proposal-quotation-deadline.json` 的标题、说明及表达式，将 `48h` 改为 `24h`。报价自发起计时；询价、开票窗口和合同总价规则不变。`BASE` 指向未改动的独立基线目录。

```sh
scripts/evidence export
scripts/evidence export --verify
scripts/evidence impact --baseline-workspace "$BASE" > impact.json
scripts/evidence diff "$BASE" . --format json > diff.json
```

- 导出与逐字节复核通过。新 `modelDigest` 为 `sha256:58be256f7cf25a07b52cbab77d607c27f7fd89823340a967a708508dc11eda1c`，工作区 `policyDigest` 未变。
- `impact.status` 为 `comparable`。直接变化 3 张卡：`proposeProposalQuotation`、`readProposalQuotation`、`read-from-rfp.inquiryProposalQuotation`；依赖卡 22 张，受影响任务 75/84，回归候选 28。询价的创建、列表和详情未进直接或依赖集合。直签没有报价前置，但与按报价签约共用能力卡，保留直签回归。
- `diff` 为 `changes: []`、`hasBreakingChanges: false`，并提示规格不同。旧服务返回 `201` 仍未通过：`order-from-quotation-procurement-negotiation#quote` 的 `expired_at` 预期 `2026-07-03T11:00:00Z`，实为 `2026-07-04T11:00:00Z`。直签主流程的签约步骤仍通过。
- 在该分支把 `Inquiry.Quotation.issue` 的 48 小时改为 24，更新 `InquiryTest` 的报价样本与边界（恰好 24 小时可签，晚 1 秒不可签，25 小时拒绝）。`mvn -f backend/pom.xml test -Dtest=InquiryTest` 的 4 项通过；重新打包后 6 条 smoke/happy 流程通过。没有把签约日期、金额或验收断言改成适配旧服务的值。

反查[报价签约入口试用稿 Q1](quotation-review.md)：有效期显示与动作失效恢复必须重验；不能沿用旧报价窗口的截图、回放或 HTTP 结果。直接签约金额不是新规则的验收依据。#48 的完整追踪表和真实业务裁决尚未交付，不能据这一个功能推断全量影响；正式改动仍需扩大到所有回归候选、拒绝与页面用例。

## 实测范围与复跑

两份工作区均先执行 `scripts/install-evidence`，确认 `evidence/0.1.0-rc.1`。曾在隔离目录发现残留 `0.0.1`，包装脚本在测试前拒绝执行；该次不计为业务失败。每个状态重新打包，按 [scripts/accept](../scripts/accept) 的隔离流程启动全新账本和动态端口，沿用其中的双主体 `EVIDENCE_ACCEPTANCE_AUTH_PROFILES`。仅为复跑这组检查，可在临时副本中保留脚本从开头至 `export EVIDENCE_ACCEPTANCE_AUTH_PROFILES` 的部分，将其后内容替换为：

```sh
scripts/evidence test --target "$target" --tier smoke --tier happy --no-bail --concurrency 1 --json > "$run/result.json"
```

从各次结果的 `suites[].steps[]` 按 `flow`、`occurrenceId` 和 `assertions[]` 查看上表值。先保存失败输出再修复，每次由脚本清理独立数据库。实测使用 macOS arm64、Node 22.23.4、Maven 3.9.16 离线缓存、MySQL 8.4；服务打包时跳过单测，报价边界另跑。以上是两个隔离演练的定向证据，不是 117 条全量 HTTP、产品 E2E、独立部署门禁或配对实验的结果。
