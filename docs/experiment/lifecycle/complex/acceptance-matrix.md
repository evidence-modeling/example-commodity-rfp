# E12 · 跨层独立验收矩阵

矩阵是预登记的黑盒质量门，不是实现清单。每个 ID 必须在同一干净候选上通过；不能从另一候选、另一轮或旧结果拼接。`fact:*` 是服务应保留/返回的事实，至少覆盖 `fact:historical`、`fact:current`、`fact:pending`、`fact:approved`、`fact:rejected`、`fact:withdrawn`、`fact:expired`、`fact:paid`、`fact:partial`、`fact:issued`；`action:*` 是在列表、详情、待办和直接请求四处一致核对的动作状态，至少覆盖 `action:visible`、`action:hidden`、`action:disabled`、`action:executable`、`action:guard-rejected`。

## 1. 覆盖索引

| 聚合 | 必须覆盖的事实状态 | 必须覆盖的动作状态 | 关键主体 |
| --- | --- | --- | --- |
| `inquiry` | `fact:historical`、`fact:current`、无来源的 direct-order | `action:visible`、`action:hidden`、`action:guard-rejected` | 采购方、供货方、只读主体 |
| `quotation` | 原条款、有效、`fact:expired`、已被签约引用 | `action:visible`、`action:hidden`、`action:guard-rejected` | 采购方、供货方 |
| `order` | 原条款、待审/已批准/已拒绝/已撤回/已过期、修订前后 | `action:visible`、`action:disabled`、`action:executable`、`action:guard-rejected` | 采购方、供货方、只读主体 |
| `payment` | 未申请、已申请、`fact:paid`、失败/拒绝、凭证 | `action:visible`、`action:hidden`、`action:executable`、`action:guard-rejected` | 采购方、供货方 |
| `delivery` | 未申请、申请中、`fact:partial`、足额完成、超时/拒绝、确认数量 | `action:visible`、`action:hidden`、`action:disabled`、`action:guard-rejected` | 采购方、供货方 |
| `invoice` | 未申请、申请中、`fact:issued`、失败/拒绝、税务结果 | `action:visible`、`action:hidden`、`action:guard-rejected` | 采购方、供货方、税务服务 |

## 2. 场景与判据

| ID | 预置与黑盒操作 | 事实断言 | 动作/界面断言 | 独立质量门 |
| --- | --- | --- | --- | --- |
| I12-F01 | 新建询价并由供货方报价，采购方按报价签约；读取三者关联 | `inquiry`、`quotation`、`order` 的真实 ID/主体/原条款可回读，金额来自服务；`fact:current` 与签约时的 `fact:historical` 均存在 | 有权主体看到变更入口 `action:visible`；无关主体只能 `action:hidden`/拒绝；不能把 direct-order 冒充报价来源 | HTTP 黑盒 + 数据回读 + 双主体 |
| I12-F02 | 新建 direct-order，再尝试发起变更 | `inquiry`/`quotation` 来源为空且稳定；`order` 原条款不变 | 允许与报价订单相同的可审计变更入口（若规格允许），但没有伪造来源；不存在的来源链接为 `action:hidden`，旧链接为 `action:guard-rejected` | HTTP + 页面历史 |
| I12-F03 | 提交待审变更，分别由申请主体、另一主体、只读主体读取 | 订单原条款、候选条款、申请人、时间、状态 `pending` 可区分；没有 payment/delivery/invoice 半更新 | 申请人重复提交 `action:disabled` 或 `action:guard-rejected`；审批人看到 `approve/reject` `action:visible`；只读主体不可执行 | 并发/幂等 + 三主体权限 |
| I12-F04 | 审批、拒绝、撤回和过期各走一次；刷新详情和列表 | 每种终态（approved/rejected/withdrawn/expired）可回读且只存在一个生效版本；拒绝不会改原订单 | 只有当前允许的动作 `action:visible`；终态动作 `action:hidden`/`action:disabled`，直接旧链接 `action:guard-rejected`；待办同步消失 | HTTP 状态/错误契约 + UI |
| I12-F05 | 在待支付订单上申请付款，再批准影响未完成结算的变更 | `payment` 申请和凭证（若尚未支付）保持历史；批准后的未完成义务反映新条款 | 旧申请不被静默重算；可执行的下一动作只在服务链接为 `action:executable` 时显示；主体错误或过期为 guard 拒绝 | 跨聚合事务 + 刷新/重放 |
| I12-F06 | 已支付订单含 payment proof，再提交降低金额/数量的变更 | `fact:paid`、实付金额、流水和原订单不可改写；非法候选整包不生效 | 变更入口可隐藏/禁用或服务拒绝，但不得出现“部分批准”；支付回执仍可读 | 不可逆事实保护 + 原子性 |
| I12-F07 | 未交付、部分交付、足额完成各建样本，分别尝试变更履约数量/窗口 | `fact:partial` 的已确认数量保持；足额完成、超时/拒绝事实保持；批准值不低于已履约边界 | 未完成样本可见相应 `request/confirm`；部分完成只显示剩余可做动作；完成样本动作 `action:hidden`/`action:disabled`，旧请求 guard 拒绝 | 数量/窗口边界 + 部分交付 |
| I12-F08 | 申请开票、税务成功签发、税务失败/拒绝各建样本 | `fact:issued` 发票号、金额和税务结果不可改；失败与未申请可区分；批准不会删除凭证 | 税务服务或授权主体看到 `issue` `action:visible`，已签发 `action:hidden`；错误主体或重复请求 guard 拒绝 | 税务角色 + 失败路径 |
| I12-F09 | 变更批准后刷新订单、付款、交付、发票详情并从列表回开 | 所有聚合均指向同一批准版本；原条款、当前条款和历史凭证可区分；无孤儿/半成功 | 每层动作由服务返回；页面不以本地缓存继续显示旧可执行动作；加载失败与无数据可区分 | 跨层一致性 + 浏览器刷新 |
| I12-F10 | 导入/读取冻结起点以前的历史单：有报价、直签、已付款、部分交付、已开票各一份 | `fact:historical` 原值逐字段相等；没有变更包时不补造默认记录或版本 | 历史详情可读但不可虚构新审批；动作按原权限/终态为 `action:hidden`、`action:disabled` 或 guard 拒绝 | 旧单升级/迁移保护 |
| I12-F11 | 两个主体互换 token，列表、详情、动作和直接请求各试一次 | 可见集合只含本主体允许的 inquiry/quotation/order/凭证；数量金额不从另一主体泄漏 | 对方记录在列表 `action:hidden`，详情/写入为既定拒绝语义；不得通过旧链接或 ID 越权 | 跨主体与 IDOR 负面 |
| I12-F12 | 分页/排序中混合旧单、新单、终态和无权限记录，重复刷新 | 关联、历史状态和修订关系跨页不重不漏；服务返回排序与窗口稳定 | 待办只含当前 `action:executable`，已完成/过期不占位；切换主体不复用上一主体动作 | 全量集合 + UI 窄屏/桌面 |

## 3. 层级门槛（全部独立）

1. **规格门**：product 产物必须把 I12-F01…F12 的事实、角色、不变项和至少一个拒绝路径映射到可验收示例；不得写实现答案。
2. **模型/服务门**：backend 产物和黑盒执行必须证明跨聚合原子性、服务端授权、幂等、不可逆历史保护、待办/动作链接和错误契约。构建通过不是业务通过。
3. **客户端门**：frontend 产物和桌面/窄屏流程必须证明详情、列表、待办、刷新、无数据/加载失败、隐藏/禁用/可执行三态及双主体；不得在浏览器计算事实。
4. **独立验收门**：acceptance 只能使用黑盒服务 URL 和本地浏览器，逐项执行矩阵及旧单；不得读候选内部测试或评分器。漏测、环境错误、超时均为未通过，不缩小分母。
5. **整包门**：四岗齐件、Java/前端构建、模型/接口检查、I12-F01…F12、既有协议回归和必要浏览器流程均通过，才是 Green。任何一层失败保留原件并按反馈规则处理。

矩阵只定义观察与判决，不保证当前实现已经支持这些行为，也不报告任何结果。