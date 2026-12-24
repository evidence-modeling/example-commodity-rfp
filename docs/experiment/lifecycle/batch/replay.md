# E11 独立重放

重放必须使用冻结发布物和本目录锁定的工具；不要调用模型、网关或未来版本的发布物。E9 的重放和结果文件保持不变。

## 协议级重放

准备一个仅含 `reference/` 的独立访问目录（可用 E9 的 `scripts/demand-access`），然后为每个角色提交完全相同的有序 JSON：

```sh
root=/absolute/path/to/reader
request='{"items":[{"key":"ref:impact.json#/status","page":1},{"key":"ref:impact.json#/status","page":1},{"key":"ref:missing.json","page":1}],"maxItemBytes":8192,"maxTotalBytes":65536}'
for role in product backend frontend acceptance; do
  node scripts/demand-read.mjs "$root" "$role" --batch "$request" > "$role.batch.json"
done
```

核对每个 envelope：`items` 顺序与请求相同；重复项仅在第二项标记 `cacheHit: true`；未知键/越界页/上限违例是显式 `failed` 项；每个成功项的 `bytes` 和 `sha256` 与 UTF-8 `content` 一致。对相同 `role`、请求和冻结发布物重复执行，`fingerprint` 必须相同。按 `reads.jsonl` 的 `index`、`fingerprint` 和 `cacheHit` 核对审计行；不要以 JSON envelope 的字节数替代 item 返回字节。

## 从 E9 读取记录生成 B/C 请求

B/C 不自行挑选材料。先取 A 的实际成功和失败读取顺序，再把每个 A 行的 `key`/`page` 作为一个 `items` 元素（保留失败项用于协议重放），按固定最大值生成 JSON。每批最多 128 项；超出时按原顺序切成连续批次，不重排、不去重。候选代码和 `reference/` 必须来自同一冻结提交。

每个岗位使用独立的私有 reader 目录：

```sh
scripts/demand-access /absolute/path/to/release-pack /absolute/path/to/reader
cat request.json | node scripts/demand-read.mjs /absolute/path/to/reader product --batch
```

也可以将 JSON 作为 `--batch` 的单个参数传入；标准输入形式适合较大的请求文件。

正式协议调用以命令行 JSON 或标准输入为准，结果只从 stdout 读取，错误只从 stderr 读取。任何协议错误（顺序、重复、未知键、越界页、失败项、指纹或上限）必须单独记入 batch 验收，不得被业务验收结果覆盖。

## 运行数据

本次实现交付不包含实验运行数据。重放完成后才填写 `report.md` 的两轮四岗表格、Token/费用/周期和质量判定；不可得的实付账单写“不可得”，不得填零或推算。
