# E7 · 按需查据入口

每岗仍拿共同 `spec.md` 和该组起始工作区，但不预发 `reference/`、整套岗位摘录或历史试验产物。协调者为每组每轮保留独立宿主目录，其中的 `reference/` 是 E6 `change-B/reference` 的同一份冻结发布物。候选每轮先取本岗 `start`，随后只查交付需要的依据。`start` 不是第二份规格，影响摘要不是业务裁决或通过证明。

## 协调者用法

在本案例检出目录用 Node 22。下面用打包器的 `change-B` 作为**宿主查据目录**，不是 E7 候选输入。先核对冻结输入清单，再开始产生 `reads.jsonl`；不得给候选该目录或它的路径。

```bash
pack_record=$(scripts/lifecycle-inputs)
pack=${pack_record%%$'\n'*}
root="$pack/change-B"

node scripts/demand-read.mjs "$root" backend start
node scripts/demand-read.mjs "$root" backend 'call:order-from-quotation:order-from-quotation#sign'
node scripts/demand-read.mjs "$root" backend impact
node scripts/demand-read.mjs "$root" backend diff
node scripts/demand-read.mjs "$root" backend 'ref:.evidence/delivery/implementation/plan.json#/data/tasks/0'
node scripts/demand-read.mjs "$root" backend 'ref:.evidence/delivery/implementation/plan.json' 2
```

受控入口固定 `ROOT` 和岗位（`product`、`backend`、`frontend`、`acceptance`），候选只提供一个 `KEY` 和可选 `PAGE`。直接传递参数，不把请求拼成宿主 shell 命令；只转交响应，不暴露宿主命令行。工作区和本地文件系统上的冻结目录、日志都由协调者控制，候选不能写入、更换或直接挂载它们。脚本不建立容器隔离、不授权角色，也不记录候选在其工作区内的其他读取。

| 键 | 返回内容 |
| --- | --- |
| `start` | 一页的岗位任务指引与可读键，约 1 KB。 |
| `catalog` | 五个相关调用示例、允许查阅的原件路径、切片引用用法。 |
| `call:FLOW:OCCURRENCE` | `task-context.mjs` 的本岗调用摘录。用已发布且绑定能力卡的精确 ID；例如 `call:direct-order:direct-order#sign`，不要用直签替代按报价签约。 |
| `impact` | `task-impact.mjs` 的本岗影响与复验导航。`ref:impact.json` 可查原始比较结果。 |
| `diff` | 原始 `diff.json`。接口 diff 为空不代表业务未变。 |
| `ref:相对发布路径[#/JSON指针]` | 访问白名单原件：变更输出、计划、OpenAPI、清单登记的切片、验收计划及目录中列出的其他发布物。可将摘录中的相对引用原样加 `ref:`；不接受任意路径、URL 或链接。 |

`ref:` 只从冻结 `reference/` 白名单读取，不追踪原件内的链接；JSON 指针用零基数组下标和标准 `~0`、`~1` 转义，可用 URI 百分号编码。不存在的指针、非法键和越界页均拒绝。去掉指针可取回同一个原件的完整字节；有指针时返回所选 JSON 值（缩进两空格，末尾换行）。

`PAGE` 是一基十进制正整数（无前导零），默认 `1`。每次标准输出不超过 8 KiB。单页只有正文；多页首行是 `--- page N/T ---`，之后是该页正文。按页序去掉首行并直接拼接正文，可复原完整响应，原件不会在分页处拆开 UTF-8 字符。成功退出码 `0`；无效请求 `2`；冻结输入或日志不可用 `1`。失败没有 stdout，stderr 仅给出固定原因，不回显宿主路径或系统错误。

## 读取日志及复算

`ROOT/reads.jsonl` 每次调用追加一个 JSON 行。只记下列字段，不生成机器时间。并行请求的行按实际追加顺序排列；不按岗位重排，也不去重或丢弃失败。记录不含 `ROOT`。

| 字段 | 含义 |
| --- | --- |
| `role`、`key` | 请求参数；缺省是 `null`。 |
| `page` | 请求页（默认 `1`）；非法页码保留为原始字符串。 |
| `bytes` | 发送给调用方的 stdout 字节数，包括多页标记；失败为 `0`，不计 stderr。 |
| `sha256` | stdout 精确字节对应的小写十六进制 SHA-256；失败是空字节串的摘要。 |
| `ok` | 是否成功生成该页。 |

超长非法参数为 `{ "bytes": 原参数的 UTF-8 字节数, "sha256": 原参数摘要 }`，阈值是岗位 64、键 1024、页码 32 字节。其余失败保留原参数。日志使用一次追加写入，不锁住其他读者。不提供有效协调者目录或日志无法写入时，无法落记录，命令不交付正文；协调者须将其当作接入失败处理，而非零阅读。

核对成功行时，以同一份冻结发布物、同版脚本在独立宿主目录重放 `role key page`，将 stdout 原样捕获后用 `wc -c` 和 `shasum -a 256` 核对 `bytes` 与 `sha256`。不要用 shell 命令替换捕获正文：它会删去末尾换行。失败行保留在审计记录中，但不计已发放正文。读取字节不是阅读行为、计费 Token 或实现正确性的证明。

聚焦检查：`node --test scripts/demand-read.test.mjs`，含冻结 `change-B` 的四岗位实测，不使用容器或评分材料。
