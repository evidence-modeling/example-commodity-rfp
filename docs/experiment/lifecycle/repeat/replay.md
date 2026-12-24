## 重算与重放

[执行前登记](https://github.com/evidence-modeling/Evidence/issues/52#issuecomment-8017229903) · [执行协议](README.md) · [分岗和逐轮表](tables.md)。在案例仓库本次提交的根目录用 Node 22 复算。默认不传 --repeat 时仍只计算最初两题。

~~~sh
node scripts/lifecycle-results.mjs --repeat > /tmp/policy-pairs.json
node scripts/lifecycle-tables.mjs < /tmp/policy-pairs.json | diff -u docs/experiment/lifecycle/repeat/tables.md -
~~~

目录为配对号 / change-A 或 change-B；R1、R2 表示同一组的独立返工会话。每轮提交均是相对同一初始包的完整补丁，不能依次叠加。[原重放步骤](../replay.md)中改用 change-A 或 change-B 输入与以下路径，评分检出固定为 068b2b7，旧服务 jar 固定从 a2ee139 构建：

~~~sh
trial=1/change-A
input=$pack/change-A
patch -d "$input" -p1 < "$repo/docs/experiment/lifecycle/repeat/$trial/submission.patch"
# 以下在独立的、已装依赖的变更评分检出内执行，oldjar 为旧包绝对路径
out=$(mktemp -d)/score
bash "$repo/scripts/lifecycle-judge" change "$input" "$out" 18731 "$oldjar"
python3 "$repo/scripts/lifecycle-verdict.py" "$out" change "$input"
node "$repo/scripts/lifecycle-feedback.mjs" "$out" .evidence/acceptance/evidence-acceptance.json
~~~

检查 verdict.json 的 stages、十二项 business 和 UI，结合 checks.json 请求序列、legacy.json 跨版本样本及 regression.json 分层判决。feedback.json 为评分器的机器提取结果，空对象表示无输出；仅在未绿且未达上限时回送。自测不是独立判据。coordination.json 保存实际反馈，meter.json 是分岗位请求与工具事件，保留网关字段，去除账号、路径和会话原文。返工说明中重复带入的上轮事件只统计一次。可复算数字和重放提交，不能重现模型采样、调度或当时的网关价格。
