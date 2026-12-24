# E9 独立复核

[开工前方案](https://github.com/evidence-modeling/Evidence/issues/107#issuecomment-8020310729) · [发放承诺](https://github.com/evidence-modeling/Evidence/issues/107#issuecomment-8020389352) · [发放时的工具](https://github.com/evidence-modeling/example-commodity-rfp/tree/63212894224fcb977115506be0e466749664f005) · [读取接口](access.md) · [指标字典](../metrics.md) · [E8 用例](https://github.com/evidence-modeling/example-commodity-rfp/pull/19)

## 从公开记录复算

在带结果的采购案例仓库根目录用 Bash、Node 22.23 和 `shasum` 运行。核对分组揭示文件与登记的承诺；用发放提交而不是未来版本检查原工具。复算使用公开的 `meter.json`、`coordination.json`、`reads.json`、`feedback.json`、`audit.json` 与 `verdict.json`，不调用模型或网关。每个 `submission.patch` 直接相对原始输入；返工补丁不与首轮叠加。

~~~sh
set -eo pipefail
repo=$PWD
record=$repo/docs/experiment/lifecycle/demand
frozen=63212894224fcb977115506be0e466749664f005
(cd "$record" && echo '1fa88a8823d6141aef7f7e9bafe0b7090f336a70ff7b03a3f141ccbdbb9d2394  assignment.json' | shasum -a 256 -c -)
while read -r sha file; do
  test "$(git show "$frozen:$file" | shasum -a 256 | cut -d' ' -f1)" = "$sha"
done < "$record/tools.sha256"
node scripts/lifecycle-results.mjs --demand | node scripts/lifecycle-tables.mjs | diff -u "$record/tables.md" -
~~~

## 重放读取与提交

完整历史需要包含 `fix/100-fulfillment-semantics` 和 `experiment/changed-policy` 分支上的两个固定提交，分别对应旧应用和新发布物。用发放提交的工具执行以下步骤；结果目录仍用上文的绝对路径。下例只重放本次实际键和页码，每组/轮次的顺序以原日志为准。`demand-access` 用独立物理目录，不能在参与者工作容器里创建。不要向参与者提供 `$pack` 或宿主终端访问权限。

~~~sh
work=$(mktemp -d)
work=$(cd "$work" && pwd -P)
scripts/lifecycle-inputs --demand > "$work/receipt"
pack=$(head -1 "$work/receipt")
(cd "$pack" && shasum -a 256 -c "$record/inputs.sha256")
scripts/demand-access "$pack/change-B" "$work/reader"
node scripts/demand-replay.mjs "$work/reader" "$record"/{1,2}/change-C*/reads.json
for dir in "$record"/{1,2}/change-*; do
  candidate=$(mktemp -d "$work/submit.XXXXXXXX")
  (cd "$pack/change-A" && tar cf - .) | tar xf - -C "$candidate"
  (cd "$candidate" && patch -s -p1 < "$dir/submission.patch" && shasum -a 256 -c "$dir/code.sha256" >/dev/null)
  printf '%s: %s\n' "${dir#"$record"/}" "$candidate"
done
~~~

交付时按[隔离工作区约定](../isolation.md)分别为 A、B、C 发放 `change-A`、`change-B`、`change-C`。只有 C 可用固定在本岗的查询入口。返工从该组已冻结的代码和交接物开始，B 补回同版 `reference/`，C 使用新的专属查询目录。只转发上轮 `feedback.json` 中该岗位的数组，不发送评测源码、其他组答案或推测的修复办法。

## 真实评分

使用独占、可丢弃的 `068b2b751fc2418cb0e5b1a107145add3e9b4971` 完整干净检出，按[上次复验环境](../triad/replay.md)准备公开 CLI、MySQL 8.4、JDK 17、Maven、npm 依赖与 Chromium。旧 JAR 在 `1606ee3f42f79924d86ef50ac5e9394cd1b8671c` 通过 `mvn -f backend/pom.xml package` 构建。只执行经审阅的提交，实际评分会在本机执行应用和候选自测。`grader`、`oldJar` 和 `candidate` 用绝对路径；每次新建试验目录，分配独立空闲端口。`repo` 需使用上文锁定工具的版本。

~~~sh
trial=$(mktemp -d)/trial
(cd "$grader" && "$repo/scripts/triad-score" --demand "$candidate" "$trial" "$port" "$oldJar")
cat "$trial/score/verdict.json"
~~~

`--demand` 仅为本次评分应用 [acceptance.patch](acceptance.patch)，保留新期限断言和排序，并合入 E3 的付款门槛与 E8 的逐项检查。脚本退出时撤销评分增量。判决依据是全部阶段的结果，不是命令退出码。正式记录不被重评覆盖。每轮附带独立浏览器截图；`regression.json` 的产品层另有一项人工评审，未完成不能当作自动化失败或通过。

## 可审计的范围

计量沿用[请求配对规则](../triad/replay.md)。按岗位从 `reads.json` 和 `coordination.json` 核对实际查询及工具调用覆盖，原始 stdout 通过冻结文件重建。工具摘要不是完整命令文本。B 的任意文件操作没有逐字节阅读日志，不能拿 C 的输出字节和 B 的磁盘容量当作 Token 节省。HTML 与 Markdown 的材料可能被终端截断，实际模型输入以网关和 OMP 计量为准。角色共享同组工作区；容器外仅允许固定查询命令和通用技能，执行约束通过事后审计核对，不是对 Agent 宿主权限的强制隔离。