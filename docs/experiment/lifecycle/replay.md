## 计量与复核

- [执行前的质量门槛和指标定义](metrics.md) · [原始登记评论](https://github.com/evidence-modeling/Evidence/issues/52#issuecomment-8016180709) · [逐岗报告](tables.md)。配置：OMP 19.8.12，Magpie 0.1.7134。实际模型和 effort 见每条请求。两种输入都含明确的业务事实，不代表低信息量需求与完整模型之差。
- 每轮目录的 submission.patch 均相对于**该题最初输入**，返工补丁无需叠加。meter.json 保留分岗 OMP 请求和配对后的 Magpie CSV 白名单列，工具调用和事件；coordination.json 记录外部干预与反馈；checks.json 是独立 HTTP 请求序列，verdict.json 是判决与浏览器操作轨迹，regression.json 是原协议/回归结果。样例中的身份、单号、时间只用于本地测试。原始网关文件包含账号，不发布。主请求起点取 OMP 毫秒时间，task-completion-probe 用结束时间减持续时间还原起点；同秒相同用量以唯一确定的同岗网关会话区分，网关 time 用于核对。交接日志由岗位自报，写文件前的时刻不等于交付完成，主时钟按最后请求结束冻结。交接物数量不是跨岗交流次数。
- 计量用 scripts/lifecycle-meter.py 中的 collect，在 OMP Python eval 传入 archive、该轮岗位名到独立会话名的映射、开工前 UTC 起点。先同步 omp stats，再只读统计库并匹配 magpie usage --csv --agent omp --last 24h，必须在日志窗口内提取。岗位说明末行 EVENTS 数组按岗位放入 events。工具只记时间、名称、错误标签与调用 ID 摘要。缺失结算、重试明细与会话外开销不补价，美元小数舍入来自网关。复算已公开结果不需要本机工具、网关账户、LLM 或联网。

从包含本报告的案例仓库根目录运行（Node 22.23）：

~~~sh
node scripts/lifecycle-results.mjs > /tmp/lifecycle.json
node scripts/lifecycle-tables.mjs < /tmp/lifecycle.json | diff -u docs/experiment/lifecycle/tables.md -
~~~

### 在本机重放某轮提交

准备全历史、两个固定提交、Java 17、Maven、Docker、jq、Node 22、Python 3 和 Chromium。评分会在本地执行候选代码，仅使用隔离的临时副本，先检查补丁。例：

~~~sh
repo=$PWD
scripts/lifecycle-inputs > /tmp/lifecycle-pack.txt
pack=$(head -n 1 /tmp/lifecycle-pack.txt)
trial=build-A
input=$pack/build-A
patch -d "$input" -p1 < "$repo/docs/experiment/lifecycle/$trial/submission.patch"
~~~

评分目录用上文基线（实验二 a2ee139，实验三 068b2b7），在独立干净检出内完成 scripts/install-evidence、npm --prefix frontend ci 及 Playwright 的 Chromium 安装。实验三另在 a2ee139 执行 mvn -q -f backend/pom.xml package，记录其 jar 的绝对路径作为第五参数；实验二不需旧包。对照已公布的同题不同组或轮次，换新的输入包和输出目录，使用空闲端口；不要在同一工作目录并发。

~~~sh
out=$(mktemp -d)/score
bash "$repo/scripts/lifecycle-judge" build "$input" "$out" 18681
python3 "$repo/scripts/lifecycle-verdict.py" "$out" build "$input"
# 变更题用 change-A 或 change-B 的输入，把两处 build 换成 change；judge 命令末尾追加旧 jar 绝对路径。
~~~

每次都用新的数据库卷。评分器在实验三的临时检出内用候选主源码替换原应用进行既有回归，保留冻结测试；不要在日常工作树执行。重放能复验行为，不能重现随机 ID、网络、计价或同一生成轨迹。
