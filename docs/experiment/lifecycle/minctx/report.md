# E10 结果报告（模板，尚未执行）

> **状态：`PENDING`。** 本页是预留结构，不是运行结果。除非链接到真实原始原件，否则不得填写数字、通过、失败、节省或价格。

## 摘要

- 题目/冻结起点：`PENDING`
- Round 1：`PENDING`
- Round 2：`PENDING`
- C−B 主比较（两轮方向）：`PENDING`
- 结论：`PENDING`（不从协议或 E9 结果推断）

## 冻结与完整性

| 项目 | 原件/摘要 | 状态 |
| --- | --- | --- |
| SDD、起始工作区 | `PENDING` | `PENDING` |
| Evidence 发布物 | `PENDING` | `PENDING` |
| C config + manifest | `PENDING` | `PENDING` |
| generator/checker 版本与哈希 | `PENDING` | `PENDING` |
| 模型/网关/工具锁 | `PENDING` | `PENDING` |

四份 C 包的 `manifest.json` 必须逐岗列路径、字节、SHA-256 和事实 ID；以下字节仍不是 Token：

| 岗位 | 包字节 | 包 SHA-256 | 登记事实数 | checker |
| --- | ---: | --- | ---: | --- |
| product | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| backend | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| frontend | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| acceptance | `PENDING` | `PENDING` | `PENDING` | `PENDING` |

## 逐轮、逐条件质量

| 轮次 | 条件 | 四岗齐件 | 独立门槛分子/分母 | 首轮失败/分母 | 最终 Green | 失败类别 | 原始判决 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | A · SDD | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 1 | B · full Evidence | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 1 | C · minimum context | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 2 | A · SDD | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 2 | B · full Evidence | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 2 | C · minimum context | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |

## 逐轮逐岗用量（沿用 E9）

每行须链接脱敏请求原件和配对审计。缺失写 `NA`，不可填零。`处理总量 = 非缓存输入 + 输出 + 缓存读 + 缓存写`；这里的 Token 由网关/请求计量提供，不由包字节推算。

| 轮次 | 条件 | 岗位 | 非缓存输入 Token | 输出 Token | 缓存读 Token | 缓存写 Token | 处理总量 | 请求 | 工具调用 | 失败 | 估算 USD | 实付 USD | 计量原件 |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 1 | A/B/C | product | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 1 | A/B/C | backend | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 1 | A/B/C | frontend | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 1 | A/B/C | acceptance | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 2 | A/B/C | product | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 2 | A/B/C | backend | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 2 | A/B/C | frontend | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 2 | A/B/C | acceptance | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |

## C−B 同门槛比较

| 轮次 | 指标 | B | C | C−B | 相对 B | 可比较？/原因 |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 1 | 非缓存输入 Token | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 1 | 处理总量 Token | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 1 | 估算 Cost-to-Green USD | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 1 | 至绿秒 | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 2 | 非缓存输入 Token | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 2 | 处理总量 Token | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 2 | 估算 Cost-to-Green USD | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |
| 2 | 至绿秒 | `PENDING` | `PENDING` | `PENDING` | `PENDING` | `PENDING` |

## 偏差、失败和价格

- 未登记材料/静默补充：`PENDING`
- 环境故障、输入完整性失败、评分器故障：`PENDING`
- 返工轮次、修复秒数和返工 Token 占比：`PENDING`
- 缺价/缺计量/币种不一致：`PENDING`（不得补零）
- 其他执行偏差：`PENDING`

## 复算

```sh
# PENDING：执行完成后以冻结版本运行，不要把本模板当作结果
node scripts/minctx-package.mjs check path/to/config.json path/to/role-pack
node --test scripts/minctx-package.test.mjs
```

原始证据、脱敏计量和判决链接：`PENDING`。
