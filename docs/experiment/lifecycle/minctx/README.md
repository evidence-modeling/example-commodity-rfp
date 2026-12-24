# E10 · 预编译的岗位最小充分上下文

本目录是 E10 的**预登记协议、输入定义、验收门槛和结果模板**。执行物尚未产生；所有结果、用量、价格和判决均标为 `PENDING`，不得从 E9 或本目录的示例推填。

- [protocol.md](protocol.md)：两轮、四岗位、随机化和计量流程
- [inputs.md](inputs.md)：A/B/C 输入的逐字节定义与冻结 Evidence 引用
- [acceptance.md](acceptance.md)：相同的质量门槛、失败/价格处理和停止规则
- [report.md](report.md)：预留的逐轮、逐岗报告模板
- [脚本说明](../../../../scripts/minctx-package.mjs)：生成、核对和哈希岗位包

## 研究问题与对照

在同一任务、模型、岗位和质量门槛下，把 Evidence 预编译为岗位专用的**最小充分上下文**，是否比完整 Evidence 减少输入消耗，同时不降低交付质量？比较只解释本次冻结题目和两轮重复，不作总体或因果推断。

| 条件 | 定义 | 参与者可见内容 |
| --- | --- | --- |
| **A · SDD** | 共同的需求/规格和起始工作区，不含本题 Evidence 发布物 | 冻结 SDD、题目、可写起始工作区 |
| **B · full Evidence** | A 加冻结 Evidence 全量发布物（完整 reference、计划、影响、差异和登记材料） | A + 完整发布物；可自由选择阅读文件 |
| **C · precompiled role-specific minimum-sufficient context** | A 加由冻结引用编译出的本岗事实包；每一事实可回溯到一个冻结文件/JSON Pointer | A + 仅本岗 `product`、`backend`、`frontend` 或 `acceptance` 包 |

C 不是“把 B 摘要一下”的主观摘录。包由 `scripts/minctx-package.mjs` 从登记的冻结引用确定性生成；检查器要求事实集合与登记完全相同，拒绝缺失、额外、改写或无引用的事实。不得静默从 B、网络、历史运行、其他岗位或协调者补充材料。

## 可复核性边界

`manifest.json` 记录每个 Evidence 文件和岗位包的字节数与 SHA-256；四个包均为规范化 JSON。**包字节数不是模型 Token**：字节用于复核发放物，模型的非缓存输入、输出、缓存读/写和估算价格必须从请求计量中记录，沿用 [E9 指标定义](../metrics.md)。不得用包大小、返回字节或文件系统容量替代 Token，也不得把缺失价格补成零。

执行完成后，只将真实的冻结 manifest、请求计量、质量判决和审计记录放入报告链接；本模板目前不包含结果。
