# 从预登记到同码复验

[登记原文](https://github.com/evidence-modeling/Evidence/issues/104#issuecomment-8019445498) · [派发前最终指纹](https://github.com/evidence-modeling/Evidence/issues/104#issuecomment-8019463322) · [指标定义](../metrics.md) · [发放边界](../isolation.md) · [变更定位](../task-impact.md)

## 不需要模型、网关或外部环境的复算

在案例仓库根目录用 Node 22.23 和 `shasum` 执行。映射的 SHA-256 应与首次登记中的 `assignment.json` 相同。`tools.sha256` 记录发放时的工具；评分脚本、计量逻辑与发包器都可逐项比对。

~~~sh
set -eo pipefail
record=docs/experiment/lifecycle/triad
shasum -a 256 "$record/assignment.json"
frozen=1e203a8913775d33e02ab62c01ec6b7dd214c635
while read -r digest file; do
  test "$(git show "$frozen:$file" | shasum -a 256 | cut -d' ' -f1)" = "$digest"
done < "$record/tools.sha256"
node scripts/lifecycle-results.mjs --triad | node scripts/lifecycle-tables.mjs | diff -u "$record/tables.md" -
~~~

各轮 `meter.json` 与 `coordination.json` 分别记录请求和工具计量、岗位事件与外部干预。请求关联、价格完整性及隐私规则见[计量说明](../replay.md)。`toolBoundary` 用同一工具调用指纹关联指定容器或运行时技能；命令另存不可逆摘要而不发布命令正文。该审计摘要只能核对覆盖和目标，不是完整宿主机访问日志。`sandbox.json` 是启动时从 Docker inspect 选出的实际资源与挂载字段。

`verdict.json` 包含判决、独立浏览器步骤与时间，`checks.json`、`legacy.json`、`regression.json` 分别是业务、升级和回归证据。`audit.json` 区分有观察依据的失败与缺失的材料，只有其中 `feedback` 进入下一轮对应岗位。返工发放时从冻结源码补回**该组**原有的 `reference/`、`scoped/`（如有），不发旧评分目录。每次只用新容器与新会话。无返工的组没有 R1 目录。

### 计量补记

C 组首轮验收岗、返工前端岗在正常 `stop` 后各有一次中止的完成探针：四类 Token 均为 0、无持续时间。原发放版本的采集器要求最后一行必须为 `stop`，因此拒绝导出。修订后的 `lifecycle-meter.py` 只把正常结束后这类零用量、无时长的中止探针原样存到 `untimedAbortedProbes`，不伪造起点或时长。网关未配对的 499 仍在 `unmatchedGateway`，不强行关联或填价。没有因此重跑候选、改变计分、调整定价或补出实际账单。其他岗位按相同采集器复核。发放后还修正了 `task-impact.mjs --json` 的原始场景识别，重建的四份岗位说明与三份输入清单均逐字节一致。

## 重建送评源码

将 `frozenRepo` 设为[实际发放工具](https://github.com/evidence-modeling/example-commodity-rfp/tree/1e203a8913775d33e02ab62c01ec6b7dd214c635)的独立完整检出绝对路径；`repo` 仍指向带结果的版本。

需完整 Git 历史含[两个固定提交](../README.md#固定起点与隔离)。`scripts/triad-inputs` 首行是临时目录；每份清单先在包内按相对路径字节排序再逐个取 SHA-256。检查三份清单。各轮补丁直接相对共同起点，不叠加返工。示例只把候选写入新的临时目录，`code.sha256` 覆盖送评文件，不含交接说明。

~~~sh
repo=$PWD
record=$repo/docs/experiment/lifecycle/triad
receipt=$(mktemp)
# 在上述 frozen 提交的独立检出中发包，不用后续版本替换当时的输入。
"$frozenRepo/scripts/triad-inputs" > "$receipt"
pack=$(head -1 "$receipt")
(cd "$pack" && shasum -a 256 -c "$record/inputs.sha256")
for round in "$record"/change-*; do
  candidate=$(mktemp -d)
  (cd "$pack/change-A" && tar cf - .) | tar xf - -C "$candidate"
  (cd "$candidate" && patch -s -p1 < "$round/submission.patch" && shasum -a 256 -c "$round/code.sha256" >/dev/null)
  printf '%s: %s\n' "${round##*/}" "$candidate"
done
~~~

## 独立运行评分

仅对自己审查过的代码执行。评分会实际启动提交的 Java、前端和 `verify.mjs`，开发容器不是评分环境的安全隔离。使用[原评分环境](../README.md)准备旧版 `a2ee139` 服务 JAR、MySQL 8.4、JDK 17、Maven、Node 22、Chromium、公开 CLI `0.1.0-rc.1` 与前端依赖。在独占、可丢弃的 `068b2b7` 检出中安装 `scripts/install-evidence`、`npm --prefix frontend ci`。不要在日常工作区执行，评分期间会暂时换入提交的 Java 与前端源码。每次指定新的目录、独立空闲端口与旧版 JAR 的绝对路径。

~~~sh
trial=$(mktemp -d)/trial
(cd "$grader" && "$repo/scripts/triad-score" "$candidate" "$trial" "$port" "$oldJar")
cat "$trial/score/verdict.json"
~~~

实际比较判决与各检查结果，不比较随机单号、工作路径或时刻。进程退出成功只表示判分执行完，不是候选全绿。自动评分仅收到固定清单中的源文件、规格和自测；完整性检查只验证提交文件存在且非空，不替代产品文档人工评审。不要将复验结果覆盖原始记录。