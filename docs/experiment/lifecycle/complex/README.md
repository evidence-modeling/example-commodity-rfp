# E12 · 跨聚合履约变更实验包

这是一个**预登记协议包**，不包含产品实现、候选补丁或实验结果。它建立在冻结的 E8/E9 输入与生命周期指标口径上，研究一项同时涉及 `inquiry`、`quotation`、`order`、`payment`、`delivery`、`invoice` 的存量变更。

- [变更 brief](brief.md)：研究问题、业务事实、动作可见性、角色和不变项
- [排除清单](exclusions.md)：范围外主题、禁止输入和不可作为通过依据的材料
- [跨层验收矩阵](acceptance-matrix.md)：12 个黑盒场景、事实/动作状态与独立质量门
- [隔离与复放](isolation-replay.md)：A/B 发放、两轮、四岗位、反馈/停止与重放顺序
- [指标和报告模板](metrics.md)：Cost-to-Green、过程指标、空白结果表和限制
- [冻结输入清单](input-manifest.json)：E8/E9 提交、源文件 SHA-256 和 forbidden globs
- [确定性校验](verify.mjs)：校验提交、输入 hash 以及 brief/matrix 的聚合、事实/动作覆盖

运行预检：

```sh
node docs/experiment/lifecycle/complex/verify.mjs
```

输出仅是冻结材料和覆盖契约的校验摘要；`status: ok` 不代表产品实现或实验已经成功。
