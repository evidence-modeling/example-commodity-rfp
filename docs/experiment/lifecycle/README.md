# 两个新的 SDD 配对试跑

[实验报告](report.md) · [Cost-to-Green、过程与逐岗明细](tables.md) · [预登记计算口径](metrics.md) · [复算与重放](replay.md)

后续试验：[同题两次复跑](repeat/) · [三组同题交付：SDD、发布物与岗位导航](triad/) · [两轮对照：按需取证与全量发布物](demand/) · [预编译岗位最小充分上下文](minctx/)。各次试验单独报告，不合并成绩。

[从空白应用交付采购流程](build.md)与[存量系统改政策](change.md)各比较两种输入：A 有完整 SDD，B 除共同材料外还有同版 Evidence 发布物；变更题的 B 另有 [impact](impact.json) 与 [diff 摘要](diff.json)。不比较不同 LLM、单人与团队，或建模和写规格的总成本。不复用前一题的输出。规格中的操作名称、接口和示例是共同产品与协议约束，不给两组业务实现答案。

## 固定起点与隔离

在案例仓库完整历史中获取 `a2ee1398cdcb00e3dfbc5dac941164faeb122d29` 与 `068b2b751fc2418cb0e5b1a107145add3e9b4971`（`git fetch origin experiment/changed-policy`）。执行 `scripts/lifecycle-inputs`，核对 #52 预登记的四份摘要。不要分发父目录或 Git 历史。实验二仅有构建配置、空入口、数据库连接及标记图，无业务 Java、SQL、Vue 或既有测试。实验三两组都从 a2ee139 的完整应用主源码与必要类型开始；新政策在独立分支修改三条模型规则，重新导出，独立评分侧同步改变旧时间断言与排序，不发给参与者。

每题两组各四个新会话，产品、服务、前端、验收并行，task/high；输入包分目录，只能读本包与组内交接，禁外部答案、测试、历史及跨组会话。开发阶段只做静态分析与语法检查，统一评分方构建和运行。每岗写 UTC start、交接、问题、end。窗口为最早 start 至最后一个岗位的首次 end，不等于净工时。墙钟上限 75 分钟或四岗首次交齐即冻结。每个失败候选最多两次统一反馈后的修复送评，只给现象，不提供评分代码；首轮和复验分列，超时、未执行和环境失败不当作通过。业务裁决改变判据则停止该对。沿用单机非盲试跑限制，不代替独立 VM 与私有评分。

## 按岗位读取一个调用

先用同一发布版本的 `flow + occurrenceId` 定位调用，再选岗位。下列两个签约入口共用能力卡，但只有后者先要有报价。产品和验收同样可以在服务交付前开始准备。

~~~sh
node scripts/task-context.mjs direct-order 'direct-order#sign' product
node scripts/task-context.mjs order-from-quotation 'order-from-quotation#sign' backend
node scripts/task-context.mjs order-from-quotation 'order-from-quotation#sign' frontend
node scripts/task-context.mjs direct-order 'direct-order#sign' acceptance
~~~

岗位摘录给出这一次调用的阅读起点，不是整张能力卡、全量回归清单或实时授权。业务前置不等于工程阻塞。旧单据、待办排序、跨主体读取等应用要求仍要核对 [共同规格](change.md)；规则变化还须查同次导出的 [impact](impact.json) 和 [diff](diff.json)。出现冲突时回到源文件，不把摘录未列的行为判为不存在。

### 在隔离输入上测量

按上面的方式生成冻结包，下面的命令在评分侧执行。将 `pack` 设为打包器输出的第一行。只交给参与者所需的标准输出与约定的输入，不把评分仓库发给参与者。旧 A/B 输入不改，新实验应在开工前冻结实际分发内容。

~~~sh
set -eo pipefail
ref="$pack/change-B/reference"
for flow in direct-order order-from-quotation; do
  echo "$flow"
  (cd "$ref" && bash scripts/tasks "$flow" "$flow#sign") | wc -c
  for role in product backend frontend acceptance; do
    printf '%s ' "$role"
    node scripts/task-context.mjs "$flow" "$flow#sign" "$role" --root "$ref" | wc -c
  done
done
~~~

首行计同一调用所有岗位的任务 JSON，随后分别计各岗位 Markdown 的 UTF-8 字节。计的是交给读者的内容，不是解析时读入的文件字节或模型计费 Token。两种输出用途不同，不设缩减比例门槛。摘要过短可能漏掉跨流程约束，按任务引用回查完整依据。

### 旧试跑的阅读范围

下表仅统计[两对复跑](repeat/report.md)首轮，A 为 SDD，B 在同一 SDD 上增加完整发布物。B 岗位阅读线索来自两份首轮 `submission.patch` 中各自的交付说明（[第一对](repeat/1/change-B/submission.patch)、[第二对](repeat/2/change-B/submission.patch)）。这些自报材料不能确定每个文件实际消耗的 Token。

| 岗位 | A 两对首交合计 Token | B 两对首交合计 Token | B 侧阅读线索举例 |
| --- | ---: | ---: | --- |
| 产品 | 869,061 | 2,078,672 | 故事、角色与交互映射、切片清单、影响分析 |
| 后端 | 1,465,095 | 2,373,688 | 领域规则、动作窗口、能力卡、计划与路由 |
| 前端 | 1,600,050 | 2,807,862 | 详情与工作台源码、动作、错误响应、切片和影响 |
| 验收 | 1,968,385 | 1,966,021 | 请求与拒绝路径、历史单据、OpenAPI、计划和回归范围 |

按[计量口径](metrics.md)在 `node scripts/lifecycle-results.mjs --repeat` 输出中，对各组的 `pairs[].A.rounds[0].byRole` 或 `pairs[].B.rounds[0].byRole` 按岗位加总 `processed`。包含缓存读写；返工和费用见[分轮表](repeat/tables.md)。以上是改进前的基线，不是本工具的节省结果。

## 统一评分（不给参与者）

- 两题均独立跑 Java 17 / Maven、Vue 类型检查及生产构建。在每份候选上用真实 MySQL 8.4 新卷和 Spring Boot。另跑各自 verify.mjs，不给本组计分。所有角色为案例测试身份。
- 实验二以 12 条外部 HTTP 为主要业务判据：询价及报价金额与窗口、按报价签约、直签幂等、原条款与单次签约、有效期、跨主体与角色、拒绝金额覆盖、未付拦截、付款申请与凭证、交付申请与足额完成、部分交付非完成、开票与金额。另在 Chromium 桌面和窄屏各从空白会话跑一条真实全链路（含刷新后的三张凭证）。附加运行原发布计划 117 条，单列协议符合度，不把已向 B 提供的计划当盲测。全新应用不能按旧代码的类名及页面结构打分。
- 实验三以 12 个新旧边界判据为主：新报价期限、签约起点、截止前、截止瞬间、截止后、详情与待办及已获报价、原条款及重复签约、交付期限、交付截止瞬间、超时拒绝、其他时间窗不变、直签与部分交付。另跑变更后的 `scripts/accept --with-ui`（模型、12 项 Java、117 个 HTTP 流程、22 个 Playwright 用例）；新边界不能被旧回归代替。独立核验历史单据读回与双角色提示。
- 预期由独立 SDD 示例和模型产生，未修改参试者自测以通过。两题分别报告 HTTP、产品与返工，不合并分母。记录澄清和失败位置；无活动日志不报告净并行或节省成本。人工产品评审、生产身份、部署 DoD 不在自动分数内。
