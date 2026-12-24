# E4 · 从变化定位岗位任务与复验

用 Node.js 22 从仓库根目录运行。输入是 `scripts/lifecycle-inputs` 生成的 **`change-B/reference`**（不是案例工作区根目录，也不是 `change-B`）。工具只读取该目录里的 `impact.json`、`diff.json` 和 `.evidence` 发布物，不执行场景，不写发放目录，也不改变原实验输入或判据。

```bash
inputs=$(scripts/lifecycle-inputs | sed -n '1p')
ref="$inputs/change-B/reference"
for role in product backend frontend acceptance; do
  node scripts/task-impact.mjs "$role" --root "$ref"
done
node scripts/task-impact.mjs acceptance --root "$ref" --json |
  jq '{summary, signing: [.signing[] | {label, operationId, retestFocus}]}'
```

| 岗位 | 摘要的用法 |
| --- | --- |
| `product` | 核对变化与不变项，用服务、客户端、验收任务索引移交；发布计划没有独立的产品实现任务。 |
| `backend` | 查看服务任务及其依赖，按契约检查写入、过期值、待办、详情和服务端拒绝边界。 |
| `frontend` | 查看客户端任务及其依赖，按服务返回的动作和期限核对导航、显示、排序与提示。 |
| `acceptance` | 查看验收任务（含服务依赖），区分新边界、旧凭证与原行为复验，不把没执行的用例当通过。 |

## 阅读与复算

这份 `change-B/reference` 给出 **10 个直接变化、15 个依赖检查、3 个仅验证输入变化、0 个仅回归前置**，合计 28 张能力卡；`affectedTaskIds` 有 75 项，三个实施/验证岗位各 25 项。75 项是计划上的受影响任务，不是 75 项代码修改。OpenAPI diff 报 0 条发现、无破坏性变更，这不等于期限、权限或链接行为不变。两个比较结果分别阅读，API 发现不自动新增 `affectedTaskIds`。

- **直接变化**取 `impact.direct` 的原因；**依赖检查**取 `impact.dependents`。两者的任务按计划/清单与 `affectedTaskIds` 核对。
- **仅验证输入变化**是 `verificationChanged` 中不在前两类的切片；**仅回归前置**来自 `regressionCandidates` 中剩余的切片。二者不列为受影响实现任务。验证输入和产物字节也可能与直接变化、依赖检查重叠；字节变化本身不裁定业务影响。
- Markdown 的 `S编号`、`T编号` 分别是清单 `data.slices`、计划 `data.tasks` 的零基位置。JSON 含 `scope`、`reason`、`tasksAffected`、依赖、任务 ID/引用、主流程调用和派生调用数；`occurrencesRef` 指向任务的完整调用索引。计划任务的 `requires` 和验收调用前置是两回事，无需把全量派生反例发给岗位。
- 直签 `direct-order / direct-order#sign` 与按报价 `order-from-quotation / order-from-quotation#sign` 在同一卡，但入口、前置和回执链接分别核对。按报价复验按已存截止值的截止前/整点和旧链接拒绝；直签复验原行为，不施加报价截止。发现交付/开票链接也不是未付款可执行的授权。用 `task-context.mjs` 分别回查两次调用：

```bash
node scripts/task-context.mjs order-from-quotation 'order-from-quotation#sign' acceptance --root "$ref"
node scripts/task-context.mjs direct-order 'direct-order#sign' acceptance --root "$ref"
```

## 证据边界与负例

发布清单校验实现计划、验收计划、OpenAPI 和能力卡的字节摘要；还核对模型/策略版本、切片归属、操作/调用绑定与依赖。`impact.json` 和 `diff.json` 没有记录来源摘要，输入不含基准发布物；即使全部引用匹配，也不能证明它们是由这两版比较得到的，或用目标图复算旧版传播。JSON 给出本次读到的输入摘要以便重放核对，这些摘要不证明来源。无法从目标发布物核对的旧版专属引用（包括删除）不发放。

旧运行可保留作历史对照，但不能直接充当本轮通过：直接变化须跑新语义；依赖方须跑新组合；验证输入变化须按当前依据验证；回归前置须证明本轮条件成立。工具成功仅说明交接可生成、引用可核对，不测研发效率、交付质量或业务通过率。

```bash
node --test scripts/task-impact.test.mjs
```

测试用原打包器生成的真实 `change-B/reference` 核对四岗范围和签约两路，并在临时副本复现仅回归前置、非空 API 发现、不可比结果、未知任务/切片/接口、缺失能力卡和换入旧版实现计划。比较或发布引用不成立时，命令以状态 1 退出，只向 stderr 写诊断；参数错误以状态 2 退出。两种失败都不产生可误发的 stdout 摘要。
