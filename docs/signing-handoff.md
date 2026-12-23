# 接手：核对两种签约的订单依据

目标：让下一位验收者不用原会话就能从一次签约追到服务、客户端和验收任务。只核对既有行为，不设计新页面、改变报价期限或新增授权。工作引用是本文与具体调用的组合；任务本体仍在发布计划中。

## 先认版本

[采购案例 48bd63d77ef59af2b37171bc6e261b297c7f0557](https://github.com/evidence-modeling/example-commodity-rfp/tree/48bd63d77ef59af2b37171bc6e261b297c7f0557)，CLI `0.1.0-rc.1`。以 `.evidence/INDEX.md` 为入口。对照 `.evidence/delivery/implementation/manifest.json` 的 `source`：

- `modelId`：`commodity-rfp`
- `modelDigest`：`sha256:5414bf30685eff43d390f0844b2ee4733988359d055093323aed11384cb0dea7`
- `policyDigest`：`sha256:b16da6312ae6bd977c2fc69bf5253c34fc52182708727b831200917e68d779d5`

两次签约共用一张能力卡，但 `data.cases[].step.route.operationId` 不同：直签是 `signContractCommodityOrder`，按报价签约是 `sign-from-proposal.quotationContractCommodityOrder`。只抄操作名或订单号无法定位验收预期。用 `flowId` 和 `occurrenceId` 一起查，同一个调用标识还会出现在派生流程中。

核对 `plan.json` 和清单的 `source` 相等；用清单中该卡的 `semanticDigest` 对卡片的 `source.contentDigest`，不要把卡片级摘要与工作区级摘要比较。不匹配就停止引用旧报告，重新定位受影响的调用和依赖。模型相同也要核对实现提交、配置和实际运行范围。

| 流程 / 调用 | 运行时依据 | 不能据此假设 |
| --- | --- | --- |
| `direct-order` / `direct-order#sign` | 从可用直签入口提交条款，按契约传幂等键；该故事用订单上下文的采购方 | 所有签约都要先有报价，或该故事列举了全部获准角色 |
| `order-from-quotation` / `order-from-quotation#sign` | 先有 `order-from-quotation-procurement-negotiation#quote`，再经 `order-from-quotation#sign#discover` 发现当前报价的签约动作，由询价方按报价条款签约 | 可以拼 URL、换用订单采购方身份或仅凭历史报价再次签约 |

## 领取与交付

从本案例根目录执行（离线材料包从 `reference/` 目录执行）：

```sh
scripts/tasks direct-order direct-order#sign
scripts/tasks order-from-quotation order-from-quotation#sign
```

返回的 `batches[].tasks[]` 中，`card` 指向同一能力卡；按 `calls` 里的两个标识筛选 `data.cases[]`，核对 `tier`、`step`、`calculations`、`obligations`。`requires` 是任务依赖，`prerequisites` 是具体场景的前置，不是同一件事。

| 可独立领取 | 现在交给谁、交什么 | 等什么才能结论成立 |
| --- | --- | --- |
| 产品 | 向客户端和验收者给出用户目的、入口和异常恢复标准；引用产品决定，不虚构业务调用 | 体验由产品负责人定；授权和条款歧义退回业务负责人 |
| 服务 | 依 `service` 任务核对条款、金额及拒绝条件，向客户端交付可访问的响应和动作 | 关联报价和真实存储就绪后才能验证签约效果 |
| 客户端 | 依 `client` 任务从 `.evidence/delivery/development/mock/scenarios.json` 的 `data.flows` 分别回放两条路径，向产品交付交互证据 | 可先用场景包，不等真实报价；上线前必须按真实响应重验动作可见性与失效处理 |
| 验收 | 依 `verification` 任务预先锁定调用及其义务，向交付负责人交报告 | 拿到对应版本的真实服务、隔离账本和角色后才能判业务通过；不以回放代替 |

## 接手者的任务

请独立领取验收准备：从两次签约各取一条总额义务，提交调用、实际任务引用、预期值、来源和复核命令。说明若只提供旧版报告还能判定什么。输出给验收负责人，区分查到的预期与真正执行过的结果；缺少证据写明缺口和解除条件。

完整案例的复验入口是 `scripts/evidence export --verify` 和 `scripts/accept --with-ui`；按 README 准备依赖。将实现提交、环境、实测报告、未执行项和下一步贴回工作链接。若响应错，查服务；响应正确而显示错，查客户端。若预期本身需变，由业务负责人裁决后重新发布，结合 `impact`、`diff` 和产品追踪关系定复验范围，不能改断言迁就错误结果。
