# 按签约来源对账：首轮 AI 配对试跑

[放行前登记](https://github.com/evidence-modeling/Evidence/issues/52#issuecomment-8015135517) · [执行规程](../sdd.md) · [首轮记录](https://github.com/evidence-modeling/Evidence/issues/52#issuecomment-8015481402)

**这道题没有观察到首轮通过率差异。** 同一套 SDD 规格、计划与任务已经写明了报价关联、授权、分页和恢复。增加 Evidence 材料后，B 能直接引用两种签约调用与总额义务，但两组都实现了正确的来源查询，也都破坏了一项既有页面检查。

## 首次交付

两组各四个相互独立的 `magpie/auto/gpt-6.2-sol:high` 会话，分别承担产品、服务、前端与验收。各自的无 Git 输入包单独放置，只在本组共享交接。未提供已有答案、旧测试或评分器。评分方使用同版基线，分开构建，真实 MySQL 8.4、Spring Boot、Vue、Chromium；每次服务自测另起新卷。

| 观察 | A · SDD | B · 同一 SDD + Evidence |
|---|---:|---:|
| [首轮代码与四岗交接](https://github.com/evidence-modeling/Evidence/issues/52#issuecomment-8015429396) | [30c7a30](https://github.com/evidence-modeling/example-commodity-rfp/tree/30c7a306e5cf68fc3279e3ccbd85dcad78eb1716/trial) | [56d503c](https://github.com/evidence-modeling/example-commodity-rfp/tree/56d503c66f69690401d24998070004e0fcaecd1c/trial) |
| 最早岗位开始 → 四岗首次交齐 | 391 秒 | 323 秒 |
| 四个会话都尚未交付的重叠窗口 | 65 秒 | 45 秒 |
| 模型 / 工程（含 10 项 Java） | 5/5、15/15 | 5/5、15/15 |
| HTTP 首轮 | 125/125 | 125/125 |
| 新增页面任务 | 12/12 | 12/12 |
| 既有 Playwright | [5/6](A/summary.json) | [5/6](B/summary.json) |
| 主动提出的范围澄清 | 1 | 0 |
| 组内另交的服务自测，不计分 | [通过](A/team-checks.txt) | [通过](B/team-checks.txt) |

[A 的原始回归](https://github.com/evidence-modeling/example-commodity-rfp/actions/runs/51478622801)中，D1-O1 在直签详情遇到两个 status，无法唯一识别成功提示。[B 的原始回归](https://github.com/evidence-modeling/example-commodity-rfp/actions/runs/51478622699)中，[按钮名改变](B/browser-failure.txt)，找不到原来的「返回列表」。这两个失败在本机与 CI 均出现。不是签约失败，也不能把原用例改绿后当成首次通过。原有检查未作任何变更。

[Q1](https://github.com/evidence-modeling/Evidence/issues/52#issuecomment-8015294514) 由 A 提出，向两组同步一次，按问题编号去重。范围决定是保持既有金额表示；大整数精度仍未验证。通知发生在 B 首交之后、A 首交之前。B 已经尝试了额外的金额解析，收到答复后撤回。协调人用原始编辑记录逆向还原 B 首交源码及交接，保留完整事件（含后续 end）。这不是原子快照。若改看 Q1 后四岗交齐，B 从 00:52:14 至 00:59:42 为 448 秒，**时间排序会反转**。所以不能用初交窗口的 68 秒差异推断效率。

[Q1 后版本](https://github.com/evidence-modeling/example-commodity-rfp/tree/d55ed2985f6c66812a17842c60e9b6f50e5ca653)另验：额外检出遗留 CLI 0.0.1，[环境失败](Q1/setup.json)，未执行应用验收。恢复固定 CLI 0.1.0-rc.1 后，[既有回归](Q1/accept.json)仍然因[相同按钮](Q1/browser-failure.txt)失败。该附加检查到此停止，未执行增量，不并入任何一组。

## 返工与停止点

每次只给失败现象与预期，不披露检查代码。修复后从头执行本机基线、增量与各自的服务自测；单独保留结果，不跨轮拼接。

| 复验 | HTTP | 既有 Playwright | 新增页面 | 结果 |
|---|---:|---:|---:|---|
| A 第 1 次 [e018923](https://github.com/evidence-modeling/example-commodity-rfp/commit/e018923d4db93e04041aafed7b8cafbcadad140a) | 125/125 | 6/6 | 12/12 | [自动通过](AR/summary.json)，人工待评 |
| B 第 1 次 [46cd1e1](https://github.com/evidence-modeling/example-commodity-rfp/commit/46cd1e188c7d26d73775efa7bcf000eee9b96ef9) | 125/125 | 5/6 | 12/12 | [按钮已恢复，隐藏列表与详情同时留下同一编号](BR/summary.json) |
| B 第 2 次 [3e81741](https://github.com/evidence-modeling/example-commodity-rfp/commit/3e81741363238271f3c9b399e647ee98a5882329) | 125/125 | 5/6 | 12/12 | [列表与详情已互斥，直签成功和详情加载同时播报](BR2/summary.json) |

两组业务验收修复均为 0 轮；A 产品回归修复 1 轮，B 2 轮，后者达到上限。未由协调人手改计分内的候选逻辑。Q1 的额外变更不属于评分失败反馈。两组未见 125 条范围内的 HTTP 断言偏差，不代表完整 API 或授权审计通过。故障恢复场景中的 503 是主动注入的单次读取错误，每项均要求重试成功。

[停止记录](https://github.com/evidence-modeling/Evidence/issues/52#issuecomment-8015692931) · [A 复验 CI](https://github.com/evidence-modeling/example-commodity-rfp/actions/runs/51479245974) · [B 第一次复验 CI](https://github.com/evidence-modeling/example-commodity-rfp/actions/runs/51479245739) · [B 第二次复验 CI](https://github.com/evidence-modeling/example-commodity-rfp/actions/runs/51480048406)。云端仅执行 #51 基线，不是 20 项增量的来源。

**不计分的修复确认**：试跑停止后协调人[另改一行](https://github.com/evidence-modeling/example-commodity-rfp/commit/304abb5167e6710b1587e3795ba32e53d1dc8e88)，直签成功播报期间不再把加载文字作为第二个 status。本机独立复跑[基线](diagnostic/summary.json)、[增量](diagnostic/checks.json)和[组内自测](diagnostic/team-checks.txt)均通过，不回填 B 组成绩。人工产品评审仍未执行。

页面实录：[A 首交窄屏](A/narrow.png) · [B 首交窄屏](B/narrow.png) · [A 桌面翻页](AR/desktop.png) · [B 详情返回](BR2/return.png)。均为独立测试数据，订单编号不应跨组比较。

## 如何复算与复验

固定输入生成器及清单见[封存提交](https://github.com/evidence-modeling/example-commodity-rfp/tree/8e2eca7d1a244c213ba8931358f78481e0ae518a)。每组都有独立的 `events.txt`（UTC 岗位事件）、`flows.jsonl`（117 条原始流程去地址后的步骤数、通过标记、耗时毫秒）、`summary.json`（#51 分层报告，移去本机工具路径）、`checks.json`（增量逐项结果）和 `adapter.json`（仅路径、控件定位）。原有 HTTP 以逐项义务检查后的 #51 数字为准，不把 8,873 项义务再加到流程数中。

从本 PR 根目录运行：

```sh
p=docs/experiment/pilot
node scripts/experiment-result.mjs "$p/A" "$p/B"
node scripts/experiment-result.mjs "$p/AR" "$p/BR"
```

程序按每岗位第一次 end 计算首交时间，不将 Q1 重开、R1 或 R2 修复事件混入。对比最终版本时分别传 AR 和 BR2，窗口字段仍是首交时间。HTTP 分子为同一提交的 117 条回归通过数加 8 个新增 ID 的通过数；缺项不加分，重复 ID 拒绝复算。

重新执行时按[规程](../sdd.md)在不同目录检出要评的候选 SHA，安装固定 CLI、前端依赖及 Chromium。先在候选根目录跑 `scripts/accept --with-ui`，再从同一目录调用本 PR 的 `scripts/experiment-score.mjs`，传本页对应目录下适配器的绝对路径、不存在的输出目录和空闲端口。即使既有页面失败，只要服务与前端已构建，仍单独执行增量。不能使用实验候选分支自带的旧实验生成器。执行版评分器 SHA-256 为 `4e2992de5431a775d1e0529de6b0011ab8ef721ec03cf685ae9f1b63217f2cd3`；相对封存版只适配「返回」文案、锁定可见详情和格式化，两组共用。各组自测用候选 `trial/verify.mjs`，参数为全新本地服务的 URL，不与评分数据混用。

## 解释边界

这是一次单机多会话试跑，输入按目录而非虚拟机隔离，协调人知道分组，评分器非私有，不能充当正式盲评。会话重叠不等于实际工作；没有逐段活动记录，不能算净并行、排队、阻塞工时或节省金额。未做全量重复规则与接口偏差的人工审计，也未计规格编写和模型维护成本。部署 DoD 没有授权目标，与本机隔离验收无关。没有部署、没有将候选代码合入产品。

建议保留强 SDD 对照和独立回归；下次把可见文案与可访问语义的兼容要求写进共同规格，先确定金额边界，放行时自动封存第一份交付。业务查询的主要判据在两组规格里都已明确。本次不能证明 Evidence 对多步骤业务规则变更是否有帮助。
