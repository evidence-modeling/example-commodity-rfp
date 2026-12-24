# E10 输入登记与冻结

本页定义发放前必须存在的输入清单。当前执行物为 `PENDING`；下列路径不是已经完成的运行结果。

## 共同起点

| 项目 | 冻结值/原件 |
| --- | --- |
| 题目与 SDD | `PENDING: frozen SDD commit and digest` |
| 起始工作区 | `PENDING: clean checkout digest` |
| Evidence 发布提交 | `PENDING: frozen Evidence commit and digest` |
| 模型、档位、工具版本 | `PENDING: model/gateway/tool lock` |
| 质量门槛 | [acceptance.md](acceptance.md)，冻结后不改 |

A、B、C 都收到同一题目、SDD、起始工作区和必要的通用工具。A 不收到 Evidence 发布物；B 和 C 的 Evidence 输入由下文约束。

## 三个条件

### A · SDD

A 的包只包含共同 SDD、题目和空白/共同起始工作区。A 不得读取 `reference/`、Evidence 的历史、评分器、其他条件的输入或运行结果。若环境误把材料暴露给 A，记录 `input_isolation_failure`，不以“未读取”挽救该对。

### B · full Evidence

B 的包包含 A 加完整、冻结、逐字节校验的 Evidence 发布物，例如发布、影响、差异、计划、OpenAPI、清单和登记材料。B 可自由选择文件，不强迫遍读。B 的磁盘/发布物字节不是 Token，也没有逐字节阅读日志；仍以网关请求计量为准。

### C · precompiled role-specific minimum-sufficient context

C 的包包含 A 加四个岗位分别生成的事实包之一：`product.json`、`backend.json`、`frontend.json` 或 `acceptance.json`。每个事实有唯一 `id`、`ref`（冻结文件及 JSON Pointer）和编译出的 `value`；四个岗位的事实集合可以不同，但每个集合在开工前登记且不可临时增删。C 不收到 full Evidence、`reference/`、其他岗位包、查询入口或历史输出。

包由仓库根目录的 Node 22 运行：

```sh
node scripts/minctx-package.mjs generate path/to/config.json path/to/role-pack
node scripts/minctx-package.mjs check path/to/config.json path/to/role-pack
node scripts/minctx-package.mjs hash path/to/role-pack/*.json
```

`config.json` 是发放前冻结的登记文件。`evidenceRoot` 相对 config 文件定位；`references` 是 `{ "相对路径": { "sha256": "可选的冻结摘要" } }`；`roles` 必须恰好有四个角色，每个 `facts` 项为 `{ "id": "...", "ref": "path.json#/json/pointer" }`。若登记的 `sha256` 存在，生成器必须匹配它；若省略，生成器把当前文件摘要写进输出 manifest，协调者仍须在发放前将摘要纳入冻结记录。示例：

```json
{
  "schemaVersion": 1,
  "evidenceRoot": "evidence",
  "references": { "facts.json": { "sha256": "<64 lowercase hex>" } },
  "roles": {
    "product": { "facts": [{ "id": "product.outcome", "ref": "facts.json#/product/outcome" }] },
    "backend": { "facts": [{ "id": "backend.route", "ref": "facts.json#/backend/route" }] },
    "frontend": { "facts": [{ "id": "frontend.view", "ref": "facts.json#/frontend/view" }] },
    "acceptance": { "facts": [{ "id": "acceptance.expected", "ref": "facts.json#/acceptance/expected" }] }
  }
}
```

生成器输出四个规范化 JSON 包和 `manifest.json`。manifest 记录 Evidence 路径、字节、SHA-256，以及每个岗位包的路径、字节、SHA-256 和登记事实 ID。检查器重新读取冻结原件，拒绝：缺文件、路径越界、链接/非普通文件、摘要不一致、缺失事实、额外事实、重复 ID、改写 `ref`、改写 `value`、额外角色/文件或 manifest 不一致。检查通过是发放的必要条件，不是质量门槛的替代。

## 不允许静默补充

模型若认为 C 缺少事实，必须在岗位日志中记录 `context_missing` 并按协议停止/请求登记的统一处理；不能从代码注释、网络、其他岗位、full Evidence、模型记忆或协调者消息中补充。协调者也不能把“常识”、评分反馈或 B 的读物追加到 C。任何补充都使该条件/轮次的完整性判定无效，并保留原始请求与消耗。
