# 客户端交互

[研发任务](tasks.md) · [客户端验收](../../acceptance/interaction-acceptance.json) · [客户端绑定模板](../../acceptance/client-binding.example.json)

<a id="cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c"></a>

## 商品订单合同列表

能力卡 [`cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c`](slices/cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c.json)

<a id="cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c--interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d"></a>

### listContractCommodityOrder

商品订单合同列表

- **交互** `interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#sign`
- **关联任务** [`implementation-task-7efb8c7134b5c315b47a5f1080591f229075a733da1caeb5955c467fa580f632`](tasks.md#implementation-task-7efb8c7134b5c315b47a5f1080591f229075a733da1caeb5955c467fa580f632) · [`implementation-task-7f1b37b92641f9329af07e2d420fe34ffa82cbd6dad912da115d9ce95117ee53`](tasks.md#implementation-task-7f1b37b92641f9329af07e2d420fe34ffa82cbd6dad912da115d9ce95117ee53) · [`implementation-task-84a61b58140b49f25b135546928a4d1fac470cd007d0531b63ea805d942abf8c`](tasks.md#implementation-task-84a61b58140b49f25b135546928a4d1fac470cd007d0531b63ea805d942abf8c)
- **关联操作** `listContractCommodityOrder`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/0` · `implementation` `route.list.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` `#/paths/~1commodity-orders/get`
- **任务缺口** `missing-source` No authored client observation for listContractCommodityOrder.（`cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c`、`interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-1"]`、`["interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-1"]`） · `missing-source` No authored client observation for listContractCommodityOrder.（`cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c`、`interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-2"]`、`["interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-2"]`）
- **任务缺口** `missing-source` No authored client observation for listContractCommodityOrder.（`cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c`、`interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-1"]`、`["interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-1"]`） · `missing-source` No authored client observation for listContractCommodityOrder.（`cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c`、`interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-2"]`、`["interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-2"]`）
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor` · 来源 `service`

<a id="cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c--interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d--b5167381f6a6c2c125969518c8c7fde4cb738f3ec2957248ea9cc141a0f08b5d"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-1`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-1`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `listContractCommodityOrder` · `GET /commodity-orders` · `#/paths/~1commodity-orders/get`
- **场景前置** `direct-order#sign`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-1/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-1/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c--interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7"></a>

### listContractCommodityOrder

商品订单合同列表

- **交互** `interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#sign`
- **关联任务** [`implementation-task-7efb8c7134b5c315b47a5f1080591f229075a733da1caeb5955c467fa580f632`](tasks.md#implementation-task-7efb8c7134b5c315b47a5f1080591f229075a733da1caeb5955c467fa580f632) · [`implementation-task-7f1b37b92641f9329af07e2d420fe34ffa82cbd6dad912da115d9ce95117ee53`](tasks.md#implementation-task-7f1b37b92641f9329af07e2d420fe34ffa82cbd6dad912da115d9ce95117ee53) · [`implementation-task-84a61b58140b49f25b135546928a4d1fac470cd007d0531b63ea805d942abf8c`](tasks.md#implementation-task-84a61b58140b49f25b135546928a4d1fac470cd007d0531b63ea805d942abf8c)
- **关联操作** `listContractCommodityOrder`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/1` · `implementation` `route.list.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` `#/paths/~1commodity-orders/get`
- **任务缺口** `missing-source` No authored client observation for listContractCommodityOrder.（`cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c`、`interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-1"]`、`["interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-1"]`） · `missing-source` No authored client observation for listContractCommodityOrder.（`cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c`、`interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-2"]`、`["interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-2"]`）
- **任务缺口** `missing-source` No authored client observation for listContractCommodityOrder.（`cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c`、`interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-1"]`、`["interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-1"]`） · `missing-source` No authored client observation for listContractCommodityOrder.（`cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c`、`interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-2"]`、`["interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-2"]`）
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor` · 来源 `service`

<a id="cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c--interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7--9bdbee7628c4de755f95acc649c67470012dac8ab4a35499762aeaecad9b7982"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-2`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-2`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `listContractCommodityOrder` · `GET /commodity-orders` · `#/paths/~1commodity-orders/get`
- **场景前置** `direct-order#sign`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-2/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-2/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b"></a>

## 商品询价书列表

能力卡 [`cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b`](slices/cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b.json)

<a id="cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b--interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb"></a>

### listRfpInquiry

商品询价书列表

- **交互** `interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb`
- **角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **业务前置** `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [`implementation-task-9c8d0a4ec99d5b29ca0fc353dbef86de4ddfb47e5f0b901ba8c2635668be4542`](tasks.md#implementation-task-9c8d0a4ec99d5b29ca0fc353dbef86de4ddfb47e5f0b901ba8c2635668be4542) · [`implementation-task-6ac0f97db9393ee150b96698c4c2afea24fd26edcc89a32d8c98e5548bd3147c`](tasks.md#implementation-task-6ac0f97db9393ee150b96698c4c2afea24fd26edcc89a32d8c98e5548bd3147c) · [`implementation-task-20fe39e7b8d19b1830fd50ac9a4e93f1ea34d93f9ac8cbf7972cbdddc5df7f8b`](tasks.md#implementation-task-20fe39e7b8d19b1830fd50ac9a4e93f1ea34d93f9ac8cbf7972cbdddc5df7f8b)
- **关联操作** `listRfpInquiry`
- **来源** `story` `read.context-procurement-negotiation-6d284460912e` `#/steps/1` · `implementation` `route.list.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` `#/paths/~1inquiries/get`
- **任务缺口** `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b`、`interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-2"]`、`["interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-2"]`） · `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b`、`interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-1"]`、`["interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-1"]`）
- **任务缺口** `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b`、`interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-2"]`、`["interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-2"]`） · `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b`、`interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-1"]`、`["interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-1"]`）
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.id` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.started_at` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.expired_at` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.quantity` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku_id` · 来源 `service`

<a id="cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b--interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb--47f3e42829e3c1763b0edfe4b4947c59a896f52341213af647304fa7a5afa742"></a>

#### `read.context-procurement-negotiation-6d284460912e` / `read.context-procurement-negotiation-6d284460912e#get-2`

- **故事步骤** `read.context-procurement-negotiation-6d284460912e` · `get-2`
- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `listRfpInquiry` · `GET /inquiries` · `#/paths/~1inquiries/get`
- **场景前置** `order-from-quotation-procurement-negotiation#inquire`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-2/link/self` · `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-2/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b--interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e"></a>

### listRfpInquiry

商品询价书列表

- **交互** `interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e`
- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **业务前置** `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [`implementation-task-9c8d0a4ec99d5b29ca0fc353dbef86de4ddfb47e5f0b901ba8c2635668be4542`](tasks.md#implementation-task-9c8d0a4ec99d5b29ca0fc353dbef86de4ddfb47e5f0b901ba8c2635668be4542) · [`implementation-task-6ac0f97db9393ee150b96698c4c2afea24fd26edcc89a32d8c98e5548bd3147c`](tasks.md#implementation-task-6ac0f97db9393ee150b96698c4c2afea24fd26edcc89a32d8c98e5548bd3147c) · [`implementation-task-20fe39e7b8d19b1830fd50ac9a4e93f1ea34d93f9ac8cbf7972cbdddc5df7f8b`](tasks.md#implementation-task-20fe39e7b8d19b1830fd50ac9a4e93f1ea34d93f9ac8cbf7972cbdddc5df7f8b)
- **关联操作** `listRfpInquiry`
- **来源** `story` `read.context-procurement-negotiation-6d284460912e` `#/steps/0` · `implementation` `route.list.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` `#/paths/~1inquiries/get`
- **任务缺口** `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b`、`interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-2"]`、`["interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-2"]`） · `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b`、`interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-1"]`、`["interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-1"]`）
- **任务缺口** `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b`、`interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-2"]`、`["interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-2"]`） · `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b`、`interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-1"]`、`["interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-1"]`）
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.id` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.started_at` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.expired_at` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.quantity` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku_id` · 来源 `service`

<a id="cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b--interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e--bcbdaebb7103fd4fd8da009d9ae1654076b70164cdf202bd11f1ba2c83569b36"></a>

#### `read.context-procurement-negotiation-6d284460912e` / `read.context-procurement-negotiation-6d284460912e#get-1`

- **故事步骤** `read.context-procurement-negotiation-6d284460912e` · `get-1`
- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `listRfpInquiry` · `GET /inquiries` · `#/paths/~1inquiries/get`
- **场景前置** `order-from-quotation-procurement-negotiation#inquire`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-1/link/self` · `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-1/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f`](slices/cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f.json)

<a id="cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f--interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465"></a>

### readRequestPayment

读取资源详情

- **交互** `interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#bill`
- **关联任务** [`implementation-task-42ec05b1701a32f6443f6ac50d960413fa63e1780f923eb03fb801b82d8894c6`](tasks.md#implementation-task-42ec05b1701a32f6443f6ac50d960413fa63e1780f923eb03fb801b82d8894c6) · [`implementation-task-eedfdde9528935cd742fa2aaeafc5ddfebac231db74791c5e75f2c0cf1e4ab37`](tasks.md#implementation-task-eedfdde9528935cd742fa2aaeafc5ddfebac231db74791c5e75f2c0cf1e4ab37) · [`implementation-task-b81e4fc2daa2b4c9b9933e58777bd21ca12bd457088e38ec1f1505887fe1ec97`](tasks.md#implementation-task-b81e4fc2daa2b4c9b9933e58777bd21ca12bd457088e38ec1f1505887fe1ec97)
- **关联操作** `readRequestPayment`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/27` · `implementation` `route.read.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f`、`interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-28"]`、`["interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-28"]`） · `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f`、`interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-27"]`、`["interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-27"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f`、`interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-28"]`、`["interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-28"]`） · `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f`、`interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-27"]`、`["interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-27"]`）
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` · 来源 `service`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.id` · 来源 `service`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.started_at` · 来源 `service`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.expired_at` · 来源 `service`

<a id="cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f--interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465--308ec5d77b55bef4c605b554ada575c33d34a5523b3d5e6bd1f7c9167b280c7d"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-28`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-28`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **场景前置** `direct-order#bill`
- **资源绑定** `paymentRequestId` 来自 `direct-order_capture_3_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-28/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-28/schema` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-28/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f--interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b"></a>

### readRequestPayment

读取资源详情

- **交互** `interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#bill`
- **关联任务** [`implementation-task-42ec05b1701a32f6443f6ac50d960413fa63e1780f923eb03fb801b82d8894c6`](tasks.md#implementation-task-42ec05b1701a32f6443f6ac50d960413fa63e1780f923eb03fb801b82d8894c6) · [`implementation-task-eedfdde9528935cd742fa2aaeafc5ddfebac231db74791c5e75f2c0cf1e4ab37`](tasks.md#implementation-task-eedfdde9528935cd742fa2aaeafc5ddfebac231db74791c5e75f2c0cf1e4ab37) · [`implementation-task-b81e4fc2daa2b4c9b9933e58777bd21ca12bd457088e38ec1f1505887fe1ec97`](tasks.md#implementation-task-b81e4fc2daa2b4c9b9933e58777bd21ca12bd457088e38ec1f1505887fe1ec97)
- **关联操作** `readRequestPayment`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/26` · `implementation` `route.read.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f`、`interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-28"]`、`["interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-28"]`） · `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f`、`interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-27"]`、`["interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-27"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f`、`interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-28"]`、`["interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-28"]`） · `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f`、`interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-27"]`、`["interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-27"]`）
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` · 来源 `service`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.id` · 来源 `service`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.started_at` · 来源 `service`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.expired_at` · 来源 `service`

<a id="cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f--interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b--133e5993c867247152376d9ad9d9c6e8bf703719946a749654142cd2b001f990"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-27`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-27`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **场景前置** `direct-order#bill`
- **资源绑定** `paymentRequestId` 来自 `direct-order_capture_3_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-27/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-27/schema` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-27/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be`](slices/cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be.json)

<a id="cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be--interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3"></a>

### readContractCommodityOrder

读取资源详情

- **交互** `interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#sign`
- **关联任务** [`implementation-task-36632e6fbdc5057e912e274f984f388b36f9bc9f993ba467748c45910ac6758e`](tasks.md#implementation-task-36632e6fbdc5057e912e274f984f388b36f9bc9f993ba467748c45910ac6758e) · [`implementation-task-89c3c7c89180afe7b626614c23427952430191cfb9282bcc6d6d4ca265f858dc`](tasks.md#implementation-task-89c3c7c89180afe7b626614c23427952430191cfb9282bcc6d6d4ca265f858dc) · [`implementation-task-f2d79e6070ad337b93595347a43266da6b2adc17980d16144c462cf76547bab9`](tasks.md#implementation-task-f2d79e6070ad337b93595347a43266da6b2adc17980d16144c462cf76547bab9)
- **关联操作** `readContractCommodityOrder`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/21` · `implementation` `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` `#/paths/~1commodity-orders~1%7BcontractId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readContractCommodityOrder.（`cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be`、`interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-22"]`、`["interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-22"]`） · `missing-source` No authored client observation for readContractCommodityOrder.（`cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be`、`interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-21"]`、`["interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-21"]`）
- **任务缺口** `missing-source` No authored client observation for readContractCommodityOrder.（`cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be`、`interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-22"]`、`["interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-22"]`） · `missing-source` No authored client observation for readContractCommodityOrder.（`cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be`、`interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-21"]`、`["interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-21"]`）
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor` · 来源 `service`

<a id="cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be--interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3--f9657aca01f3b7fbcf5ba95cca238787a836ddf627965ded9862d498475c888f"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-22`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-22`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `readContractCommodityOrder` · `GET /commodity-orders/{contractId}` · `#/paths/~1commodity-orders~1%7BcontractId%7D/get`
- **场景前置** `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-22/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-22/schema` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-22/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be--interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2"></a>

### readContractCommodityOrder

读取资源详情

- **交互** `interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#sign`
- **关联任务** [`implementation-task-36632e6fbdc5057e912e274f984f388b36f9bc9f993ba467748c45910ac6758e`](tasks.md#implementation-task-36632e6fbdc5057e912e274f984f388b36f9bc9f993ba467748c45910ac6758e) · [`implementation-task-89c3c7c89180afe7b626614c23427952430191cfb9282bcc6d6d4ca265f858dc`](tasks.md#implementation-task-89c3c7c89180afe7b626614c23427952430191cfb9282bcc6d6d4ca265f858dc) · [`implementation-task-f2d79e6070ad337b93595347a43266da6b2adc17980d16144c462cf76547bab9`](tasks.md#implementation-task-f2d79e6070ad337b93595347a43266da6b2adc17980d16144c462cf76547bab9)
- **关联操作** `readContractCommodityOrder`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/20` · `implementation` `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` `#/paths/~1commodity-orders~1%7BcontractId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readContractCommodityOrder.（`cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be`、`interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-22"]`、`["interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-22"]`） · `missing-source` No authored client observation for readContractCommodityOrder.（`cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be`、`interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-21"]`、`["interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-21"]`）
- **任务缺口** `missing-source` No authored client observation for readContractCommodityOrder.（`cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be`、`interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-22"]`、`["interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-22"]`） · `missing-source` No authored client observation for readContractCommodityOrder.（`cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be`、`interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-21"]`、`["interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-21"]`）
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor` · 来源 `service`

<a id="cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be--interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2--9e6e71dc2a02b983f29cfc05bd0ade5bad6474a479ef3cc49cdb4016ed9099fa"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-21`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-21`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `readContractCommodityOrder` · `GET /commodity-orders/{contractId}` · `#/paths/~1commodity-orders~1%7BcontractId%7D/get`
- **场景前置** `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-21/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-21/schema` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-21/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59`](slices/cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59.json)

<a id="cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59--interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96"></a>

### readRequestInvoice

读取资源详情

- **交互** `interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#invoice`
- **关联任务** [`implementation-task-35363dfbb8cf703e4e078b2d9b837d27bdffbf225a5b6d04947243fce3e2f4e6`](tasks.md#implementation-task-35363dfbb8cf703e4e078b2d9b837d27bdffbf225a5b6d04947243fce3e2f4e6) · [`implementation-task-0affaad5603bf01222d08747daf146709bfe4105fdeb7cd491fdbacdbc548a5d`](tasks.md#implementation-task-0affaad5603bf01222d08747daf146709bfe4105fdeb7cd491fdbacdbc548a5d) · [`implementation-task-f37ad3692565c3fe8456cd003359887df75e3ca7dbf75dd2c7ce6b8b819c0e2c`](tasks.md#implementation-task-f37ad3692565c3fe8456cd003359887df75e3ca7dbf75dd2c7ce6b8b819c0e2c)
- **关联操作** `readRequestInvoice`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/24` · `implementation` `route.read.7396b080-fd2e-5593-b77e-e6100c2181da` `#/paths/~1invoice-requests~1%7BinvoiceRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestInvoice.（`cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59`、`interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-25"]`、`["interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-25"]`） · `missing-source` No authored client observation for readRequestInvoice.（`cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59`、`interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-26"]`、`["interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-26"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestInvoice.（`cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59`、`interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-25"]`、`["interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-25"]`） · `missing-source` No authored client observation for readRequestInvoice.（`cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59`、`interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-26"]`、`["interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-26"]`）
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da` · 来源 `service`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.id` · 来源 `service`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.started_at` · 来源 `service`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.expired_at` · 来源 `service`

<a id="cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59--interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96--1836c7964adef449136a10560d51d7d707ada4d8e6c02550e5d2ff96ceeff8ce"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-25`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-25`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `readRequestInvoice` · `GET /invoice-requests/{invoiceRequestId}` · `#/paths/~1invoice-requests~1%7BinvoiceRequestId%7D/get`
- **场景前置** `direct-order#invoice`
- **资源绑定** `invoiceRequestId` 来自 `read_9_invoiceRequestId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-25/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-25/schema` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-25/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59--interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a"></a>

### readRequestInvoice

读取资源详情

- **交互** `interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#invoice`
- **关联任务** [`implementation-task-35363dfbb8cf703e4e078b2d9b837d27bdffbf225a5b6d04947243fce3e2f4e6`](tasks.md#implementation-task-35363dfbb8cf703e4e078b2d9b837d27bdffbf225a5b6d04947243fce3e2f4e6) · [`implementation-task-0affaad5603bf01222d08747daf146709bfe4105fdeb7cd491fdbacdbc548a5d`](tasks.md#implementation-task-0affaad5603bf01222d08747daf146709bfe4105fdeb7cd491fdbacdbc548a5d) · [`implementation-task-f37ad3692565c3fe8456cd003359887df75e3ca7dbf75dd2c7ce6b8b819c0e2c`](tasks.md#implementation-task-f37ad3692565c3fe8456cd003359887df75e3ca7dbf75dd2c7ce6b8b819c0e2c)
- **关联操作** `readRequestInvoice`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/25` · `implementation` `route.read.7396b080-fd2e-5593-b77e-e6100c2181da` `#/paths/~1invoice-requests~1%7BinvoiceRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestInvoice.（`cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59`、`interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-25"]`、`["interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-25"]`） · `missing-source` No authored client observation for readRequestInvoice.（`cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59`、`interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-26"]`、`["interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-26"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestInvoice.（`cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59`、`interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-25"]`、`["interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-25"]`） · `missing-source` No authored client observation for readRequestInvoice.（`cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59`、`interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-26"]`、`["interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-26"]`）
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da` · 来源 `service`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.id` · 来源 `service`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.started_at` · 来源 `service`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.expired_at` · 来源 `service`

<a id="cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59--interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a--b371276d2b2242bc2de86ccbac3be70568da7cefa95e09ea5e655ced5c7e8f3d"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-26`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-26`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `readRequestInvoice` · `GET /invoice-requests/{invoiceRequestId}` · `#/paths/~1invoice-requests~1%7BinvoiceRequestId%7D/get`
- **场景前置** `direct-order#invoice`
- **资源绑定** `invoiceRequestId` 来自 `read_9_invoiceRequestId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-26/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-26/schema` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-26/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf`](slices/cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf.json)

<a id="cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf--interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da"></a>

### readProposalQuotation

读取资源详情

- **交互** `interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da`
- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **业务前置** `order-from-quotation-procurement-negotiation#quote`
- **关联任务** [`implementation-task-096ce199ec65f2843deef489a5e875b87d5d468d84f72b06b67bde5d86f0ac8e`](tasks.md#implementation-task-096ce199ec65f2843deef489a5e875b87d5d468d84f72b06b67bde5d86f0ac8e) · [`implementation-task-af9d616a6bf9ce8a95cc45767cdb8cb2bb9e51c1aefe31c03a6d230b965923ea`](tasks.md#implementation-task-af9d616a6bf9ce8a95cc45767cdb8cb2bb9e51c1aefe31c03a6d230b965923ea) · [`implementation-task-9193ef00c9d511e27b3baf165cb68454de3664cdba46ef3a0c2b37b7448d5086`](tasks.md#implementation-task-9193ef00c9d511e27b3baf165cb68454de3664cdba46ef3a0c2b37b7448d5086)
- **关联操作** `readProposalQuotation`
- **来源** `story` `read.context-procurement-negotiation-6d284460912e` `#/steps/4` · `implementation` `route.read.96dffcf3-4679-57fa-b68e-fb7b80619f3d` `#/paths/~1quotations~1%7BquotationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readProposalQuotation.（`cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf`、`interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-5"]`、`["interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-5"]`） · `missing-source` No authored client observation for readProposalQuotation.（`cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf`、`interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-6"]`、`["interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-6"]`）
- **任务缺口** `missing-source` No authored client observation for readProposalQuotation.（`cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf`、`interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-5"]`、`["interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-5"]`） · `missing-source` No authored client observation for readProposalQuotation.（`cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf`、`interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-6"]`、`["interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-6"]`）
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.id` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.started_at` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.expired_at` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.quoted_total_minor` · 来源 `service`

<a id="cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf--interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da--eb195543be39d04d4d76cb69c0c01f1695928670960ff7aff847e5306cb677c0"></a>

#### `read.context-procurement-negotiation-6d284460912e` / `read.context-procurement-negotiation-6d284460912e#get-5`

- **故事步骤** `read.context-procurement-negotiation-6d284460912e` · `get-5`
- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `readProposalQuotation` · `GET /quotations/{quotationId}` · `#/paths/~1quotations~1%7BquotationId%7D/get`
- **场景前置** `order-from-quotation-procurement-negotiation#quote`
- **资源绑定** `quotationId` 来自 `read_2_quotationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-5/link/self` · `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-5/schema` · `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-5/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf--interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83"></a>

### readProposalQuotation

读取资源详情

- **交互** `interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83`
- **角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **业务前置** `order-from-quotation-procurement-negotiation#quote`
- **关联任务** [`implementation-task-096ce199ec65f2843deef489a5e875b87d5d468d84f72b06b67bde5d86f0ac8e`](tasks.md#implementation-task-096ce199ec65f2843deef489a5e875b87d5d468d84f72b06b67bde5d86f0ac8e) · [`implementation-task-af9d616a6bf9ce8a95cc45767cdb8cb2bb9e51c1aefe31c03a6d230b965923ea`](tasks.md#implementation-task-af9d616a6bf9ce8a95cc45767cdb8cb2bb9e51c1aefe31c03a6d230b965923ea) · [`implementation-task-9193ef00c9d511e27b3baf165cb68454de3664cdba46ef3a0c2b37b7448d5086`](tasks.md#implementation-task-9193ef00c9d511e27b3baf165cb68454de3664cdba46ef3a0c2b37b7448d5086)
- **关联操作** `readProposalQuotation`
- **来源** `story` `read.context-procurement-negotiation-6d284460912e` `#/steps/5` · `implementation` `route.read.96dffcf3-4679-57fa-b68e-fb7b80619f3d` `#/paths/~1quotations~1%7BquotationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readProposalQuotation.（`cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf`、`interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-5"]`、`["interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-5"]`） · `missing-source` No authored client observation for readProposalQuotation.（`cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf`、`interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-6"]`、`["interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-6"]`）
- **任务缺口** `missing-source` No authored client observation for readProposalQuotation.（`cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf`、`interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-5"]`、`["interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-5"]`） · `missing-source` No authored client observation for readProposalQuotation.（`cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf`、`interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-6"]`、`["interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-6"]`）
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.id` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.started_at` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.expired_at` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.quoted_total_minor` · 来源 `service`

<a id="cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf--interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83--bc0c3dc371158cae959fd5e3f71269b7e8e32ff6320c6292af6a291c10d5899e"></a>

#### `read.context-procurement-negotiation-6d284460912e` / `read.context-procurement-negotiation-6d284460912e#get-6`

- **故事步骤** `read.context-procurement-negotiation-6d284460912e` · `get-6`
- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `readProposalQuotation` · `GET /quotations/{quotationId}` · `#/paths/~1quotations~1%7BquotationId%7D/get`
- **场景前置** `order-from-quotation-procurement-negotiation#quote`
- **资源绑定** `quotationId` 来自 `read_2_quotationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-6/link/self` · `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-6/schema` · `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-6/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136`](slices/cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136.json)

<a id="cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136--interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8"></a>

### readConfirmationPayment

读取资源详情

- **交互** `interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#pay`
- **关联任务** [`implementation-task-d423a04041529f18b2406103ea316e0ee6e2c0742c24c5c493f7b4b65bc1530d`](tasks.md#implementation-task-d423a04041529f18b2406103ea316e0ee6e2c0742c24c5c493f7b4b65bc1530d) · [`implementation-task-a312dbddd9605f7eb979745deef20e7c9bf3bf3c89f907dd3d8b411ad7f1d8cb`](tasks.md#implementation-task-a312dbddd9605f7eb979745deef20e7c9bf3bf3c89f907dd3d8b411ad7f1d8cb) · [`implementation-task-8b9697585be2094a96466f9ae5278f3e410d53a430ef4619dcd76a3c09784475`](tasks.md#implementation-task-8b9697585be2094a96466f9ae5278f3e410d53a430ef4619dcd76a3c09784475)
- **关联操作** `readConfirmationPayment`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/18` · `implementation` `route.read.bbe6000e-09f7-5523-bd9c-5882059d572f` `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136`、`interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-19"]`、`["interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-19"]`） · `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136`、`interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-20"]`、`["interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-20"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136`、`interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-19"]`、`["interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-19"]`） · `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136`、`interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-20"]`、`["interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-20"]`）
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.id` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.confirmed_at` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.paid_minor` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.payment_proof_id` · 来源 `service`

<a id="cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136--interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8--934a71271a845ebe50349a309d49aa2de8a6755477e64259fc6df9a796c740fb"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-19`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-19`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **场景前置** `direct-order#pay`
- **资源绑定** `paymentConfirmationId` 来自 `read_4_paymentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-19/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-19/schema` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-19/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136--interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4"></a>

### readConfirmationPayment

读取资源详情

- **交互** `interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#pay`
- **关联任务** [`implementation-task-d423a04041529f18b2406103ea316e0ee6e2c0742c24c5c493f7b4b65bc1530d`](tasks.md#implementation-task-d423a04041529f18b2406103ea316e0ee6e2c0742c24c5c493f7b4b65bc1530d) · [`implementation-task-a312dbddd9605f7eb979745deef20e7c9bf3bf3c89f907dd3d8b411ad7f1d8cb`](tasks.md#implementation-task-a312dbddd9605f7eb979745deef20e7c9bf3bf3c89f907dd3d8b411ad7f1d8cb) · [`implementation-task-8b9697585be2094a96466f9ae5278f3e410d53a430ef4619dcd76a3c09784475`](tasks.md#implementation-task-8b9697585be2094a96466f9ae5278f3e410d53a430ef4619dcd76a3c09784475)
- **关联操作** `readConfirmationPayment`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/19` · `implementation` `route.read.bbe6000e-09f7-5523-bd9c-5882059d572f` `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136`、`interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-19"]`、`["interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-19"]`） · `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136`、`interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-20"]`、`["interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-20"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136`、`interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-19"]`、`["interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-19"]`） · `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136`、`interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-20"]`、`["interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-20"]`）
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.id` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.confirmed_at` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.paid_minor` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.payment_proof_id` · 来源 `service`

<a id="cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136--interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4--704d6e0a880ec0b1afc7b0726af75fbc9d83396464a15ae580bcd4f2112046bd"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-20`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-20`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **场景前置** `direct-order#pay`
- **资源绑定** `paymentConfirmationId` 来自 `read_4_paymentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-20/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-20/schema` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-20/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d`](slices/cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d.json)

<a id="cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d--interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860"></a>

### readRfpInquiry

读取资源详情

- **交互** `interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860`
- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **业务前置** `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [`implementation-task-4d46245fb3cf1eca06d2809ef9309178ad2c150b1d20ac38673b556e28bd5585`](tasks.md#implementation-task-4d46245fb3cf1eca06d2809ef9309178ad2c150b1d20ac38673b556e28bd5585) · [`implementation-task-bd5c9da393e48ef020147fc7ec73ec352f91cd575e9679b6a38bd957d56e64f0`](tasks.md#implementation-task-bd5c9da393e48ef020147fc7ec73ec352f91cd575e9679b6a38bd957d56e64f0) · [`implementation-task-1ba219f8b2904ebd4dd8153ea0d239a192832a57b22af70db0550134dc03d34d`](tasks.md#implementation-task-1ba219f8b2904ebd4dd8153ea0d239a192832a57b22af70db0550134dc03d34d)
- **关联操作** `readRfpInquiry`
- **来源** `story` `read.context-procurement-negotiation-6d284460912e` `#/steps/6` · `implementation` `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d`、`interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-7"]`、`["interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-7"]`） · `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d`、`interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-8"]`、`["interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-8"]`）
- **任务缺口** `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d`、`interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-7"]`、`["interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-7"]`） · `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d`、`interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-8"]`、`["interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-8"]`）
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.id` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.started_at` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.expired_at` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.quantity` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku_id` · 来源 `service`

<a id="cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d--interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860--2c5700e52aee4f8f295ce5e761bbac0e52d512f78ec86cafde0c2dfb5dca7dad"></a>

#### `read.context-procurement-negotiation-6d284460912e` / `read.context-procurement-negotiation-6d284460912e#get-7`

- **故事步骤** `read.context-procurement-negotiation-6d284460912e` · `get-7`
- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `readRfpInquiry` · `GET /inquiries/{inquiryId}` · `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **场景前置** `order-from-quotation-procurement-negotiation#inquire`
- **资源绑定** `inquiryId` 来自 `order-from-quotation-procurement-negotiation_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-7/link/self` · `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-7/schema` · `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-7/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d--interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d"></a>

### readRfpInquiry

读取资源详情

- **交互** `interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d`
- **角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **业务前置** `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [`implementation-task-4d46245fb3cf1eca06d2809ef9309178ad2c150b1d20ac38673b556e28bd5585`](tasks.md#implementation-task-4d46245fb3cf1eca06d2809ef9309178ad2c150b1d20ac38673b556e28bd5585) · [`implementation-task-bd5c9da393e48ef020147fc7ec73ec352f91cd575e9679b6a38bd957d56e64f0`](tasks.md#implementation-task-bd5c9da393e48ef020147fc7ec73ec352f91cd575e9679b6a38bd957d56e64f0) · [`implementation-task-1ba219f8b2904ebd4dd8153ea0d239a192832a57b22af70db0550134dc03d34d`](tasks.md#implementation-task-1ba219f8b2904ebd4dd8153ea0d239a192832a57b22af70db0550134dc03d34d)
- **关联操作** `readRfpInquiry`
- **来源** `story` `read.context-procurement-negotiation-6d284460912e` `#/steps/7` · `implementation` `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d`、`interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-7"]`、`["interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-7"]`） · `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d`、`interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-8"]`、`["interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-8"]`）
- **任务缺口** `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d`、`interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-7"]`、`["interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-7"]`） · `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d`、`interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-8"]`、`["interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-8"]`）
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.id` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.started_at` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.expired_at` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.quantity` · 来源 `service`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku_id` · 来源 `service`

<a id="cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d--interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d--dd8ece9782efcf2b7800f00467f9bb90d7da3e0c6566c112196c7f0a9a33c8c2"></a>

#### `read.context-procurement-negotiation-6d284460912e` / `read.context-procurement-negotiation-6d284460912e#get-8`

- **故事步骤** `read.context-procurement-negotiation-6d284460912e` · `get-8`
- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `readRfpInquiry` · `GET /inquiries/{inquiryId}` · `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **场景前置** `order-from-quotation-procurement-negotiation#inquire`
- **资源绑定** `inquiryId` 来自 `order-from-quotation-procurement-negotiation_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-8/link/self` · `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-8/schema` · `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-8/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd`](slices/cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd.json)

<a id="cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd--interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80"></a>

### readRequestDelivery

读取资源详情

- **交互** `interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#ship`
- **关联任务** [`implementation-task-e46ff65a7c9dab176acae292e3df4856db0b068234a9180054fe0633a6e8b397`](tasks.md#implementation-task-e46ff65a7c9dab176acae292e3df4856db0b068234a9180054fe0633a6e8b397) · [`implementation-task-b7e9e1fb13269ff60721e0d979ff0e9d6d619b8a6f2b2959cfa18c9e5a250456`](tasks.md#implementation-task-b7e9e1fb13269ff60721e0d979ff0e9d6d619b8a6f2b2959cfa18c9e5a250456) · [`implementation-task-04fd4a0e5464a25256344437cf7226e2a4036689d26430c5d26c2a732555911d`](tasks.md#implementation-task-04fd4a0e5464a25256344437cf7226e2a4036689d26430c5d26c2a732555911d)
- **关联操作** `readRequestDelivery`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/22` · `implementation` `route.read.ef856da5-0362-5997-ba39-b1a54a6fdb70` `#/paths/~1delivery-requests~1%7BdeliveryRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestDelivery.（`cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd`、`interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-23"]`、`["interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-23"]`） · `missing-source` No authored client observation for readRequestDelivery.（`cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd`、`interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-24"]`、`["interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-24"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestDelivery.（`cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd`、`interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-23"]`、`["interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-23"]`） · `missing-source` No authored client observation for readRequestDelivery.（`cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd`、`interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-24"]`、`["interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-24"]`）
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70` · 来源 `service`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.id` · 来源 `service`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.started_at` · 来源 `service`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.expired_at` · 来源 `service`

<a id="cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd--interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80--f82d7d2999858b19e9d86623c977c5a31800e64921f3029d48a4bcab7aae36a6"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-23`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-23`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `readRequestDelivery` · `GET /delivery-requests/{deliveryRequestId}` · `#/paths/~1delivery-requests~1%7BdeliveryRequestId%7D/get`
- **场景前置** `direct-order#ship`
- **资源绑定** `deliveryRequestId` 来自 `direct-order_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-23/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-23/schema` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-23/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd--interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883"></a>

### readRequestDelivery

读取资源详情

- **交互** `interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#ship`
- **关联任务** [`implementation-task-e46ff65a7c9dab176acae292e3df4856db0b068234a9180054fe0633a6e8b397`](tasks.md#implementation-task-e46ff65a7c9dab176acae292e3df4856db0b068234a9180054fe0633a6e8b397) · [`implementation-task-b7e9e1fb13269ff60721e0d979ff0e9d6d619b8a6f2b2959cfa18c9e5a250456`](tasks.md#implementation-task-b7e9e1fb13269ff60721e0d979ff0e9d6d619b8a6f2b2959cfa18c9e5a250456) · [`implementation-task-04fd4a0e5464a25256344437cf7226e2a4036689d26430c5d26c2a732555911d`](tasks.md#implementation-task-04fd4a0e5464a25256344437cf7226e2a4036689d26430c5d26c2a732555911d)
- **关联操作** `readRequestDelivery`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/23` · `implementation` `route.read.ef856da5-0362-5997-ba39-b1a54a6fdb70` `#/paths/~1delivery-requests~1%7BdeliveryRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestDelivery.（`cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd`、`interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-23"]`、`["interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-23"]`） · `missing-source` No authored client observation for readRequestDelivery.（`cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd`、`interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-24"]`、`["interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-24"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestDelivery.（`cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd`、`interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-23"]`、`["interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-23"]`） · `missing-source` No authored client observation for readRequestDelivery.（`cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd`、`interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-24"]`、`["interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-24"]`）
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70` · 来源 `service`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.id` · 来源 `service`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.started_at` · 来源 `service`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.expired_at` · 来源 `service`

<a id="cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd--interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883--6fb15edb1c892ece90a455acf620c684d22d6185795f1fd1db86d81090ae8a82"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-24`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-24`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `readRequestDelivery` · `GET /delivery-requests/{deliveryRequestId}` · `#/paths/~1delivery-requests~1%7BdeliveryRequestId%7D/get`
- **场景前置** `direct-order#ship`
- **资源绑定** `deliveryRequestId` 来自 `direct-order_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-24/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-24/schema` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-24/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73`](slices/cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73.json)

<a id="cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73--interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354"></a>

### readConfirmationDelivery

读取资源详情

- **交互** `interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#deliver`
- **关联任务** [`implementation-task-a398042d5f9ceb6d392124ee40b0abbac7f8bd8611c0d8e61976ddc45220e5b1`](tasks.md#implementation-task-a398042d5f9ceb6d392124ee40b0abbac7f8bd8611c0d8e61976ddc45220e5b1) · [`implementation-task-1992c20c1d38955c1fa18a926eb9356fb91d64038a324442909579addab0ca73`](tasks.md#implementation-task-1992c20c1d38955c1fa18a926eb9356fb91d64038a324442909579addab0ca73) · [`implementation-task-dbd9d8a77ec5d114c03b37a2ecb605b1651f869c94a368015bdef032e0718fc9`](tasks.md#implementation-task-dbd9d8a77ec5d114c03b37a2ecb605b1651f869c94a368015bdef032e0718fc9)
- **关联操作** `readConfirmationDelivery`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/15` · `implementation` `route.read.f99ee3f1-ece4-559c-b8f9-a484898c705e` `#/paths/~1delivery-confirmations~1%7BdeliveryConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationDelivery.（`cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73`、`interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-16"]`、`["interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-16"]`） · `missing-source` No authored client observation for readConfirmationDelivery.（`cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73`、`interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-15"]`、`["interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-15"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationDelivery.（`cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73`、`interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-16"]`、`["interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-16"]`） · `missing-source` No authored client observation for readConfirmationDelivery.（`cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73`、`interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-15"]`、`["interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-15"]`）
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.id` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.confirmed_at` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.delivered_quantity` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.dispatch_note_id` · 来源 `service`

<a id="cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73--interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354--2bb570abeb408697eafde7efbb40749dab7ff6247a50fe3f504fe68cfa747ddc"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-16`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-16`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `readConfirmationDelivery` · `GET /delivery-confirmations/{deliveryConfirmationId}` · `#/paths/~1delivery-confirmations~1%7BdeliveryConfirmationId%7D/get`
- **场景前置** `direct-order#deliver`
- **资源绑定** `deliveryConfirmationId` 来自 `read_7_deliveryConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-16/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-16/schema` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-16/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73--interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef"></a>

### readConfirmationDelivery

读取资源详情

- **交互** `interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#deliver`
- **关联任务** [`implementation-task-a398042d5f9ceb6d392124ee40b0abbac7f8bd8611c0d8e61976ddc45220e5b1`](tasks.md#implementation-task-a398042d5f9ceb6d392124ee40b0abbac7f8bd8611c0d8e61976ddc45220e5b1) · [`implementation-task-1992c20c1d38955c1fa18a926eb9356fb91d64038a324442909579addab0ca73`](tasks.md#implementation-task-1992c20c1d38955c1fa18a926eb9356fb91d64038a324442909579addab0ca73) · [`implementation-task-dbd9d8a77ec5d114c03b37a2ecb605b1651f869c94a368015bdef032e0718fc9`](tasks.md#implementation-task-dbd9d8a77ec5d114c03b37a2ecb605b1651f869c94a368015bdef032e0718fc9)
- **关联操作** `readConfirmationDelivery`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/14` · `implementation` `route.read.f99ee3f1-ece4-559c-b8f9-a484898c705e` `#/paths/~1delivery-confirmations~1%7BdeliveryConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationDelivery.（`cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73`、`interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-16"]`、`["interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-16"]`） · `missing-source` No authored client observation for readConfirmationDelivery.（`cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73`、`interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-15"]`、`["interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-15"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationDelivery.（`cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73`、`interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-16"]`、`["interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-16"]`） · `missing-source` No authored client observation for readConfirmationDelivery.（`cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73`、`interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-15"]`、`["interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-15"]`）
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.id` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.confirmed_at` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.delivered_quantity` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.dispatch_note_id` · 来源 `service`

<a id="cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73--interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef--9ee27f5a0c286a639a917d9997dd83d21cbaab29543e7c1876a25b8121dcdd99"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-15`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-15`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `readConfirmationDelivery` · `GET /delivery-confirmations/{deliveryConfirmationId}` · `#/paths/~1delivery-confirmations~1%7BdeliveryConfirmationId%7D/get`
- **场景前置** `direct-order#deliver`
- **资源绑定** `deliveryConfirmationId` 来自 `read_7_deliveryConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-15/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-15/schema` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-15/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d`](slices/cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d.json)

<a id="cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d--interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4"></a>

### readConfirmationInvoice

读取资源详情

- **交互** `interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#issued`
- **关联任务** [`implementation-task-a92685b5b2768e6ef7837dbb8de7f4d44b826c2b68764e6640dba502470975fd`](tasks.md#implementation-task-a92685b5b2768e6ef7837dbb8de7f4d44b826c2b68764e6640dba502470975fd) · [`implementation-task-5ea7885dbf75a88b78bf55ff8e9b98a4dc1b78b3fabd95ab1ed3181eb11ccd26`](tasks.md#implementation-task-5ea7885dbf75a88b78bf55ff8e9b98a4dc1b78b3fabd95ab1ed3181eb11ccd26) · [`implementation-task-992186c37d34e5a96e8eff72f4c6aff9e02b2c71bcbbdab94323d1635ce246fb`](tasks.md#implementation-task-992186c37d34e5a96e8eff72f4c6aff9e02b2c71bcbbdab94323d1635ce246fb)
- **关联操作** `readConfirmationInvoice`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/17` · `implementation` `route.read.fb73d517-5b34-57b4-8cc2-2eae06bd8d31` `#/paths/~1invoice-confirmations~1%7BinvoiceConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationInvoice.（`cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d`、`interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-18"]`、`["interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-18"]`） · `missing-source` No authored client observation for readConfirmationInvoice.（`cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d`、`interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-17"]`、`["interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-17"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationInvoice.（`cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d`、`interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-18"]`、`["interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-18"]`） · `missing-source` No authored client observation for readConfirmationInvoice.（`cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d`、`interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-17"]`、`["interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-17"]`）
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.id` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.confirmed_at` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoice_number` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoiced_minor` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.tax_minor` · 来源 `service`

<a id="cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d--interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4--35113cab981ea1d4c32b82060030e7c0dfcd3310f0cfc43865b00ddc1b626e13"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-18`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-18`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `readConfirmationInvoice` · `GET /invoice-confirmations/{invoiceConfirmationId}` · `#/paths/~1invoice-confirmations~1%7BinvoiceConfirmationId%7D/get`
- **场景前置** `direct-order#issued`
- **资源绑定** `invoiceConfirmationId` 来自 `read_10_invoiceConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-18/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-18/schema` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-18/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d--interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997"></a>

### readConfirmationInvoice

读取资源详情

- **交互** `interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#issued`
- **关联任务** [`implementation-task-a92685b5b2768e6ef7837dbb8de7f4d44b826c2b68764e6640dba502470975fd`](tasks.md#implementation-task-a92685b5b2768e6ef7837dbb8de7f4d44b826c2b68764e6640dba502470975fd) · [`implementation-task-5ea7885dbf75a88b78bf55ff8e9b98a4dc1b78b3fabd95ab1ed3181eb11ccd26`](tasks.md#implementation-task-5ea7885dbf75a88b78bf55ff8e9b98a4dc1b78b3fabd95ab1ed3181eb11ccd26) · [`implementation-task-992186c37d34e5a96e8eff72f4c6aff9e02b2c71bcbbdab94323d1635ce246fb`](tasks.md#implementation-task-992186c37d34e5a96e8eff72f4c6aff9e02b2c71bcbbdab94323d1635ce246fb)
- **关联操作** `readConfirmationInvoice`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/16` · `implementation` `route.read.fb73d517-5b34-57b4-8cc2-2eae06bd8d31` `#/paths/~1invoice-confirmations~1%7BinvoiceConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationInvoice.（`cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d`、`interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-18"]`、`["interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-18"]`） · `missing-source` No authored client observation for readConfirmationInvoice.（`cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d`、`interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-17"]`、`["interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-17"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationInvoice.（`cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d`、`interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-18"]`、`["interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-18"]`） · `missing-source` No authored client observation for readConfirmationInvoice.（`cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d`、`interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-17"]`、`["interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-17"]`）
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.id` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.confirmed_at` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoice_number` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoiced_minor` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.tax_minor` · 来源 `service`

<a id="cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d--interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997--4af5210e8a95e08127ec01582e2f7652ce7ddb19280f4796921a0ecd570b3ddc"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-17`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-17`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `readConfirmationInvoice` · `GET /invoice-confirmations/{invoiceConfirmationId}` · `#/paths/~1invoice-confirmations~1%7BinvoiceConfirmationId%7D/get`
- **场景前置** `direct-order#issued`
- **资源绑定** `invoiceConfirmationId` 来自 `read_10_invoiceConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-17/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-17/schema` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-17/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200`](slices/cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200.json)

<a id="cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200--interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b"></a>

### read-from-request.paymentConfirmationPayment

读取资源详情

- **交互** `interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#pay` · `direct-order#sign`
- **关联任务** [`implementation-task-2696e35ae7e9a736ce11f7e75a0a2a3af94455f7333121287e4fc707bcaa4e80`](tasks.md#implementation-task-2696e35ae7e9a736ce11f7e75a0a2a3af94455f7333121287e4fc707bcaa4e80) · [`implementation-task-5a6b4fca85d794aee910d44b54bb1b181d60c582051d2e135324c3a63e2e6202`](tasks.md#implementation-task-5a6b4fca85d794aee910d44b54bb1b181d60c582051d2e135324c3a63e2e6202) · [`implementation-task-76703f2e682f64ea1bf67039c02ee96ce22baa9af8221cae547a258a2157c7a1`](tasks.md#implementation-task-76703f2e682f64ea1bf67039c02ee96ce22baa9af8221cae547a258a2157c7a1)
- **关联操作** `read-from-request.paymentConfirmationPayment`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/13` · `implementation` `route.read-from-50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.bbe6000e-09f7-5523-bd9c-5882059d572f` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200`、`interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-14"]`、`["interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-14"]`） · `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200`、`interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-13"]`、`["interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-13"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200`、`interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-14"]`、`["interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-14"]`） · `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200`、`interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-13"]`、`["interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-13"]`）
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.id` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.confirmed_at` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.paid_minor` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.payment_proof_id` · 来源 `service`

<a id="cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200--interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b--960fe391bc745e7c4e276735dd80e5056da17df55259695ba7da5f42563b9eba"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-14`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-14`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `read-from-request.paymentConfirmationPayment` · `GET /commodity-orders/{contractId}/payment/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/get`
- **场景前置** `direct-order#pay` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-14/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-14/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200--interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7"></a>

### read-from-request.paymentConfirmationPayment

读取资源详情

- **交互** `interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#pay` · `direct-order#sign`
- **关联任务** [`implementation-task-2696e35ae7e9a736ce11f7e75a0a2a3af94455f7333121287e4fc707bcaa4e80`](tasks.md#implementation-task-2696e35ae7e9a736ce11f7e75a0a2a3af94455f7333121287e4fc707bcaa4e80) · [`implementation-task-5a6b4fca85d794aee910d44b54bb1b181d60c582051d2e135324c3a63e2e6202`](tasks.md#implementation-task-5a6b4fca85d794aee910d44b54bb1b181d60c582051d2e135324c3a63e2e6202) · [`implementation-task-76703f2e682f64ea1bf67039c02ee96ce22baa9af8221cae547a258a2157c7a1`](tasks.md#implementation-task-76703f2e682f64ea1bf67039c02ee96ce22baa9af8221cae547a258a2157c7a1)
- **关联操作** `read-from-request.paymentConfirmationPayment`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/12` · `implementation` `route.read-from-50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.bbe6000e-09f7-5523-bd9c-5882059d572f` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200`、`interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-14"]`、`["interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-14"]`） · `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200`、`interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-13"]`、`["interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-13"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200`、`interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-14"]`、`["interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-14"]`） · `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200`、`interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-13"]`、`["interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-13"]`）
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.id` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.confirmed_at` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.paid_minor` · 来源 `service`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.payment_proof_id` · 来源 `service`

<a id="cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200--interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7--f4c573faadd350698a4a412caee537eb3d354267c82385724c08a7f674cd837b"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-13`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-13`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `read-from-request.paymentConfirmationPayment` · `GET /commodity-orders/{contractId}/payment/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/get`
- **场景前置** `direct-order#pay` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-13/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-13/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0`](slices/cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0.json)

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0--interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30"></a>

### read-from-contract.commodity-orderRequestPayment

读取资源详情

- **交互** `interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#bill` · `direct-order#sign`
- **关联任务** [`implementation-task-e5f9701525623d6d3a8fd0ecfbf5518768c93bfc91984a2a145b96dc1a03f08b`](tasks.md#implementation-task-e5f9701525623d6d3a8fd0ecfbf5518768c93bfc91984a2a145b96dc1a03f08b) · [`implementation-task-40869f8f7bea968c555d92ed486c99d84c0cc9a27d586010ea824731ab4b6905`](tasks.md#implementation-task-40869f8f7bea968c555d92ed486c99d84c0cc9a27d586010ea824731ab4b6905) · [`implementation-task-5ca85dbfaef96662049b72b7eb5aa75a816dfc1391605fac106eb337594a9c78`](tasks.md#implementation-task-5ca85dbfaef96662049b72b7eb5aa75a816dfc1391605fac106eb337594a9c78)
- **关联操作** `read-from-contract.commodity-orderRequestPayment`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/7` · `implementation` `route.read-from-58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.commodity-orderRequestPayment.（`cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0`、`interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-8"]`、`["interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-8"]`） · `missing-source` No authored client observation for read-from-contract.commodity-orderRequestPayment.（`cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0`、`interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-7"]`、`["interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-7"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.commodity-orderRequestPayment.（`cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0`、`interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-8"]`、`["interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-8"]`） · `missing-source` No authored client observation for read-from-contract.commodity-orderRequestPayment.（`cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0`、`interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-7"]`、`["interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-7"]`）
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` · 来源 `service`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.id` · 来源 `service`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.started_at` · 来源 `service`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0--interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30--d76688a567ff0cf04274a959709780646a54d13cfb2b3dcc4b008e84852952cd"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-8`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-8`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `read-from-contract.commodity-orderRequestPayment` · `GET /commodity-orders/{contractId}/payment` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/get`
- **场景前置** `direct-order#bill` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-8/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-8/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0--interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1"></a>

### read-from-contract.commodity-orderRequestPayment

读取资源详情

- **交互** `interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#bill` · `direct-order#sign`
- **关联任务** [`implementation-task-e5f9701525623d6d3a8fd0ecfbf5518768c93bfc91984a2a145b96dc1a03f08b`](tasks.md#implementation-task-e5f9701525623d6d3a8fd0ecfbf5518768c93bfc91984a2a145b96dc1a03f08b) · [`implementation-task-40869f8f7bea968c555d92ed486c99d84c0cc9a27d586010ea824731ab4b6905`](tasks.md#implementation-task-40869f8f7bea968c555d92ed486c99d84c0cc9a27d586010ea824731ab4b6905) · [`implementation-task-5ca85dbfaef96662049b72b7eb5aa75a816dfc1391605fac106eb337594a9c78`](tasks.md#implementation-task-5ca85dbfaef96662049b72b7eb5aa75a816dfc1391605fac106eb337594a9c78)
- **关联操作** `read-from-contract.commodity-orderRequestPayment`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/6` · `implementation` `route.read-from-58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.commodity-orderRequestPayment.（`cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0`、`interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-8"]`、`["interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-8"]`） · `missing-source` No authored client observation for read-from-contract.commodity-orderRequestPayment.（`cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0`、`interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-7"]`、`["interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-7"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.commodity-orderRequestPayment.（`cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0`、`interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-8"]`、`["interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-8"]`） · `missing-source` No authored client observation for read-from-contract.commodity-orderRequestPayment.（`cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0`、`interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-7"]`、`["interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-7"]`）
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` · 来源 `service`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.id` · 来源 `service`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.started_at` · 来源 `service`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0--interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1--d1d2745b3d389486b76df91f96b2b16aeb3235b4c82b21c0a5633c66b77909ab"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-7`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-7`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `read-from-contract.commodity-orderRequestPayment` · `GET /commodity-orders/{contractId}/payment` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/get`
- **场景前置** `direct-order#bill` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-7/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-7/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c`](slices/cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c.json)

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c--interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56"></a>

### read-from-contract.commodity-orderRequestDelivery

读取资源详情

- **交互** `interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#ship` · `direct-order#sign`
- **关联任务** [`implementation-task-f9104f9c005bddc4c734b95ca5f14576c7bfe64fb64260ab976bfcbf2bff3f5e`](tasks.md#implementation-task-f9104f9c005bddc4c734b95ca5f14576c7bfe64fb64260ab976bfcbf2bff3f5e) · [`implementation-task-2863c36ae00d2b8fa22d7ae859a018db08eecb691bb5aaf9b7ddc6de5e954184`](tasks.md#implementation-task-2863c36ae00d2b8fa22d7ae859a018db08eecb691bb5aaf9b7ddc6de5e954184) · [`implementation-task-5e4b24c372d36883edc8efe02413327bc009d93fd6125e2f237a06335721ed01`](tasks.md#implementation-task-5e4b24c372d36883edc8efe02413327bc009d93fd6125e2f237a06335721ed01)
- **关联操作** `read-from-contract.commodity-orderRequestDelivery`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/2` · `implementation` `route.read-from-58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.ef856da5-0362-5997-ba39-b1a54a6fdb70` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.commodity-orderRequestDelivery.（`cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c`、`interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-3"]`、`["interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-3"]`） · `missing-source` No authored client observation for read-from-contract.commodity-orderRequestDelivery.（`cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c`、`interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-4"]`、`["interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-4"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.commodity-orderRequestDelivery.（`cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c`、`interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-3"]`、`["interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-3"]`） · `missing-source` No authored client observation for read-from-contract.commodity-orderRequestDelivery.（`cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c`、`interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-4"]`、`["interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-4"]`）
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70` · 来源 `service`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.id` · 来源 `service`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.started_at` · 来源 `service`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c--interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56--29c22f294cbb605626baf58bc567ce1ba86cff0132e82bf6ad1068df98fbdeec"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-3`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-3`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `read-from-contract.commodity-orderRequestDelivery` · `GET /commodity-orders/{contractId}/delivery` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/get`
- **场景前置** `direct-order#ship` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-3/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-3/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c--interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0"></a>

### read-from-contract.commodity-orderRequestDelivery

读取资源详情

- **交互** `interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#ship` · `direct-order#sign`
- **关联任务** [`implementation-task-f9104f9c005bddc4c734b95ca5f14576c7bfe64fb64260ab976bfcbf2bff3f5e`](tasks.md#implementation-task-f9104f9c005bddc4c734b95ca5f14576c7bfe64fb64260ab976bfcbf2bff3f5e) · [`implementation-task-2863c36ae00d2b8fa22d7ae859a018db08eecb691bb5aaf9b7ddc6de5e954184`](tasks.md#implementation-task-2863c36ae00d2b8fa22d7ae859a018db08eecb691bb5aaf9b7ddc6de5e954184) · [`implementation-task-5e4b24c372d36883edc8efe02413327bc009d93fd6125e2f237a06335721ed01`](tasks.md#implementation-task-5e4b24c372d36883edc8efe02413327bc009d93fd6125e2f237a06335721ed01)
- **关联操作** `read-from-contract.commodity-orderRequestDelivery`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/3` · `implementation` `route.read-from-58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.ef856da5-0362-5997-ba39-b1a54a6fdb70` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.commodity-orderRequestDelivery.（`cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c`、`interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-3"]`、`["interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-3"]`） · `missing-source` No authored client observation for read-from-contract.commodity-orderRequestDelivery.（`cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c`、`interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-4"]`、`["interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-4"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.commodity-orderRequestDelivery.（`cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c`、`interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-3"]`、`["interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-3"]`） · `missing-source` No authored client observation for read-from-contract.commodity-orderRequestDelivery.（`cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c`、`interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-4"]`、`["interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-4"]`）
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70` · 来源 `service`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.id` · 来源 `service`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.started_at` · 来源 `service`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c--interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0--d87f03036a3930c6fa16fadc5a2ca0b6fe8bd73331b50f53f361a8327e733d68"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-4`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-4`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `read-from-contract.commodity-orderRequestDelivery` · `GET /commodity-orders/{contractId}/delivery` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/get`
- **场景前置** `direct-order#ship` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-4/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-4/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1`](slices/cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1.json)

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1--interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0"></a>

### read-from-contract.commodity-orderRequestInvoice

读取资源详情

- **交互** `interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#invoice` · `direct-order#sign`
- **关联任务** [`implementation-task-3858a3e7ac1da658f652df1f7d50f1ce5572487118d8a2fbda7c747dc6a6cefb`](tasks.md#implementation-task-3858a3e7ac1da658f652df1f7d50f1ce5572487118d8a2fbda7c747dc6a6cefb) · [`implementation-task-28ad037671647717fc6fdb77ef3cbac0b421b900ac775cd8ae41da954fae5e68`](tasks.md#implementation-task-28ad037671647717fc6fdb77ef3cbac0b421b900ac775cd8ae41da954fae5e68) · [`implementation-task-8ca4837623d205a6b0b5fd3e6619f7fbc2db33c043b5e89de12a53a572881fcb`](tasks.md#implementation-task-8ca4837623d205a6b0b5fd3e6619f7fbc2db33c043b5e89de12a53a572881fcb)
- **关联操作** `read-from-contract.commodity-orderRequestInvoice`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/4` · `implementation` `route.read-from-58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.7396b080-fd2e-5593-b77e-e6100c2181da` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.commodity-orderRequestInvoice.（`cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1`、`interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-5"]`、`["interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-5"]`） · `missing-source` No authored client observation for read-from-contract.commodity-orderRequestInvoice.（`cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1`、`interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-6"]`、`["interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-6"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.commodity-orderRequestInvoice.（`cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1`、`interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-5"]`、`["interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-5"]`） · `missing-source` No authored client observation for read-from-contract.commodity-orderRequestInvoice.（`cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1`、`interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-6"]`、`["interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-6"]`）
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da` · 来源 `service`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.id` · 来源 `service`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.started_at` · 来源 `service`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1--interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0--af326490e628a6ec171fc05a378e6d2b7e6168be72ceb5c5ff1ed0a345358c95"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-5`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-5`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `read-from-contract.commodity-orderRequestInvoice` · `GET /commodity-orders/{contractId}/invoice` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/get`
- **场景前置** `direct-order#invoice` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-5/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-5/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1--interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de"></a>

### read-from-contract.commodity-orderRequestInvoice

读取资源详情

- **交互** `interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#invoice` · `direct-order#sign`
- **关联任务** [`implementation-task-3858a3e7ac1da658f652df1f7d50f1ce5572487118d8a2fbda7c747dc6a6cefb`](tasks.md#implementation-task-3858a3e7ac1da658f652df1f7d50f1ce5572487118d8a2fbda7c747dc6a6cefb) · [`implementation-task-28ad037671647717fc6fdb77ef3cbac0b421b900ac775cd8ae41da954fae5e68`](tasks.md#implementation-task-28ad037671647717fc6fdb77ef3cbac0b421b900ac775cd8ae41da954fae5e68) · [`implementation-task-8ca4837623d205a6b0b5fd3e6619f7fbc2db33c043b5e89de12a53a572881fcb`](tasks.md#implementation-task-8ca4837623d205a6b0b5fd3e6619f7fbc2db33c043b5e89de12a53a572881fcb)
- **关联操作** `read-from-contract.commodity-orderRequestInvoice`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/5` · `implementation` `route.read-from-58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.7396b080-fd2e-5593-b77e-e6100c2181da` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.commodity-orderRequestInvoice.（`cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1`、`interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-5"]`、`["interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-5"]`） · `missing-source` No authored client observation for read-from-contract.commodity-orderRequestInvoice.（`cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1`、`interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-6"]`、`["interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-6"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.commodity-orderRequestInvoice.（`cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1`、`interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-5"]`、`["interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-5"]`） · `missing-source` No authored client observation for read-from-contract.commodity-orderRequestInvoice.（`cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1`、`interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-6"]`、`["interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-6"]`）
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da` · 来源 `service`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.id` · 来源 `service`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.started_at` · 来源 `service`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1--interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de--6a35a14f62c2f53d9c91535731d98d1aa7217bb7ace11ec7a8e8de5a4da9d202"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-6`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-6`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `read-from-contract.commodity-orderRequestInvoice` · `GET /commodity-orders/{contractId}/invoice` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/get`
- **场景前置** `direct-order#invoice` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-6/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-6/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a`](slices/cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a.json)

<a id="cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a--interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82"></a>

### read-from-request.invoiceConfirmationInvoice

读取资源详情

- **交互** `interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#issued` · `direct-order#sign`
- **关联任务** [`implementation-task-7aae14dacaebf3ec623a9b8f53a2f73cfdb930c29719dcdac0befe313c43e553`](tasks.md#implementation-task-7aae14dacaebf3ec623a9b8f53a2f73cfdb930c29719dcdac0befe313c43e553) · [`implementation-task-b708dd2788f5c8bd0dcba348c8b252ae845cf49786c6548898f298d148077705`](tasks.md#implementation-task-b708dd2788f5c8bd0dcba348c8b252ae845cf49786c6548898f298d148077705) · [`implementation-task-60ed3dead8ef80db18dae9ec6a4e6f4b5712cf8f511d471db97a8f641d41cfa3`](tasks.md#implementation-task-60ed3dead8ef80db18dae9ec6a4e6f4b5712cf8f511d471db97a8f641d41cfa3)
- **关联操作** `read-from-request.invoiceConfirmationInvoice`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/11` · `implementation` `route.read-from-7396b080-fd2e-5593-b77e-e6100c2181da.fb73d517-5b34-57b4-8cc2-2eae06bd8d31` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.invoiceConfirmationInvoice.（`cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a`、`interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-12"]`、`["interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-12"]`） · `missing-source` No authored client observation for read-from-request.invoiceConfirmationInvoice.（`cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a`、`interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-11"]`、`["interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-11"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.invoiceConfirmationInvoice.（`cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a`、`interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-12"]`、`["interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-12"]`） · `missing-source` No authored client observation for read-from-request.invoiceConfirmationInvoice.（`cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a`、`interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-11"]`、`["interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-11"]`）
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.id` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.confirmed_at` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoice_number` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoiced_minor` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.tax_minor` · 来源 `service`

<a id="cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a--interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82--2695ab4224b138732f5303071a07b16830cbd112bbbed1d62c77072d6831444d"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-12`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-12`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `read-from-request.invoiceConfirmationInvoice` · `GET /commodity-orders/{contractId}/invoice/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/get`
- **场景前置** `direct-order#issued` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-12/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-12/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a--interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d"></a>

### read-from-request.invoiceConfirmationInvoice

读取资源详情

- **交互** `interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#issued` · `direct-order#sign`
- **关联任务** [`implementation-task-7aae14dacaebf3ec623a9b8f53a2f73cfdb930c29719dcdac0befe313c43e553`](tasks.md#implementation-task-7aae14dacaebf3ec623a9b8f53a2f73cfdb930c29719dcdac0befe313c43e553) · [`implementation-task-b708dd2788f5c8bd0dcba348c8b252ae845cf49786c6548898f298d148077705`](tasks.md#implementation-task-b708dd2788f5c8bd0dcba348c8b252ae845cf49786c6548898f298d148077705) · [`implementation-task-60ed3dead8ef80db18dae9ec6a4e6f4b5712cf8f511d471db97a8f641d41cfa3`](tasks.md#implementation-task-60ed3dead8ef80db18dae9ec6a4e6f4b5712cf8f511d471db97a8f641d41cfa3)
- **关联操作** `read-from-request.invoiceConfirmationInvoice`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/10` · `implementation` `route.read-from-7396b080-fd2e-5593-b77e-e6100c2181da.fb73d517-5b34-57b4-8cc2-2eae06bd8d31` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.invoiceConfirmationInvoice.（`cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a`、`interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-12"]`、`["interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-12"]`） · `missing-source` No authored client observation for read-from-request.invoiceConfirmationInvoice.（`cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a`、`interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-11"]`、`["interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-11"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.invoiceConfirmationInvoice.（`cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a`、`interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-12"]`、`["interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-12"]`） · `missing-source` No authored client observation for read-from-request.invoiceConfirmationInvoice.（`cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a`、`interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-11"]`、`["interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-11"]`）
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.id` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.confirmed_at` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoice_number` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoiced_minor` · 来源 `service`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.tax_minor` · 来源 `service`

<a id="cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a--interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d--d8d88b5d2b4d82cea620b1d3a6f589bac5121f840fc5c11118411d1bf261acd3"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-11`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-11`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `read-from-request.invoiceConfirmationInvoice` · `GET /commodity-orders/{contractId}/invoice/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/get`
- **场景前置** `direct-order#issued` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-11/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-11/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484`](slices/cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484.json)

<a id="cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484--interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1"></a>

### read-from-proposal.quotationContractCommodityOrder

读取资源详情

- **交互** `interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1`
- **角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **业务前置** `order-from-quotation#sign` · `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [`implementation-task-79970d63e61c707a0368015d9d76892418ebe5296362102d71627c6846ee0698`](tasks.md#implementation-task-79970d63e61c707a0368015d9d76892418ebe5296362102d71627c6846ee0698) · [`implementation-task-25121cf316942df0f32adfc4ee76f717d4d703bb465875411e0d65f4183d9cf8`](tasks.md#implementation-task-25121cf316942df0f32adfc4ee76f717d4d703bb465875411e0d65f4183d9cf8) · [`implementation-task-910fd2dacace194c2fd3abc0d72fa6c4a0654dbcf6a95c62a2f12c305afad38f`](tasks.md#implementation-task-910fd2dacace194c2fd3abc0d72fa6c4a0654dbcf6a95c62a2f12c305afad38f)
- **关联操作** `read-from-proposal.quotationContractCommodityOrder`
- **来源** `story` `read.context-procurement-negotiation-459f1e9bae1c` `#/steps/1` · `implementation` `route.read-from-96dffcf3-4679-57fa-b68e-fb7b80619f3d.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation~1commodity-orders/get`
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.quotationContractCommodityOrder.（`cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484`、`interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1`、`["read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-2"]`、`["interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1","read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-2"]`） · `missing-source` No authored client observation for read-from-proposal.quotationContractCommodityOrder.（`cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484`、`interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff`、`["read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-1"]`、`["interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff","read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-1"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.quotationContractCommodityOrder.（`cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484`、`interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1`、`["read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-2"]`、`["interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1","read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-2"]`） · `missing-source` No authored client observation for read-from-proposal.quotationContractCommodityOrder.（`cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484`、`interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff`、`["read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-1"]`、`["interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff","read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-1"]`）
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor` · 来源 `service`

<a id="cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484--interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1--5e3fbb8a6940f4175c89163dda9b58a5154b8768b88724e46d2dcc7f810652d0"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `read.context-procurement-negotiation-459f1e9bae1c#get-2`

- **故事步骤** `read.context-procurement-negotiation-459f1e9bae1c` · `get-2`
- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `read-from-proposal.quotationContractCommodityOrder` · `GET /inquiries/{inquiryId}/quotation/commodity-orders` · `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation~1commodity-orders/get`
- **场景前置** `order-from-quotation#sign` · `order-from-quotation-procurement-negotiation#inquire`
- **资源绑定** `inquiryId` 来自 `order-from-quotation_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-procurement-negotiation-459f1e9bae1c/read.context-procurement-negotiation-459f1e9bae1c%23get-2/link/self` · `read.context-procurement-negotiation-459f1e9bae1c/read.context-procurement-negotiation-459f1e9bae1c%23get-2/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484--interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff"></a>

### read-from-proposal.quotationContractCommodityOrder

读取资源详情

- **交互** `interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff`
- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **业务前置** `order-from-quotation#sign` · `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [`implementation-task-79970d63e61c707a0368015d9d76892418ebe5296362102d71627c6846ee0698`](tasks.md#implementation-task-79970d63e61c707a0368015d9d76892418ebe5296362102d71627c6846ee0698) · [`implementation-task-25121cf316942df0f32adfc4ee76f717d4d703bb465875411e0d65f4183d9cf8`](tasks.md#implementation-task-25121cf316942df0f32adfc4ee76f717d4d703bb465875411e0d65f4183d9cf8) · [`implementation-task-910fd2dacace194c2fd3abc0d72fa6c4a0654dbcf6a95c62a2f12c305afad38f`](tasks.md#implementation-task-910fd2dacace194c2fd3abc0d72fa6c4a0654dbcf6a95c62a2f12c305afad38f)
- **关联操作** `read-from-proposal.quotationContractCommodityOrder`
- **来源** `story` `read.context-procurement-negotiation-459f1e9bae1c` `#/steps/0` · `implementation` `route.read-from-96dffcf3-4679-57fa-b68e-fb7b80619f3d.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation~1commodity-orders/get`
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.quotationContractCommodityOrder.（`cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484`、`interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1`、`["read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-2"]`、`["interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1","read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-2"]`） · `missing-source` No authored client observation for read-from-proposal.quotationContractCommodityOrder.（`cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484`、`interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff`、`["read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-1"]`、`["interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff","read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-1"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.quotationContractCommodityOrder.（`cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484`、`interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1`、`["read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-2"]`、`["interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1","read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-2"]`） · `missing-source` No authored client observation for read-from-proposal.quotationContractCommodityOrder.（`cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484`、`interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff`、`["read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-1"]`、`["interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff","read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-1"]`）
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor` · 来源 `service`

<a id="cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484--interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff--06570dc3d05cfb5107666b026ddddfc8a882596da53f19c2ea54ff5d4c8546b3"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `read.context-procurement-negotiation-459f1e9bae1c#get-1`

- **故事步骤** `read.context-procurement-negotiation-459f1e9bae1c` · `get-1`
- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `read-from-proposal.quotationContractCommodityOrder` · `GET /inquiries/{inquiryId}/quotation/commodity-orders` · `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation~1commodity-orders/get`
- **场景前置** `order-from-quotation#sign` · `order-from-quotation-procurement-negotiation#inquire`
- **资源绑定** `inquiryId` 来自 `order-from-quotation_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-procurement-negotiation-459f1e9bae1c/read.context-procurement-negotiation-459f1e9bae1c%23get-1/link/self` · `read.context-procurement-negotiation-459f1e9bae1c/read.context-procurement-negotiation-459f1e9bae1c%23get-1/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39`](slices/cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39.json)

<a id="cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39--interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028"></a>

### read-from-rfp.inquiryProposalQuotation

读取资源详情

- **交互** `interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028`
- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **业务前置** `order-from-quotation-procurement-negotiation#quote` · `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [`implementation-task-3d30f970c8abb208237c9ac700792d417fadfc6177360d2cdbf48cdd1bcd54b8`](tasks.md#implementation-task-3d30f970c8abb208237c9ac700792d417fadfc6177360d2cdbf48cdd1bcd54b8) · [`implementation-task-bf5fcfe01003fd03cb56d848578f6839bce9d4d836cf32fa6627d632b3298fa7`](tasks.md#implementation-task-bf5fcfe01003fd03cb56d848578f6839bce9d4d836cf32fa6627d632b3298fa7) · [`implementation-task-07b5c36b69f60dddafbbbf6c95e0c47aa45d99e3c82a0dd488d418ae84d44a81`](tasks.md#implementation-task-07b5c36b69f60dddafbbbf6c95e0c47aa45d99e3c82a0dd488d418ae84d44a81)
- **关联操作** `read-from-rfp.inquiryProposalQuotation`
- **来源** `story` `read.context-procurement-negotiation-6d284460912e` `#/steps/2` · `implementation` `route.read-from-c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.96dffcf3-4679-57fa-b68e-fb7b80619f3d` `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-rfp.inquiryProposalQuotation.（`cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39`、`interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-3"]`、`["interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-3"]`） · `missing-source` No authored client observation for read-from-rfp.inquiryProposalQuotation.（`cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39`、`interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-4"]`、`["interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-4"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-rfp.inquiryProposalQuotation.（`cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39`、`interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-3"]`、`["interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-3"]`） · `missing-source` No authored client observation for read-from-rfp.inquiryProposalQuotation.（`cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39`、`interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-4"]`、`["interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-4"]`）
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.id` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.started_at` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.expired_at` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.quoted_total_minor` · 来源 `service`

<a id="cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39--interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028--0353bc880f1902c253a79668d4ad4cd6de242a2a88f279e49728827f7cc2d214"></a>

#### `read.context-procurement-negotiation-6d284460912e` / `read.context-procurement-negotiation-6d284460912e#get-3`

- **故事步骤** `read.context-procurement-negotiation-6d284460912e` · `get-3`
- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `read-from-rfp.inquiryProposalQuotation` · `GET /inquiries/{inquiryId}/quotation` · `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/get`
- **场景前置** `order-from-quotation-procurement-negotiation#quote` · `order-from-quotation-procurement-negotiation#inquire`
- **资源绑定** `inquiryId` 来自 `order-from-quotation-procurement-negotiation_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-3/link/self` · `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-3/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39--interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836"></a>

### read-from-rfp.inquiryProposalQuotation

读取资源详情

- **交互** `interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836`
- **角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **业务前置** `order-from-quotation-procurement-negotiation#quote` · `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [`implementation-task-3d30f970c8abb208237c9ac700792d417fadfc6177360d2cdbf48cdd1bcd54b8`](tasks.md#implementation-task-3d30f970c8abb208237c9ac700792d417fadfc6177360d2cdbf48cdd1bcd54b8) · [`implementation-task-bf5fcfe01003fd03cb56d848578f6839bce9d4d836cf32fa6627d632b3298fa7`](tasks.md#implementation-task-bf5fcfe01003fd03cb56d848578f6839bce9d4d836cf32fa6627d632b3298fa7) · [`implementation-task-07b5c36b69f60dddafbbbf6c95e0c47aa45d99e3c82a0dd488d418ae84d44a81`](tasks.md#implementation-task-07b5c36b69f60dddafbbbf6c95e0c47aa45d99e3c82a0dd488d418ae84d44a81)
- **关联操作** `read-from-rfp.inquiryProposalQuotation`
- **来源** `story` `read.context-procurement-negotiation-6d284460912e` `#/steps/3` · `implementation` `route.read-from-c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.96dffcf3-4679-57fa-b68e-fb7b80619f3d` `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-rfp.inquiryProposalQuotation.（`cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39`、`interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-3"]`、`["interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-3"]`） · `missing-source` No authored client observation for read-from-rfp.inquiryProposalQuotation.（`cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39`、`interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-4"]`、`["interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-4"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-rfp.inquiryProposalQuotation.（`cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39`、`interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-3"]`、`["interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-3"]`） · `missing-source` No authored client observation for read-from-rfp.inquiryProposalQuotation.（`cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39`、`interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-4"]`、`["interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-4"]`）
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.id` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.started_at` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.expired_at` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.quoted_total_minor` · 来源 `service`

<a id="cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39--interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836--eac232803560f15ca1da000086ac184633874cba1213beaa2b6e09ab16f8c020"></a>

#### `read.context-procurement-negotiation-6d284460912e` / `read.context-procurement-negotiation-6d284460912e#get-4`

- **故事步骤** `read.context-procurement-negotiation-6d284460912e` · `get-4`
- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `read-from-rfp.inquiryProposalQuotation` · `GET /inquiries/{inquiryId}/quotation` · `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/get`
- **场景前置** `order-from-quotation-procurement-negotiation#quote` · `order-from-quotation-procurement-negotiation#inquire`
- **资源绑定** `inquiryId` 来自 `order-from-quotation-procurement-negotiation_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-4/link/self` · `read.context-procurement-negotiation-6d284460912e/read.context-procurement-negotiation-6d284460912e%23get-4/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a`](slices/cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a.json)

<a id="cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a--interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3"></a>

### read-from-request.deliveryConfirmationDelivery

读取资源详情

- **交互** `interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#deliver` · `direct-order#sign`
- **关联任务** [`implementation-task-cee79bd2902cf2df1f3dd5d85025e55aab13d068d4f23605ddd589c04096bbe5`](tasks.md#implementation-task-cee79bd2902cf2df1f3dd5d85025e55aab13d068d4f23605ddd589c04096bbe5) · [`implementation-task-1e47e7351d222224c48d2ed9970d249e4c8ee24933bf6f1dc93013d8000b044f`](tasks.md#implementation-task-1e47e7351d222224c48d2ed9970d249e4c8ee24933bf6f1dc93013d8000b044f) · [`implementation-task-2dbf5642958e10ff7b800d0962c5191c8c38562a19a67be77c37d6a0075fd6d6`](tasks.md#implementation-task-2dbf5642958e10ff7b800d0962c5191c8c38562a19a67be77c37d6a0075fd6d6)
- **关联操作** `read-from-request.deliveryConfirmationDelivery`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/9` · `implementation` `route.read-from-ef856da5-0362-5997-ba39-b1a54a6fdb70.f99ee3f1-ece4-559c-b8f9-a484898c705e` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.deliveryConfirmationDelivery.（`cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a`、`interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-10"]`、`["interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-10"]`） · `missing-source` No authored client observation for read-from-request.deliveryConfirmationDelivery.（`cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a`、`interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-9"]`、`["interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-9"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.deliveryConfirmationDelivery.（`cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a`、`interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-10"]`、`["interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-10"]`） · `missing-source` No authored client observation for read-from-request.deliveryConfirmationDelivery.（`cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a`、`interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-9"]`、`["interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-9"]`）
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.id` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.confirmed_at` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.delivered_quantity` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.dispatch_note_id` · 来源 `service`

<a id="cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a--interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3--1fa785903a17ee94729820440d06bbd312b68d560b31c5a88075c090f84a6880"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-10`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-10`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `read-from-request.deliveryConfirmationDelivery` · `GET /commodity-orders/{contractId}/delivery/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/get`
- **场景前置** `direct-order#deliver` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-10/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-10/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a--interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c"></a>

### read-from-request.deliveryConfirmationDelivery

读取资源详情

- **交互** `interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#deliver` · `direct-order#sign`
- **关联任务** [`implementation-task-cee79bd2902cf2df1f3dd5d85025e55aab13d068d4f23605ddd589c04096bbe5`](tasks.md#implementation-task-cee79bd2902cf2df1f3dd5d85025e55aab13d068d4f23605ddd589c04096bbe5) · [`implementation-task-1e47e7351d222224c48d2ed9970d249e4c8ee24933bf6f1dc93013d8000b044f`](tasks.md#implementation-task-1e47e7351d222224c48d2ed9970d249e4c8ee24933bf6f1dc93013d8000b044f) · [`implementation-task-2dbf5642958e10ff7b800d0962c5191c8c38562a19a67be77c37d6a0075fd6d6`](tasks.md#implementation-task-2dbf5642958e10ff7b800d0962c5191c8c38562a19a67be77c37d6a0075fd6d6)
- **关联操作** `read-from-request.deliveryConfirmationDelivery`
- **来源** `story` `read.context-commodity-order-6c9ecf5e9388` `#/steps/8` · `implementation` `route.read-from-ef856da5-0362-5997-ba39-b1a54a6fdb70.f99ee3f1-ece4-559c-b8f9-a484898c705e` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.deliveryConfirmationDelivery.（`cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a`、`interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-10"]`、`["interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-10"]`） · `missing-source` No authored client observation for read-from-request.deliveryConfirmationDelivery.（`cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a`、`interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-9"]`、`["interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-9"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.deliveryConfirmationDelivery.（`cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a`、`interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-10"]`、`["interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-10"]`） · `missing-source` No authored client observation for read-from-request.deliveryConfirmationDelivery.（`cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a`、`interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-9"]`、`["interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-9"]`）
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.id` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.confirmed_at` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.delivered_quantity` · 来源 `service`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.dispatch_note_id` · 来源 `service`

<a id="cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a--interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c--819ecac9e92efc6a917bf9adbd5c8b75d8a4470440dad866ea4ae386a0e2fcef"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `read.context-commodity-order-6c9ecf5e9388#get-9`

- **故事步骤** `read.context-commodity-order-6c9ecf5e9388` · `get-9`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `read-from-request.deliveryConfirmationDelivery` · `GET /commodity-orders/{contractId}/delivery/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/get`
- **场景前置** `direct-order#deliver` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-9/link/self` · `read.context-commodity-order-6c9ecf5e9388/read.context-commodity-order-6c9ecf5e9388%23get-9/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0"></a>

## 登记货款支付回执

能力卡 [`cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0`](slices/cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0.json)

<a id="cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0--interaction-288eebe09dfcbc3395940f1277e8d911ba0113b1ac1aac65b7cb6188f54483eb"></a>

### confirmConfirmationPayment

采购方按《货款支付申请》通过快捷支付渠道付款，取得《支付凭证》后向供货方出具《货款支付回执》。回执记载实付150元及对应的支付流水。

- **交互** `interaction-288eebe09dfcbc3395940f1277e8d911ba0113b1ac1aac65b7cb6188f54483eb`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `order-from-quotation#bill` · `order-from-quotation#pay#discover`
- **关联任务** [`implementation-task-762ea4ca5027aa39eb0356a77293f575580902963bcec33c939069da5aaa509b`](tasks.md#implementation-task-762ea4ca5027aa39eb0356a77293f575580902963bcec33c939069da5aaa509b) · [`implementation-task-d04df64a0d41a8ea54bfcc09002aa1dc955fdec871b547563cb76c39beb283e2`](tasks.md#implementation-task-d04df64a0d41a8ea54bfcc09002aa1dc955fdec871b547563cb76c39beb283e2) · [`implementation-task-5206e99c888204bfd89525129056573b9575576e54cc697ab7b961ea40231466`](tasks.md#implementation-task-5206e99c888204bfd89525129056573b9575576e54cc697ab7b961ea40231466)
- **关联操作** `confirmConfirmationPayment`
- **来源** `story` `order-from-quotation` `#/steps/2` · `implementation` `route.confirm.bbe6000e-09f7-5523-bd9c-5882059d572f` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/post`
- **输入责任** `payment_proof_id` · `user` · `id` · 可写 · 必填
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · 选填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f` · 来源 `service` · 详情读取 `route.read.bbe6000e-09f7-5523-bd9c-5882059d572f`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.id` · 来源 `service` · 详情读取 `route.read.bbe6000e-09f7-5523-bd9c-5882059d572f`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.confirmed_at` · 来源 `service` · 详情读取 `route.read.bbe6000e-09f7-5523-bd9c-5882059d572f`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.paid_minor` · 来源 `service` · 详情读取 `route.read.bbe6000e-09f7-5523-bd9c-5882059d572f`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.payment_proof_id` · 来源 `service` · 详情读取 `route.read.bbe6000e-09f7-5523-bd9c-5882059d572f`

<a id="cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0--interaction-288eebe09dfcbc3395940f1277e8d911ba0113b1ac1aac65b7cb6188f54483eb--c1de850864774950a5ef38c5063e3784469290a9561524adbb40b3a367809559"></a>

#### `order-from-quotation` / `order-from-quotation#pay`

- **故事步骤** `order-from-quotation` · `pay`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `confirmConfirmationPayment` · `POST /commodity-orders/{contractId}/payment/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/post`
- **入口资格** 从 `order-from-quotation#pay#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `order-from-quotation#bill` · `order-from-quotation#pay#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **用例请求值** `payment_proof_id` = `"order-from-quotation-payment-trace"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-delivery` · `ev:request-invoice`
- **详情读取** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-02T14:00:00Z"` · `service-time` · `$["id"]` = `"order-from-quotation-pay"` · `service-id` · `$["paid_minor"]` = `15000` · `derived` · `$["payment_proof_id"]` = `"order-from-quotation-payment-trace"` · `caller`
- **HTTP 义务** `order-from-quotation/order-from-quotation%23pay/identity` · `order-from-quotation/order-from-quotation%23pay/json-equal/%24%5B%22confirmed_at%22%5D` · `order-from-quotation/order-from-quotation%23pay/json-equal/%24%5B%22id%22%5D` · `order-from-quotation/order-from-quotation%23pay/json-equal/%24%5B%22paid_minor%22%5D` · `order-from-quotation/order-from-quotation%23pay/json-equal/%24%5B%22payment_proof_id%22%5D` · `order-from-quotation/order-from-quotation%23pay/link/curies` · `order-from-quotation/order-from-quotation%23pay/link/ev%3Acontract` · `order-from-quotation/order-from-quotation%23pay/link/ev%3Arequest` · `order-from-quotation/order-from-quotation%23pay/link/ev%3Arequest-delivery` · `order-from-quotation/order-from-quotation%23pay/link/ev%3Arequest-invoice` · `order-from-quotation/order-from-quotation%23pay/link/self` · `order-from-quotation/order-from-quotation%23pay/location` · `order-from-quotation/order-from-quotation%23pay/schema` · `order-from-quotation/order-from-quotation%23pay/status`
- **客户端验收场景** `["interaction-288eebe09dfcbc3395940f1277e8d911ba0113b1ac1aac65b7cb6188f54483eb","order-from-quotation","order-from-quotation#pay"]` · `story` `order-from-quotation` `#/steps/2` · `implementation` `route.confirm.bbe6000e-09f7-5523-bd9c-5882059d572f` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/post` · `acceptance` `["order-from-quotation","order-from-quotation#pay"]`
- **验收步骤** 提供 `payment_proof_id` → 执行 `confirmConfirmationPayment` → 观察 `client-obligation-eeb603b3a613a73b997ef1e6c3f7e7e05480b9bbd320d4ddd6a01f41e5a81ec5`
- **停止条件** `bbe6000e-09f7-5523-bd9c-5882059d572f`
- **客户端义务** `client-obligation-eeb603b3a613a73b997ef1e6c3f7e7e05480b9bbd320d4ddd6a01f41e5a81ec5` · `7e478f09-9208-5ddf-92c7-d48551a25827` · `after-action` · `request` · `confirmConfirmationPayment` · `real-client` · 预期 `{"fields":{"payment_proof_id":"order-from-quotation-payment-trace"},"forbidden":["confirmed_at","id","paid_minor"]}` · 来源 HTTP 义务 `order-from-quotation/order-from-quotation%23pay/status`
- **待确认** `confirmed_at`、`id`、`paid_minor`、`payment_proof_id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0--interaction-288eebe09dfcbc3395940f1277e8d911ba0113b1ac1aac65b7cb6188f54483eb--a7001b5afe5965fe6b9d5b8e8638f5f4bf24919d3284542a6427b87a5b242b49"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation#pay`

- **故事步骤** `order-from-quotation` · `pay`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `confirmConfirmationPayment` · `POST /commodity-orders/{contractId}/payment/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/post`
- **入口资格** 从 `order-from-quotation#pay#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `order-from-quotation#bill` · `order-from-quotation#pay#discover`
- **资源绑定** `contractId` 来自 `order-from-quotation_capture_5_0`
- **用例请求值** `payment_proof_id` = `"order-from-quotation-payment-trace"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-delivery` · `ev:request-invoice`
- **详情读取** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-02T14:00:00Z"` · `service-time` · `$["id"]` = `"order-from-quotation-pay"` · `service-id` · `$["paid_minor"]` = `15000` · `derived` · `$["payment_proof_id"]` = `"order-from-quotation-payment-trace"` · `caller`
- **HTTP 义务** `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/identity` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/json-equal/%24%5B%22id%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/json-equal/%24%5B%22paid_minor%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/json-equal/%24%5B%22payment_proof_id%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/link/curies` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/link/ev%3Acontract` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/link/ev%3Arequest` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/link/ev%3Arequest-delivery` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/link/ev%3Arequest-invoice` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/link/self` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/location` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/schema` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/status`
- **客户端验收场景** `["interaction-288eebe09dfcbc3395940f1277e8d911ba0113b1ac1aac65b7cb6188f54483eb","read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation#pay"]` · `story` `order-from-quotation` `#/steps/2` · `implementation` `route.confirm.bbe6000e-09f7-5523-bd9c-5882059d572f` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/post` · `acceptance` `["read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation#pay"]`
- **验收步骤** 提供 `payment_proof_id` → 执行 `confirmConfirmationPayment` → 观察 `client-obligation-412827714d9464e42eda7da4b69cb749e31007260f08433248f3d1e6f36c295e`
- **停止条件** `bbe6000e-09f7-5523-bd9c-5882059d572f`
- **客户端义务** `client-obligation-412827714d9464e42eda7da4b69cb749e31007260f08433248f3d1e6f36c295e` · `7e478f09-9208-5ddf-92c7-d48551a25827` · `after-action` · `request` · `confirmConfirmationPayment` · `real-client` · 预期 `{"fields":{"payment_proof_id":"order-from-quotation-payment-trace"},"forbidden":["confirmed_at","id","paid_minor"]}` · 来源 HTTP 义务 `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23pay/status`
- **待确认** `confirmed_at`、`id`、`paid_minor`、`payment_proof_id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0--interaction-59f155e091f6740bf590d751ef4395d1238a6aa2a3124b36c8eed417571d3c28"></a>

### confirmConfirmationPayment

采购方按《货款支付申请》通过快捷支付渠道付款，取得《支付凭证》后向供货方出具《货款支付回执》。回执记载实付45元及对应的支付流水。

- **交互** `interaction-59f155e091f6740bf590d751ef4395d1238a6aa2a3124b36c8eed417571d3c28`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#bill` · `direct-order#pay#discover`
- **关联任务** [`implementation-task-762ea4ca5027aa39eb0356a77293f575580902963bcec33c939069da5aaa509b`](tasks.md#implementation-task-762ea4ca5027aa39eb0356a77293f575580902963bcec33c939069da5aaa509b) · [`implementation-task-d04df64a0d41a8ea54bfcc09002aa1dc955fdec871b547563cb76c39beb283e2`](tasks.md#implementation-task-d04df64a0d41a8ea54bfcc09002aa1dc955fdec871b547563cb76c39beb283e2) · [`implementation-task-5206e99c888204bfd89525129056573b9575576e54cc697ab7b961ea40231466`](tasks.md#implementation-task-5206e99c888204bfd89525129056573b9575576e54cc697ab7b961ea40231466)
- **关联操作** `confirmConfirmationPayment`
- **来源** `story` `direct-order` `#/steps/2` · `implementation` `route.confirm.bbe6000e-09f7-5523-bd9c-5882059d572f` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/post` · `acceptance` `["direct-order__http__pay__route.confirm.bbe6000e-09f7-5523-bd9c-5882059d572f__auth-unauthenticated","direct-order__http__pay__route.confirm.bbe6000e-09f7-5523-bd9c-5882059d572f__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__pay__input-missing-required-payment_proof_id","direct-order__neg__pay__input-missing-required-payment_proof_id#reject"]` · `acceptance` `["direct-order__neg__pay__state-duplicate-singleton","direct-order__neg__pay__state-duplicate-singleton#reject"]`
- **输入责任** `payment_proof_id` · `user` · `id` · 可写 · 必填
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · 选填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f` · 来源 `service` · 详情读取 `route.read.bbe6000e-09f7-5523-bd9c-5882059d572f`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.id` · 来源 `service` · 详情读取 `route.read.bbe6000e-09f7-5523-bd9c-5882059d572f`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.confirmed_at` · 来源 `service` · 详情读取 `route.read.bbe6000e-09f7-5523-bd9c-5882059d572f`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.paid_minor` · 来源 `service` · 详情读取 `route.read.bbe6000e-09f7-5523-bd9c-5882059d572f`
- **结果** `accepted` · `bbe6000e-09f7-5523-bd9c-5882059d572f.payment_proof_id` · 来源 `service` · 详情读取 `route.read.bbe6000e-09f7-5523-bd9c-5882059d572f`
- **失败与恢复** `authorization` · `["direct-order__http__pay__route.confirm.bbe6000e-09f7-5523-bd9c-5882059d572f__auth-unauthenticated","direct-order__http__pay__route.confirm.bbe6000e-09f7-5523-bd9c-5882059d572f__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `field` · `["direct-order__neg__pay__input-missing-required-payment_proof_id","direct-order__neg__pay__input-missing-required-payment_proof_id#reject"]` · input.missing\_required · 字段 `/payment_proof_id` · 停止当前操作
- **失败与恢复** `conflict` · `["direct-order__neg__pay__state-duplicate-singleton","direct-order__neg__pay__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0--interaction-59f155e091f6740bf590d751ef4395d1238a6aa2a3124b36c8eed417571d3c28--2b02ab66c60c69491f4a75f356365d3c87f3e37e892397e96bf0f668fc732d6e"></a>

#### `direct-order` / `direct-order#pay`

- **故事步骤** `direct-order` · `pay`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `confirmConfirmationPayment` · `POST /commodity-orders/{contractId}/payment/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/post`
- **入口资格** 从 `direct-order#pay#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `direct-order#bill` · `direct-order#pay#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **用例请求值** `payment_proof_id` = `"direct-order-payment-trace"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-delivery` · `ev:request-invoice`
- **详情读取** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-05T14:00:00Z"` · `service-time` · `$["id"]` = `"direct-order-pay"` · `service-id` · `$["paid_minor"]` = `4500` · `derived` · `$["payment_proof_id"]` = `"direct-order-payment-trace"` · `caller`
- **HTTP 义务** `direct-order/direct-order%23pay/identity` · `direct-order/direct-order%23pay/json-equal/%24%5B%22confirmed_at%22%5D` · `direct-order/direct-order%23pay/json-equal/%24%5B%22id%22%5D` · `direct-order/direct-order%23pay/json-equal/%24%5B%22paid_minor%22%5D` · `direct-order/direct-order%23pay/json-equal/%24%5B%22payment_proof_id%22%5D` · `direct-order/direct-order%23pay/link/curies` · `direct-order/direct-order%23pay/link/ev%3Acontract` · `direct-order/direct-order%23pay/link/ev%3Arequest` · `direct-order/direct-order%23pay/link/ev%3Arequest-delivery` · `direct-order/direct-order%23pay/link/ev%3Arequest-invoice` · `direct-order/direct-order%23pay/link/self` · `direct-order/direct-order%23pay/location` · `direct-order/direct-order%23pay/schema` · `direct-order/direct-order%23pay/status`
- **客户端验收场景** `["interaction-59f155e091f6740bf590d751ef4395d1238a6aa2a3124b36c8eed417571d3c28","direct-order","direct-order#pay"]` · `story` `direct-order` `#/steps/2` · `implementation` `route.confirm.bbe6000e-09f7-5523-bd9c-5882059d572f` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/post` · `acceptance` `["direct-order__http__pay__route.confirm.bbe6000e-09f7-5523-bd9c-5882059d572f__auth-unauthenticated","direct-order__http__pay__route.confirm.bbe6000e-09f7-5523-bd9c-5882059d572f__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__pay__input-missing-required-payment_proof_id","direct-order__neg__pay__input-missing-required-payment_proof_id#reject"]` · `acceptance` `["direct-order__neg__pay__state-duplicate-singleton","direct-order__neg__pay__state-duplicate-singleton#reject"]` · `acceptance` `["direct-order","direct-order#pay"]`
- **验收步骤** 提供 `payment_proof_id` → 执行 `confirmConfirmationPayment` → 观察 `client-obligation-bb54bfc72301eb41b027ab9481a798484ccd3d1448fc8a239df67744b4539189`
- **停止条件** `bbe6000e-09f7-5523-bd9c-5882059d572f`
- **客户端义务** `client-obligation-bb54bfc72301eb41b027ab9481a798484ccd3d1448fc8a239df67744b4539189` · `7e478f09-9208-5ddf-92c7-d48551a25827` · `after-action` · `request` · `confirmConfirmationPayment` · `real-client` · 预期 `{"fields":{"payment_proof_id":"direct-order-payment-trace"},"forbidden":["confirmed_at","id","paid_minor"]}` · 来源 HTTP 义务 `direct-order/direct-order%23pay/status`
- **待确认** `confirmed_at`、`id`、`paid_minor`、`payment_proof_id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0--interaction-59f155e091f6740bf590d751ef4395d1238a6aa2a3124b36c8eed417571d3c28--f717c0a9239c216707c2a10a2c622d998ff1d125cdbed0cbf4837aff1d95e4a5"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `direct-order#pay`

- **故事步骤** `direct-order` · `pay`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `confirmConfirmationPayment` · `POST /commodity-orders/{contractId}/payment/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/post`
- **入口资格** 从 `direct-order#pay#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `direct-order#bill` · `direct-order#pay#discover`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **用例请求值** `payment_proof_id` = `"direct-order-payment-trace"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-delivery` · `ev:request-invoice`
- **详情读取** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-05T14:00:00Z"` · `service-time` · `$["id"]` = `"direct-order-pay"` · `service-id` · `$["paid_minor"]` = `4500` · `derived` · `$["payment_proof_id"]` = `"direct-order-payment-trace"` · `caller`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/identity` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/json-equal/%24%5B%22id%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/json-equal/%24%5B%22paid_minor%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/json-equal/%24%5B%22payment_proof_id%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/link/curies` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/link/ev%3Acontract` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/link/ev%3Arequest` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/link/ev%3Arequest-delivery` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/link/ev%3Arequest-invoice` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/link/self` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/location` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/schema` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/status`
- **客户端验收场景** `["interaction-59f155e091f6740bf590d751ef4395d1238a6aa2a3124b36c8eed417571d3c28","read.context-commodity-order-6c9ecf5e9388","direct-order#pay"]` · `story` `direct-order` `#/steps/2` · `implementation` `route.confirm.bbe6000e-09f7-5523-bd9c-5882059d572f` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment~1confirmation/post` · `acceptance` `["direct-order__http__pay__route.confirm.bbe6000e-09f7-5523-bd9c-5882059d572f__auth-unauthenticated","direct-order__http__pay__route.confirm.bbe6000e-09f7-5523-bd9c-5882059d572f__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__pay__input-missing-required-payment_proof_id","direct-order__neg__pay__input-missing-required-payment_proof_id#reject"]` · `acceptance` `["direct-order__neg__pay__state-duplicate-singleton","direct-order__neg__pay__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-commodity-order-6c9ecf5e9388","direct-order#pay"]`
- **验收步骤** 提供 `payment_proof_id` → 执行 `confirmConfirmationPayment` → 观察 `client-obligation-cd6e6270cb4cef33c9866a400bcde09d4e19400a4cb51542aa8675c8339569ba`
- **停止条件** `bbe6000e-09f7-5523-bd9c-5882059d572f`
- **客户端义务** `client-obligation-cd6e6270cb4cef33c9866a400bcde09d4e19400a4cb51542aa8675c8339569ba` · `7e478f09-9208-5ddf-92c7-d48551a25827` · `after-action` · `request` · `confirmConfirmationPayment` · `real-client` · 预期 `{"fields":{"payment_proof_id":"direct-order-payment-trace"},"forbidden":["confirmed_at","id","paid_minor"]}` · 来源 HTTP 义务 `read.context-commodity-order-6c9ecf5e9388/direct-order%23pay/status`
- **待确认** `confirmed_at`、`id`、`paid_minor`、`payment_proof_id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3"></a>

## 登记商品交付回执

能力卡 [`cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3`](slices/cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3.json)

<a id="cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3--interaction-3dcce93253762b6852e1461e1f23ce3916e64a75d6ed8def45613c8f2a4a17e6"></a>

### confirmConfirmationDelivery

供货方根据《商品交付申请》，凭仓储履约服务出具的《发货单》完成12件商品交付，并向采购方出具《商品交付回执》。回执记载实际交付件数和发货单号。

- **交互** `interaction-3dcce93253762b6852e1461e1f23ce3916e64a75d6ed8def45613c8f2a4a17e6`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `order-from-quotation#ship` · `order-from-quotation#deliver#discover`
- **关联任务** [`implementation-task-e42d57e4307e400ce0ff835a890587c7d3dc600177751d2a4ac67be486137ea7`](tasks.md#implementation-task-e42d57e4307e400ce0ff835a890587c7d3dc600177751d2a4ac67be486137ea7) · [`implementation-task-3f5b109c199966976e80cd87c61ee83ee55fa8bc0217ea18a7d167ec6e73f6ed`](tasks.md#implementation-task-3f5b109c199966976e80cd87c61ee83ee55fa8bc0217ea18a7d167ec6e73f6ed) · [`implementation-task-b2363802b665c64d4bace8f0ece61e1a123cc6087173d73366708329433b9962`](tasks.md#implementation-task-b2363802b665c64d4bace8f0ece61e1a123cc6087173d73366708329433b9962)
- **关联操作** `confirmConfirmationDelivery`
- **来源** `story` `order-from-quotation` `#/steps/4` · `implementation` `route.confirm.f99ee3f1-ece4-559c-b8f9-a484898c705e` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/post`
- **输入责任** `delivered_quantity` · `user` · `int` · 可写 · 必填
- **输入责任** `dispatch_note_id` · `user` · `id` · 可写 · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e` · 来源 `service` · 详情读取 `route.read.f99ee3f1-ece4-559c-b8f9-a484898c705e`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.id` · 来源 `service` · 详情读取 `route.read.f99ee3f1-ece4-559c-b8f9-a484898c705e`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.confirmed_at` · 来源 `service` · 详情读取 `route.read.f99ee3f1-ece4-559c-b8f9-a484898c705e`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.delivered_quantity` · 来源 `service` · 详情读取 `route.read.f99ee3f1-ece4-559c-b8f9-a484898c705e`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.dispatch_note_id` · 来源 `service` · 详情读取 `route.read.f99ee3f1-ece4-559c-b8f9-a484898c705e`

<a id="cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3--interaction-3dcce93253762b6852e1461e1f23ce3916e64a75d6ed8def45613c8f2a4a17e6--8de2254209125484504ee5d008d757ecb68b82dfc9e0208b7b135a8f571e3a19"></a>

#### `order-from-quotation` / `order-from-quotation#deliver`

- **故事步骤** `order-from-quotation` · `deliver`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `confirmConfirmationDelivery` · `POST /commodity-orders/{contractId}/delivery/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/post`
- **入口资格** 从 `order-from-quotation#deliver#discover` 提供的当前关系 `ev:confirm-delivery` 进入
- **场景前置** `order-from-quotation#ship` · `order-from-quotation#deliver#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **用例请求值** `delivered_quantity` = `12` · `dispatch_note_id` = `"order-from-quotation-dispatch-note"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationDelivery` · `GET /delivery-confirmations/{deliveryConfirmationId}` · `#/paths/~1delivery-confirmations~1%7BdeliveryConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-03T09:00:00Z"` · `service-time` · `$["delivered_quantity"]` = `12` · `caller` · `$["dispatch_note_id"]` = `"order-from-quotation-dispatch-note"` · `caller` · `$["id"]` = `"order-from-quotation-deliver"` · `service-id`
- **HTTP 义务** `order-from-quotation/order-from-quotation%23deliver/identity` · `order-from-quotation/order-from-quotation%23deliver/json-equal/%24%5B%22confirmed_at%22%5D` · `order-from-quotation/order-from-quotation%23deliver/json-equal/%24%5B%22delivered_quantity%22%5D` · `order-from-quotation/order-from-quotation%23deliver/json-equal/%24%5B%22dispatch_note_id%22%5D` · `order-from-quotation/order-from-quotation%23deliver/json-equal/%24%5B%22id%22%5D` · `order-from-quotation/order-from-quotation%23deliver/link/curies` · `order-from-quotation/order-from-quotation%23deliver/link/ev%3Acontract` · `order-from-quotation/order-from-quotation%23deliver/link/ev%3Arequest` · `order-from-quotation/order-from-quotation%23deliver/link/self` · `order-from-quotation/order-from-quotation%23deliver/location` · `order-from-quotation/order-from-quotation%23deliver/schema` · `order-from-quotation/order-from-quotation%23deliver/status`
- **客户端验收场景** `["interaction-3dcce93253762b6852e1461e1f23ce3916e64a75d6ed8def45613c8f2a4a17e6","order-from-quotation","order-from-quotation#deliver"]` · `story` `order-from-quotation` `#/steps/4` · `implementation` `route.confirm.f99ee3f1-ece4-559c-b8f9-a484898c705e` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/post` · `acceptance` `["order-from-quotation","order-from-quotation#deliver"]`
- **验收步骤** 提供 `delivered_quantity` → 提供 `dispatch_note_id` → 执行 `confirmConfirmationDelivery` → 观察 `client-obligation-77243410b2218f698bd10ed0108d65fdc502607a82f5b2f35cfcde8657e1303f`
- **停止条件** `f99ee3f1-ece4-559c-b8f9-a484898c705e`
- **客户端义务** `client-obligation-77243410b2218f698bd10ed0108d65fdc502607a82f5b2f35cfcde8657e1303f` · `156330a3-78e1-56eb-a7d0-f5a95e2247e2` · `after-action` · `request` · `confirmConfirmationDelivery` · `real-client` · 预期 `{"fields":{"delivered_quantity":12,"dispatch_note_id":"order-from-quotation-dispatch-note"},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `order-from-quotation/order-from-quotation%23deliver/status`
- **待确认** `confirmed_at`、`delivered_quantity`、`dispatch_note_id`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3--interaction-3dcce93253762b6852e1461e1f23ce3916e64a75d6ed8def45613c8f2a4a17e6--ff434a40d95b9c604aa862d37526038aae82ac3fa206a5a8d6c423ad4b1acee9"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation#deliver`

- **故事步骤** `order-from-quotation` · `deliver`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `confirmConfirmationDelivery` · `POST /commodity-orders/{contractId}/delivery/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/post`
- **入口资格** 从 `order-from-quotation#deliver#discover` 提供的当前关系 `ev:confirm-delivery` 进入
- **场景前置** `order-from-quotation#ship` · `order-from-quotation#deliver#discover`
- **资源绑定** `contractId` 来自 `order-from-quotation_capture_5_0`
- **用例请求值** `delivered_quantity` = `12` · `dispatch_note_id` = `"order-from-quotation-dispatch-note"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationDelivery` · `GET /delivery-confirmations/{deliveryConfirmationId}` · `#/paths/~1delivery-confirmations~1%7BdeliveryConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-03T09:00:00Z"` · `service-time` · `$["delivered_quantity"]` = `12` · `caller` · `$["dispatch_note_id"]` = `"order-from-quotation-dispatch-note"` · `caller` · `$["id"]` = `"order-from-quotation-deliver"` · `service-id`
- **HTTP 义务** `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23deliver/identity` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23deliver/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23deliver/json-equal/%24%5B%22delivered_quantity%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23deliver/json-equal/%24%5B%22dispatch_note_id%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23deliver/json-equal/%24%5B%22id%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23deliver/link/curies` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23deliver/link/ev%3Acontract` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23deliver/link/ev%3Arequest` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23deliver/link/self` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23deliver/location` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23deliver/schema` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23deliver/status`
- **客户端验收场景** `["interaction-3dcce93253762b6852e1461e1f23ce3916e64a75d6ed8def45613c8f2a4a17e6","read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation#deliver"]` · `story` `order-from-quotation` `#/steps/4` · `implementation` `route.confirm.f99ee3f1-ece4-559c-b8f9-a484898c705e` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/post` · `acceptance` `["read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation#deliver"]`
- **验收步骤** 提供 `delivered_quantity` → 提供 `dispatch_note_id` → 执行 `confirmConfirmationDelivery` → 观察 `client-obligation-95ddefd201110f489a4dc77bbd7decf20c20e08889fd849522581ea71660803e`
- **停止条件** `f99ee3f1-ece4-559c-b8f9-a484898c705e`
- **客户端义务** `client-obligation-95ddefd201110f489a4dc77bbd7decf20c20e08889fd849522581ea71660803e` · `156330a3-78e1-56eb-a7d0-f5a95e2247e2` · `after-action` · `request` · `confirmConfirmationDelivery` · `real-client` · 预期 `{"fields":{"delivered_quantity":12,"dispatch_note_id":"order-from-quotation-dispatch-note"},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23deliver/status`
- **待确认** `confirmed_at`、`delivered_quantity`、`dispatch_note_id`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3--interaction-8a91b03f9f180e7aff2feec18d05e3abedac4b5e8873526688861aa5d0287aca"></a>

### confirmConfirmationDelivery

供货方根据《商品交付申请》，凭仓储履约服务出具的《发货单》完成3件商品交付，并向采购方出具《商品交付回执》。回执记载实际交付件数和发货单号。

- **交互** `interaction-8a91b03f9f180e7aff2feec18d05e3abedac4b5e8873526688861aa5d0287aca`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#ship` · `direct-order#deliver#discover`
- **关联任务** [`implementation-task-e42d57e4307e400ce0ff835a890587c7d3dc600177751d2a4ac67be486137ea7`](tasks.md#implementation-task-e42d57e4307e400ce0ff835a890587c7d3dc600177751d2a4ac67be486137ea7) · [`implementation-task-3f5b109c199966976e80cd87c61ee83ee55fa8bc0217ea18a7d167ec6e73f6ed`](tasks.md#implementation-task-3f5b109c199966976e80cd87c61ee83ee55fa8bc0217ea18a7d167ec6e73f6ed) · [`implementation-task-b2363802b665c64d4bace8f0ece61e1a123cc6087173d73366708329433b9962`](tasks.md#implementation-task-b2363802b665c64d4bace8f0ece61e1a123cc6087173d73366708329433b9962)
- **关联操作** `confirmConfirmationDelivery`
- **来源** `story` `direct-order` `#/steps/4` · `implementation` `route.confirm.f99ee3f1-ece4-559c-b8f9-a484898c705e` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/post` · `acceptance` `["direct-order__http__deliver__route.confirm.f99ee3f1-ece4-559c-b8f9-a484898c705e__auth-unauthenticated","direct-order__http__deliver__route.confirm.f99ee3f1-ece4-559c-b8f9-a484898c705e__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__deliver__input-missing-required-delivered_quantity","direct-order__neg__deliver__input-missing-required-delivered_quantity#reject"]` · `acceptance` `["direct-order__neg__deliver__state-duplicate-singleton","direct-order__neg__deliver__state-duplicate-singleton#reject"]`
- **输入责任** `delivered_quantity` · `user` · `int` · 可写 · 必填
- **输入责任** `dispatch_note_id` · `user` · `id` · 可写 · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e` · 来源 `service` · 详情读取 `route.read.f99ee3f1-ece4-559c-b8f9-a484898c705e`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.id` · 来源 `service` · 详情读取 `route.read.f99ee3f1-ece4-559c-b8f9-a484898c705e`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.confirmed_at` · 来源 `service` · 详情读取 `route.read.f99ee3f1-ece4-559c-b8f9-a484898c705e`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.delivered_quantity` · 来源 `service` · 详情读取 `route.read.f99ee3f1-ece4-559c-b8f9-a484898c705e`
- **结果** `accepted` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.dispatch_note_id` · 来源 `service` · 详情读取 `route.read.f99ee3f1-ece4-559c-b8f9-a484898c705e`
- **失败与恢复** `authorization` · `["direct-order__http__deliver__route.confirm.f99ee3f1-ece4-559c-b8f9-a484898c705e__auth-unauthenticated","direct-order__http__deliver__route.confirm.f99ee3f1-ece4-559c-b8f9-a484898c705e__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `field` · `["direct-order__neg__deliver__input-missing-required-delivered_quantity","direct-order__neg__deliver__input-missing-required-delivered_quantity#reject"]` · input.missing\_required · 字段 `/delivered_quantity` · 停止当前操作
- **失败与恢复** `conflict` · `["direct-order__neg__deliver__state-duplicate-singleton","direct-order__neg__deliver__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3--interaction-8a91b03f9f180e7aff2feec18d05e3abedac4b5e8873526688861aa5d0287aca--111df4b4214aeefc6d4cdcdc8acdac1009caef93487f299b75264ab79ff5e6fe"></a>

#### `direct-order` / `direct-order#deliver`

- **故事步骤** `direct-order` · `deliver`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `confirmConfirmationDelivery` · `POST /commodity-orders/{contractId}/delivery/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/post`
- **入口资格** 从 `direct-order#deliver#discover` 提供的当前关系 `ev:confirm-delivery` 进入
- **场景前置** `direct-order#ship` · `direct-order#deliver#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **用例请求值** `delivered_quantity` = `3` · `dispatch_note_id` = `"direct-order-dispatch-note"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationDelivery` · `GET /delivery-confirmations/{deliveryConfirmationId}` · `#/paths/~1delivery-confirmations~1%7BdeliveryConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-06T09:00:00Z"` · `service-time` · `$["delivered_quantity"]` = `3` · `caller` · `$["dispatch_note_id"]` = `"direct-order-dispatch-note"` · `caller` · `$["id"]` = `"direct-order-deliver"` · `service-id`
- **HTTP 义务** `direct-order/direct-order%23deliver/identity` · `direct-order/direct-order%23deliver/json-equal/%24%5B%22confirmed_at%22%5D` · `direct-order/direct-order%23deliver/json-equal/%24%5B%22delivered_quantity%22%5D` · `direct-order/direct-order%23deliver/json-equal/%24%5B%22dispatch_note_id%22%5D` · `direct-order/direct-order%23deliver/json-equal/%24%5B%22id%22%5D` · `direct-order/direct-order%23deliver/link/curies` · `direct-order/direct-order%23deliver/link/ev%3Acontract` · `direct-order/direct-order%23deliver/link/ev%3Arequest` · `direct-order/direct-order%23deliver/link/self` · `direct-order/direct-order%23deliver/location` · `direct-order/direct-order%23deliver/schema` · `direct-order/direct-order%23deliver/status`
- **客户端验收场景** `["interaction-8a91b03f9f180e7aff2feec18d05e3abedac4b5e8873526688861aa5d0287aca","direct-order","direct-order#deliver"]` · `story` `direct-order` `#/steps/4` · `implementation` `route.confirm.f99ee3f1-ece4-559c-b8f9-a484898c705e` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/post` · `acceptance` `["direct-order__http__deliver__route.confirm.f99ee3f1-ece4-559c-b8f9-a484898c705e__auth-unauthenticated","direct-order__http__deliver__route.confirm.f99ee3f1-ece4-559c-b8f9-a484898c705e__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__deliver__input-missing-required-delivered_quantity","direct-order__neg__deliver__input-missing-required-delivered_quantity#reject"]` · `acceptance` `["direct-order__neg__deliver__state-duplicate-singleton","direct-order__neg__deliver__state-duplicate-singleton#reject"]` · `acceptance` `["direct-order","direct-order#deliver"]`
- **验收步骤** 提供 `delivered_quantity` → 提供 `dispatch_note_id` → 执行 `confirmConfirmationDelivery` → 观察 `client-obligation-a5011722bc384a7b6b4cdbffd1856674276e133d68ca9e9cc39398088ebc56b7`
- **停止条件** `f99ee3f1-ece4-559c-b8f9-a484898c705e`
- **客户端义务** `client-obligation-a5011722bc384a7b6b4cdbffd1856674276e133d68ca9e9cc39398088ebc56b7` · `156330a3-78e1-56eb-a7d0-f5a95e2247e2` · `after-action` · `request` · `confirmConfirmationDelivery` · `real-client` · 预期 `{"fields":{"delivered_quantity":3,"dispatch_note_id":"direct-order-dispatch-note"},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `direct-order/direct-order%23deliver/status`
- **待确认** `confirmed_at`、`delivered_quantity`、`dispatch_note_id`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3--interaction-8a91b03f9f180e7aff2feec18d05e3abedac4b5e8873526688861aa5d0287aca--1ed4be47c360eb82d8412a9272ed0aa36936d1364feb2e056f8fd10de6535738"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `direct-order#deliver`

- **故事步骤** `direct-order` · `deliver`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `confirmConfirmationDelivery` · `POST /commodity-orders/{contractId}/delivery/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/post`
- **入口资格** 从 `direct-order#deliver#discover` 提供的当前关系 `ev:confirm-delivery` 进入
- **场景前置** `direct-order#ship` · `direct-order#deliver#discover`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **用例请求值** `delivered_quantity` = `3` · `dispatch_note_id` = `"direct-order-dispatch-note"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationDelivery` · `GET /delivery-confirmations/{deliveryConfirmationId}` · `#/paths/~1delivery-confirmations~1%7BdeliveryConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-06T09:00:00Z"` · `service-time` · `$["delivered_quantity"]` = `3` · `caller` · `$["dispatch_note_id"]` = `"direct-order-dispatch-note"` · `caller` · `$["id"]` = `"direct-order-deliver"` · `service-id`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/direct-order%23deliver/identity` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23deliver/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23deliver/json-equal/%24%5B%22delivered_quantity%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23deliver/json-equal/%24%5B%22dispatch_note_id%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23deliver/json-equal/%24%5B%22id%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23deliver/link/curies` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23deliver/link/ev%3Acontract` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23deliver/link/ev%3Arequest` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23deliver/link/self` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23deliver/location` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23deliver/schema` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23deliver/status`
- **客户端验收场景** `["interaction-8a91b03f9f180e7aff2feec18d05e3abedac4b5e8873526688861aa5d0287aca","read.context-commodity-order-6c9ecf5e9388","direct-order#deliver"]` · `story` `direct-order` `#/steps/4` · `implementation` `route.confirm.f99ee3f1-ece4-559c-b8f9-a484898c705e` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery~1confirmation/post` · `acceptance` `["direct-order__http__deliver__route.confirm.f99ee3f1-ece4-559c-b8f9-a484898c705e__auth-unauthenticated","direct-order__http__deliver__route.confirm.f99ee3f1-ece4-559c-b8f9-a484898c705e__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__deliver__input-missing-required-delivered_quantity","direct-order__neg__deliver__input-missing-required-delivered_quantity#reject"]` · `acceptance` `["direct-order__neg__deliver__state-duplicate-singleton","direct-order__neg__deliver__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-commodity-order-6c9ecf5e9388","direct-order#deliver"]`
- **验收步骤** 提供 `delivered_quantity` → 提供 `dispatch_note_id` → 执行 `confirmConfirmationDelivery` → 观察 `client-obligation-77d2e378057a09a8f49fc384b1e78febf1efa5fa21717a93bc6b249a15680ae9`
- **停止条件** `f99ee3f1-ece4-559c-b8f9-a484898c705e`
- **客户端义务** `client-obligation-77d2e378057a09a8f49fc384b1e78febf1efa5fa21717a93bc6b249a15680ae9` · `156330a3-78e1-56eb-a7d0-f5a95e2247e2` · `after-action` · `request` · `confirmConfirmationDelivery` · `real-client` · 预期 `{"fields":{"delivered_quantity":3,"dispatch_note_id":"direct-order-dispatch-note"},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `read.context-commodity-order-6c9ecf5e9388/direct-order%23deliver/status`
- **待确认** `confirmed_at`、`delivered_quantity`、`dispatch_note_id`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a"></a>

## 登记发票开具确认

能力卡 [`cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a`](slices/cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a.json)

<a id="cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a--interaction-3fd77e099e0a62a681dcc291f59e39e05c0574194f59a837c2d499503d2d301e"></a>

### confirmConfirmationInvoice

税务开票服务响应《发票开具申请》，开具《电子发票》，并将《发票开具确认》回传给采购方。确认单载明电子发票号码和45元票面金额。

- **交互** `interaction-3fd77e099e0a62a681dcc291f59e39e05c0574194f59a837c2d499503d2d301e`
- **角色** `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77`
- **业务前置** `direct-order#invoice`
- **关联任务** [`implementation-task-5da4aa14da9fa89bf0707b301a2265e777c8993c11f68f3137df603b2b8704cf`](tasks.md#implementation-task-5da4aa14da9fa89bf0707b301a2265e777c8993c11f68f3137df603b2b8704cf) · [`implementation-task-82b2d0096e6216e935a0968df4194fc69bdca29d0782850d565e98ed59d4fd89`](tasks.md#implementation-task-82b2d0096e6216e935a0968df4194fc69bdca29d0782850d565e98ed59d4fd89) · [`implementation-task-1e274a87568a77275663cd1bb13e1f9a44bd9cf03dca54c00bae336482b9b459`](tasks.md#implementation-task-1e274a87568a77275663cd1bb13e1f9a44bd9cf03dca54c00bae336482b9b459)
- **关联操作** `confirmConfirmationInvoice`
- **来源** `story` `direct-order` `#/steps/6` · `implementation` `route.confirm.fb73d517-5b34-57b4-8cc2-2eae06bd8d31` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/post` · `acceptance` `["direct-order__http__issued__route.confirm.fb73d517-5b34-57b4-8cc2-2eae06bd8d31__auth-unauthenticated","direct-order__http__issued__route.confirm.fb73d517-5b34-57b4-8cc2-2eae06bd8d31__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.ISSUANCE_REJECTED","direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.ISSUANCE_REJECTED#reject"]` · `acceptance` `["direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.TAX_SERVICE_UNAVAILABLE","direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.TAX_SERVICE_UNAVAILABLE#reject"]` · `acceptance` `["direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.UPSTREAM_BAD_GATEWAY","direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.UPSTREAM_BAD_GATEWAY#reject"]` · `acceptance` `["direct-order__neg__issued__state-duplicate-singleton","direct-order__neg__issued__state-duplicate-singleton#reject"]`
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **输入责任** `invoice_number` · `service` · `id` · 禁填 · 选填 · service-value
- **输入责任** `invoiced_minor` · `service` · `int` · 禁填 · 选填 · service-value
- **输入责任** `tax_minor` · `service` · `int` · 禁填 · 选填 · service-value
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31` · 来源 `service` · 详情读取 `route.read.fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.id` · 来源 `service` · 详情读取 `route.read.fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.confirmed_at` · 来源 `service` · 详情读取 `route.read.fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoice_number` · 来源 `service` · 详情读取 `route.read.fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoiced_minor` · 来源 `service` · 详情读取 `route.read.fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.tax_minor` · 来源 `service` · 详情读取 `route.read.fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **失败与恢复** `authorization` · `["direct-order__http__issued__route.confirm.fb73d517-5b34-57b4-8cc2-2eae06bd8d31__auth-unauthenticated","direct-order__http__issued__route.confirm.fb73d517-5b34-57b4-8cc2-2eae06bd8d31__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `operation` · `["direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.ISSUANCE_REJECTED","direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.ISSUANCE_REJECTED#reject"]` · capability.error · 停止当前操作
- **失败与恢复** `operation` · `["direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.TAX_SERVICE_UNAVAILABLE","direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.TAX_SERVICE_UNAVAILABLE#reject"]` · capability.error · 停止当前操作
- **失败与恢复** `operation` · `["direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.UPSTREAM_BAD_GATEWAY","direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.UPSTREAM_BAD_GATEWAY#reject"]` · capability.error · 停止当前操作
- **失败与恢复** `conflict` · `["direct-order__neg__issued__state-duplicate-singleton","direct-order__neg__issued__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a--interaction-3fd77e099e0a62a681dcc291f59e39e05c0574194f59a837c2d499503d2d301e--cb1d6d0e53bea9b78deccbeeed5e354a7b4a1f913d0e50d15deef0083d979cfb"></a>

#### `direct-order` / `direct-order#issued`

- **故事步骤** `direct-order` · `issued`
- **执行角色** `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77`
- **入口操作** `confirmConfirmationInvoice` · `POST /commodity-orders/{contractId}/invoice/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/post`
- **场景前置** `direct-order#invoice`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationInvoice` · `GET /invoice-confirmations/{invoiceConfirmationId}` · `#/paths/~1invoice-confirmations~1%7BinvoiceConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-06T11:00:00Z"` · `service-time` · `$["id"]` = `"direct-order-issued"` · `service-id` · `$["invoice_number"]` = `"direct-order-invoice"` · `service-value` · `$["invoiced_minor"]` = `4500` · `service-value`
- **HTTP 义务** `direct-order/direct-order%23issued/identity` · `direct-order/direct-order%23issued/json-equal/%24%5B%22confirmed_at%22%5D` · `direct-order/direct-order%23issued/json-equal/%24%5B%22id%22%5D` · `direct-order/direct-order%23issued/json-equal/%24%5B%22invoice_number%22%5D` · `direct-order/direct-order%23issued/json-equal/%24%5B%22invoiced_minor%22%5D` · `direct-order/direct-order%23issued/link/curies` · `direct-order/direct-order%23issued/link/ev%3Acontract` · `direct-order/direct-order%23issued/link/ev%3Arequest` · `direct-order/direct-order%23issued/link/self` · `direct-order/direct-order%23issued/location` · `direct-order/direct-order%23issued/schema` · `direct-order/direct-order%23issued/status`
- **客户端验收场景** `["interaction-3fd77e099e0a62a681dcc291f59e39e05c0574194f59a837c2d499503d2d301e","direct-order","direct-order#issued"]` · `story` `direct-order` `#/steps/6` · `implementation` `route.confirm.fb73d517-5b34-57b4-8cc2-2eae06bd8d31` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/post` · `acceptance` `["direct-order__http__issued__route.confirm.fb73d517-5b34-57b4-8cc2-2eae06bd8d31__auth-unauthenticated","direct-order__http__issued__route.confirm.fb73d517-5b34-57b4-8cc2-2eae06bd8d31__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.ISSUANCE_REJECTED","direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.ISSUANCE_REJECTED#reject"]` · `acceptance` `["direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.TAX_SERVICE_UNAVAILABLE","direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.TAX_SERVICE_UNAVAILABLE#reject"]` · `acceptance` `["direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.UPSTREAM_BAD_GATEWAY","direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.UPSTREAM_BAD_GATEWAY#reject"]` · `acceptance` `["direct-order__neg__issued__state-duplicate-singleton","direct-order__neg__issued__state-duplicate-singleton#reject"]` · `acceptance` `["direct-order","direct-order#issued"]`
- **验收步骤** 执行 `confirmConfirmationInvoice` → 观察 `client-obligation-c0f73e01e0d4bc02919956aa733ae5cf94ef43730a6c8a580d2857f36d9fa981`
- **停止条件** `fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **客户端义务** `client-obligation-c0f73e01e0d4bc02919956aa733ae5cf94ef43730a6c8a580d2857f36d9fa981` · `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77` · `after-action` · `request` · `confirmConfirmationInvoice` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id","invoice_number","invoiced_minor","tax_minor"]}` · 来源 HTTP 义务 `direct-order/direct-order%23issued/status`
- **待确认** `confirmed_at`、`id`、`invoice_number`、`invoiced_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a--interaction-3fd77e099e0a62a681dcc291f59e39e05c0574194f59a837c2d499503d2d301e--6230621797205e6c5535859f3756a64dde5652d6fcb7bd41c44bb7e672bd14c8"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `direct-order#issued`

- **故事步骤** `direct-order` · `issued`
- **执行角色** `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77`
- **入口操作** `confirmConfirmationInvoice` · `POST /commodity-orders/{contractId}/invoice/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/post`
- **场景前置** `direct-order#invoice`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationInvoice` · `GET /invoice-confirmations/{invoiceConfirmationId}` · `#/paths/~1invoice-confirmations~1%7BinvoiceConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-06T11:00:00Z"` · `service-time` · `$["id"]` = `"direct-order-issued"` · `service-id` · `$["invoice_number"]` = `"direct-order-invoice"` · `service-value` · `$["invoiced_minor"]` = `4500` · `service-value`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/direct-order%23issued/identity` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23issued/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23issued/json-equal/%24%5B%22id%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23issued/json-equal/%24%5B%22invoice_number%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23issued/json-equal/%24%5B%22invoiced_minor%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23issued/link/curies` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23issued/link/ev%3Acontract` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23issued/link/ev%3Arequest` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23issued/link/self` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23issued/location` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23issued/schema` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23issued/status`
- **客户端验收场景** `["interaction-3fd77e099e0a62a681dcc291f59e39e05c0574194f59a837c2d499503d2d301e","read.context-commodity-order-6c9ecf5e9388","direct-order#issued"]` · `story` `direct-order` `#/steps/6` · `implementation` `route.confirm.fb73d517-5b34-57b4-8cc2-2eae06bd8d31` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/post` · `acceptance` `["direct-order__http__issued__route.confirm.fb73d517-5b34-57b4-8cc2-2eae06bd8d31__auth-unauthenticated","direct-order__http__issued__route.confirm.fb73d517-5b34-57b4-8cc2-2eae06bd8d31__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.ISSUANCE_REJECTED","direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.ISSUANCE_REJECTED#reject"]` · `acceptance` `["direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.TAX_SERVICE_UNAVAILABLE","direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.TAX_SERVICE_UNAVAILABLE#reject"]` · `acceptance` `["direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.UPSTREAM_BAD_GATEWAY","direct-order__neg__issued__capability-error-role.tax-invoicing.issue_electronic_invoice.UPSTREAM_BAD_GATEWAY#reject"]` · `acceptance` `["direct-order__neg__issued__state-duplicate-singleton","direct-order__neg__issued__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-commodity-order-6c9ecf5e9388","direct-order#issued"]`
- **验收步骤** 执行 `confirmConfirmationInvoice` → 观察 `client-obligation-931f0876470fae4978d7d220dcba847be12da79f6a7ea1a23fc13a412b118107`
- **停止条件** `fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **客户端义务** `client-obligation-931f0876470fae4978d7d220dcba847be12da79f6a7ea1a23fc13a412b118107` · `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77` · `after-action` · `request` · `confirmConfirmationInvoice` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id","invoice_number","invoiced_minor","tax_minor"]}` · 来源 HTTP 义务 `read.context-commodity-order-6c9ecf5e9388/direct-order%23issued/status`
- **待确认** `confirmed_at`、`id`、`invoice_number`、`invoiced_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a--interaction-c36445f720a27208fe33f8adbd2410f7c13164aa8d7e4fbf954da1ee39fb2d90"></a>

### confirmConfirmationInvoice

税务开票服务响应《发票开具申请》，开具《电子发票》，并将《发票开具确认》回传给采购方。确认单载明电子发票号码和150元票面金额。

- **交互** `interaction-c36445f720a27208fe33f8adbd2410f7c13164aa8d7e4fbf954da1ee39fb2d90`
- **角色** `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77`
- **业务前置** `order-from-quotation#invoice`
- **关联任务** [`implementation-task-5da4aa14da9fa89bf0707b301a2265e777c8993c11f68f3137df603b2b8704cf`](tasks.md#implementation-task-5da4aa14da9fa89bf0707b301a2265e777c8993c11f68f3137df603b2b8704cf) · [`implementation-task-82b2d0096e6216e935a0968df4194fc69bdca29d0782850d565e98ed59d4fd89`](tasks.md#implementation-task-82b2d0096e6216e935a0968df4194fc69bdca29d0782850d565e98ed59d4fd89) · [`implementation-task-1e274a87568a77275663cd1bb13e1f9a44bd9cf03dca54c00bae336482b9b459`](tasks.md#implementation-task-1e274a87568a77275663cd1bb13e1f9a44bd9cf03dca54c00bae336482b9b459)
- **关联操作** `confirmConfirmationInvoice`
- **来源** `story` `order-from-quotation` `#/steps/6` · `implementation` `route.confirm.fb73d517-5b34-57b4-8cc2-2eae06bd8d31` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/post`
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **输入责任** `invoice_number` · `service` · `id` · 禁填 · 选填 · service-value
- **输入责任** `invoiced_minor` · `service` · `int` · 禁填 · 选填 · service-value
- **输入责任** `tax_minor` · `service` · `int` · 禁填 · 选填 · service-value
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31` · 来源 `service` · 详情读取 `route.read.fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.id` · 来源 `service` · 详情读取 `route.read.fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.confirmed_at` · 来源 `service` · 详情读取 `route.read.fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoice_number` · 来源 `service` · 详情读取 `route.read.fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoiced_minor` · 来源 `service` · 详情读取 `route.read.fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **结果** `accepted` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.tax_minor` · 来源 `service` · 详情读取 `route.read.fb73d517-5b34-57b4-8cc2-2eae06bd8d31`

<a id="cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a--interaction-c36445f720a27208fe33f8adbd2410f7c13164aa8d7e4fbf954da1ee39fb2d90--71d05b36de3a7a4c2545f845488e4b1de0ad96a3307bdd14a400b007ccd944ec"></a>

#### `order-from-quotation` / `order-from-quotation#issued`

- **故事步骤** `order-from-quotation` · `issued`
- **执行角色** `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77`
- **入口操作** `confirmConfirmationInvoice` · `POST /commodity-orders/{contractId}/invoice/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/post`
- **场景前置** `order-from-quotation#invoice`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationInvoice` · `GET /invoice-confirmations/{invoiceConfirmationId}` · `#/paths/~1invoice-confirmations~1%7BinvoiceConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-03T11:00:00Z"` · `service-time` · `$["id"]` = `"order-from-quotation-issued"` · `service-id` · `$["invoice_number"]` = `"order-from-quotation-invoice"` · `service-value` · `$["invoiced_minor"]` = `15000` · `service-value`
- **HTTP 义务** `order-from-quotation/order-from-quotation%23issued/identity` · `order-from-quotation/order-from-quotation%23issued/json-equal/%24%5B%22confirmed_at%22%5D` · `order-from-quotation/order-from-quotation%23issued/json-equal/%24%5B%22id%22%5D` · `order-from-quotation/order-from-quotation%23issued/json-equal/%24%5B%22invoice_number%22%5D` · `order-from-quotation/order-from-quotation%23issued/json-equal/%24%5B%22invoiced_minor%22%5D` · `order-from-quotation/order-from-quotation%23issued/link/curies` · `order-from-quotation/order-from-quotation%23issued/link/ev%3Acontract` · `order-from-quotation/order-from-quotation%23issued/link/ev%3Arequest` · `order-from-quotation/order-from-quotation%23issued/link/self` · `order-from-quotation/order-from-quotation%23issued/location` · `order-from-quotation/order-from-quotation%23issued/schema` · `order-from-quotation/order-from-quotation%23issued/status`
- **客户端验收场景** `["interaction-c36445f720a27208fe33f8adbd2410f7c13164aa8d7e4fbf954da1ee39fb2d90","order-from-quotation","order-from-quotation#issued"]` · `story` `order-from-quotation` `#/steps/6` · `implementation` `route.confirm.fb73d517-5b34-57b4-8cc2-2eae06bd8d31` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/post` · `acceptance` `["order-from-quotation","order-from-quotation#issued"]`
- **验收步骤** 执行 `confirmConfirmationInvoice` → 观察 `client-obligation-397652085e844af2c0b2b82aaaa8b087c03a428e196d9ddbf0709f510adaeb32`
- **停止条件** `fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **客户端义务** `client-obligation-397652085e844af2c0b2b82aaaa8b087c03a428e196d9ddbf0709f510adaeb32` · `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77` · `after-action` · `request` · `confirmConfirmationInvoice` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id","invoice_number","invoiced_minor","tax_minor"]}` · 来源 HTTP 义务 `order-from-quotation/order-from-quotation%23issued/status`
- **待确认** `confirmed_at`、`id`、`invoice_number`、`invoiced_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a--interaction-c36445f720a27208fe33f8adbd2410f7c13164aa8d7e4fbf954da1ee39fb2d90--0701fbeaf9043e6d58325dc8e740739307cec8dabb19219e08838fcdcc6555b7"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation#issued`

- **故事步骤** `order-from-quotation` · `issued`
- **执行角色** `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77`
- **入口操作** `confirmConfirmationInvoice` · `POST /commodity-orders/{contractId}/invoice/confirmation` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/post`
- **场景前置** `order-from-quotation#invoice`
- **资源绑定** `contractId` 来自 `order-from-quotation_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationInvoice` · `GET /invoice-confirmations/{invoiceConfirmationId}` · `#/paths/~1invoice-confirmations~1%7BinvoiceConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-03T11:00:00Z"` · `service-time` · `$["id"]` = `"order-from-quotation-issued"` · `service-id` · `$["invoice_number"]` = `"order-from-quotation-invoice"` · `service-value` · `$["invoiced_minor"]` = `15000` · `service-value`
- **HTTP 义务** `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23issued/identity` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23issued/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23issued/json-equal/%24%5B%22id%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23issued/json-equal/%24%5B%22invoice_number%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23issued/json-equal/%24%5B%22invoiced_minor%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23issued/link/curies` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23issued/link/ev%3Acontract` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23issued/link/ev%3Arequest` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23issued/link/self` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23issued/location` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23issued/schema` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23issued/status`
- **客户端验收场景** `["interaction-c36445f720a27208fe33f8adbd2410f7c13164aa8d7e4fbf954da1ee39fb2d90","read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation#issued"]` · `story` `order-from-quotation` `#/steps/6` · `implementation` `route.confirm.fb73d517-5b34-57b4-8cc2-2eae06bd8d31` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice~1confirmation/post` · `acceptance` `["read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation#issued"]`
- **验收步骤** 执行 `confirmConfirmationInvoice` → 观察 `client-obligation-2dd672564bc015a6e42e1960e5c10922f1713fcc6348b59215a10e87abc5127e`
- **停止条件** `fb73d517-5b34-57b4-8cc2-2eae06bd8d31`
- **客户端义务** `client-obligation-2dd672564bc015a6e42e1960e5c10922f1713fcc6348b59215a10e87abc5127e` · `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77` · `after-action` · `request` · `confirmConfirmationInvoice` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id","invoice_number","invoiced_minor","tax_minor"]}` · 来源 HTTP 义务 `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23issued/status`
- **待确认** `confirmed_at`、`id`、`invoice_number`、`invoiced_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2"></a>

## 发起商品询价书

能力卡 [`cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2`](slices/cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2.json)

<a id="cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2--interaction-ab9e07be22282b81a614dbbd8b97097b68a41d037e11d7b086d7b5bae8bf9ecb"></a>

### openRfpInquiry

询价方（采购企业）向报价方（供货企业）发出《商品询价书》，询问货号 cotton-01 的12件商品如何计价。询价截止时间为7月5日 09:00（UTC）。

- **交互** `interaction-ab9e07be22282b81a614dbbd8b97097b68a41d037e11d7b086d7b5bae8bf9ecb`
- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **关联任务** [`implementation-task-e812150b38459d6ec003fcf5a3fd3bc39fed6ecde3acb51defca3798c30da61c`](tasks.md#implementation-task-e812150b38459d6ec003fcf5a3fd3bc39fed6ecde3acb51defca3798c30da61c) · [`implementation-task-acd55bfebcb2bb59905341c0b9dd04eff7b8284dcd4dc4c3fb4582d0f7babce0`](tasks.md#implementation-task-acd55bfebcb2bb59905341c0b9dd04eff7b8284dcd4dc4c3fb4582d0f7babce0) · [`implementation-task-2974a1baf832a2d8a8ca3c786d8e5c335fe0451aa20381053705175fa757891f`](tasks.md#implementation-task-2974a1baf832a2d8a8ca3c786d8e5c335fe0451aa20381053705175fa757891f)
- **关联操作** `openRfpInquiry`
- **来源** `story` `order-from-quotation-procurement-negotiation` `#/steps/0` · `implementation` `route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` `#/paths/~1inquiries/post` · `acceptance` `["order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__auth-unauthenticated","order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__auth-unauthenticated#check"]` · `acceptance` `["order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__idempotency-conflict","order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__idempotency-conflict#check"]` · `acceptance` `["order-from-quotation-procurement-negotiation__neg__inquire__input-missing-required-quantity","order-from-quotation-procurement-negotiation__neg__inquire__input-missing-required-quantity#reject"]`
- **输入责任** `sku` · `user` · `id` · 可写 · 必填
- **输入责任** `quantity` · `user` · `int` · 可写 · 必填
- **输入责任** `sku_id` · `resource` · `id` · 可写 · 选填 · 候选资源 `338acb15-acfe-5034-abe7-87c3693f26fc`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` · 来源 `service` · 详情读取 `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.id` · 来源 `service` · 详情读取 `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.started_at` · 来源 `service` · 详情读取 `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.expired_at` · 来源 `service` · 详情读取 `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku` · 来源 `service` · 详情读取 `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.quantity` · 来源 `service` · 详情读取 `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku_id` · 来源 `service` · 详情读取 `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **失败与恢复** `authorization` · `["order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__auth-unauthenticated","order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `operation` · `["order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__idempotency-conflict","order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__idempotency-conflict#check"]` · idempotency.conflict · 停止当前操作
- **失败与恢复** `field` · `["order-from-quotation-procurement-negotiation__neg__inquire__input-missing-required-quantity","order-from-quotation-procurement-negotiation__neg__inquire__input-missing-required-quantity#reject"]` · input.missing\_required · 字段 `/quantity` · 停止当前操作

<a id="cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2--interaction-ab9e07be22282b81a614dbbd8b97097b68a41d037e11d7b086d7b5bae8bf9ecb--6457512cc0b60f11c09d9a4bb011f64036d98a7a944eb32d9b2800d3f52edf20"></a>

#### `order-from-quotation-procurement-negotiation` / `order-from-quotation-procurement-negotiation#inquire`

- **故事步骤** `order-from-quotation-procurement-negotiation` · `inquire`
- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `openRfpInquiry` · `POST /inquiries` · `#/paths/~1inquiries/post`
- **用例请求值** `quantity` = `12` · `sku` = `"cotton-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-quotation`
- **详情读取** `readRfpInquiry` · `GET /inquiries/{inquiryId}` · `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T09:00:00Z"` · `derived` · `$["id"]` = `"order-from-quotation-inquire"` · `service-id` · `$["quantity"]` = `12` · `caller` · `$["sku"]` = `"cotton-01"` · `caller` · `$["started_at"]` = `"2026-07-02T09:00:00Z"` · `service-time`
- **HTTP 义务** `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23inquire/identity` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22expired_at%22%5D` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22id%22%5D` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22quantity%22%5D` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22sku%22%5D` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22started_at%22%5D` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23inquire/link/collection` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23inquire/link/curies` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23inquire/link/ev%3Apropose-quotation` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23inquire/link/self` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23inquire/location` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23inquire/schema` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23inquire/status`
- **客户端验收场景** `["interaction-ab9e07be22282b81a614dbbd8b97097b68a41d037e11d7b086d7b5bae8bf9ecb","order-from-quotation-procurement-negotiation","order-from-quotation-procurement-negotiation#inquire"]` · `story` `order-from-quotation-procurement-negotiation` `#/steps/0` · `implementation` `route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` `#/paths/~1inquiries/post` · `acceptance` `["order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__auth-unauthenticated","order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__auth-unauthenticated#check"]` · `acceptance` `["order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__idempotency-conflict","order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__idempotency-conflict#check"]` · `acceptance` `["order-from-quotation-procurement-negotiation__neg__inquire__input-missing-required-quantity","order-from-quotation-procurement-negotiation__neg__inquire__input-missing-required-quantity#reject"]` · `acceptance` `["order-from-quotation-procurement-negotiation","order-from-quotation-procurement-negotiation#inquire"]`
- **验收步骤** 提供 `quantity` → 提供 `sku` → 执行 `openRfpInquiry` → 观察 `client-obligation-0cc70b8d5259739e88a52d7bc0f4a20f2755ecbee30c1f0cf1ed2a332194ddbc`
- **停止条件** `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **客户端义务** `client-obligation-0cc70b8d5259739e88a52d7bc0f4a20f2755ecbee30c1f0cf1ed2a332194ddbc` · `afcb98fa-15d1-5ab4-9b33-78b41085755d` · `after-action` · `request` · `openRfpInquiry` · `real-client` · 预期 `{"fields":{"quantity":12,"sku":"cotton-01"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23inquire/status`
- **待确认** `expired_at`、`id`、`quantity`、`sku`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2--interaction-ab9e07be22282b81a614dbbd8b97097b68a41d037e11d7b086d7b5bae8bf9ecb--cb3d2362345fec7aa50caa056d3e564708730c1c2da475d86d74c7ddf599542f"></a>

#### `read.context-procurement-negotiation-6d284460912e` / `order-from-quotation-procurement-negotiation#inquire`

- **故事步骤** `order-from-quotation-procurement-negotiation` · `inquire`
- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `openRfpInquiry` · `POST /inquiries` · `#/paths/~1inquiries/post`
- **用例请求值** `quantity` = `12` · `sku` = `"cotton-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-quotation`
- **详情读取** `readRfpInquiry` · `GET /inquiries/{inquiryId}` · `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T09:00:00Z"` · `derived` · `$["id"]` = `"order-from-quotation-inquire"` · `service-id` · `$["quantity"]` = `12` · `caller` · `$["sku"]` = `"cotton-01"` · `caller` · `$["started_at"]` = `"2026-07-02T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23inquire/identity` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22expired_at%22%5D` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22id%22%5D` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22quantity%22%5D` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22sku%22%5D` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22started_at%22%5D` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23inquire/link/collection` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23inquire/link/curies` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23inquire/link/ev%3Apropose-quotation` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23inquire/link/self` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23inquire/location` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23inquire/schema` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23inquire/status`
- **客户端验收场景** `["interaction-ab9e07be22282b81a614dbbd8b97097b68a41d037e11d7b086d7b5bae8bf9ecb","read.context-procurement-negotiation-6d284460912e","order-from-quotation-procurement-negotiation#inquire"]` · `story` `order-from-quotation-procurement-negotiation` `#/steps/0` · `implementation` `route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` `#/paths/~1inquiries/post` · `acceptance` `["order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__auth-unauthenticated","order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__auth-unauthenticated#check"]` · `acceptance` `["order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__idempotency-conflict","order-from-quotation-procurement-negotiation__http__inquire__route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46__idempotency-conflict#check"]` · `acceptance` `["order-from-quotation-procurement-negotiation__neg__inquire__input-missing-required-quantity","order-from-quotation-procurement-negotiation__neg__inquire__input-missing-required-quantity#reject"]` · `acceptance` `["read.context-procurement-negotiation-6d284460912e","order-from-quotation-procurement-negotiation#inquire"]`
- **验收步骤** 提供 `quantity` → 提供 `sku` → 执行 `openRfpInquiry` → 观察 `client-obligation-1f18913561cf7c6c52d2d97de469e385ad8a268e37ffc5e38cc8c9c92aed6dd3`
- **停止条件** `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **客户端义务** `client-obligation-1f18913561cf7c6c52d2d97de469e385ad8a268e37ffc5e38cc8c9c92aed6dd3` · `afcb98fa-15d1-5ab4-9b33-78b41085755d` · `after-action` · `request` · `openRfpInquiry` · `real-client` · 预期 `{"fields":{"quantity":12,"sku":"cotton-01"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23inquire/status`
- **待确认** `expired_at`、`id`、`quantity`、`sku`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2--interaction-cc506e985eb507b023718f93b97690f9576df80fdc8f7f19ac72267bd5103780"></a>

### openRfpInquiry

询价方（采购企业）向报价方（供货企业）发出《商品询价书》，询问货号 cotton-01 的12件商品如何计价。询价截止时间为7月5日 09:00（UTC）。

- **交互** `interaction-cc506e985eb507b023718f93b97690f9576df80fdc8f7f19ac72267bd5103780`
- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **关联任务** [`implementation-task-e812150b38459d6ec003fcf5a3fd3bc39fed6ecde3acb51defca3798c30da61c`](tasks.md#implementation-task-e812150b38459d6ec003fcf5a3fd3bc39fed6ecde3acb51defca3798c30da61c) · [`implementation-task-acd55bfebcb2bb59905341c0b9dd04eff7b8284dcd4dc4c3fb4582d0f7babce0`](tasks.md#implementation-task-acd55bfebcb2bb59905341c0b9dd04eff7b8284dcd4dc4c3fb4582d0f7babce0) · [`implementation-task-2974a1baf832a2d8a8ca3c786d8e5c335fe0451aa20381053705175fa757891f`](tasks.md#implementation-task-2974a1baf832a2d8a8ca3c786d8e5c335fe0451aa20381053705175fa757891f)
- **关联操作** `openRfpInquiry`
- **来源** `story` `order-from-quotation-procurement-negotiation` `#/steps/0` · `implementation` `route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` `#/paths/~1inquiries/post`
- **输入责任** `sku` · `user` · `id` · 可写 · 必填
- **输入责任** `quantity` · `user` · `int` · 可写 · 必填
- **输入责任** `sku_id` · `resource` · `id` · 可写 · 选填 · 候选资源 `338acb15-acfe-5034-abe7-87c3693f26fc`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` · 来源 `service` · 详情读取 `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.id` · 来源 `service` · 详情读取 `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.started_at` · 来源 `service` · 详情读取 `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.expired_at` · 来源 `service` · 详情读取 `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku` · 来源 `service` · 详情读取 `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.quantity` · 来源 `service` · 详情读取 `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **结果** `accepted` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku_id` · 来源 `service` · 详情读取 `route.read.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`

<a id="cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2--interaction-cc506e985eb507b023718f93b97690f9576df80fdc8f7f19ac72267bd5103780--aff2b643708d2dc552d1241f0a6b4ce2ba12872c96efd769b13df930e6f0bd38"></a>

#### `order-from-quotation` / `order-from-quotation-procurement-negotiation#inquire`

- **故事步骤** `order-from-quotation-procurement-negotiation` · `inquire`
- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `openRfpInquiry` · `POST /inquiries` · `#/paths/~1inquiries/post`
- **用例请求值** `quantity` = `12` · `sku` = `"cotton-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-quotation`
- **详情读取** `readRfpInquiry` · `GET /inquiries/{inquiryId}` · `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T09:00:00Z"` · `derived` · `$["id"]` = `"order-from-quotation-inquire"` · `service-id` · `$["quantity"]` = `12` · `caller` · `$["sku"]` = `"cotton-01"` · `caller` · `$["started_at"]` = `"2026-07-02T09:00:00Z"` · `service-time`
- **HTTP 义务** `order-from-quotation/order-from-quotation-procurement-negotiation%23inquire/identity` · `order-from-quotation/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22expired_at%22%5D` · `order-from-quotation/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22id%22%5D` · `order-from-quotation/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22quantity%22%5D` · `order-from-quotation/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22sku%22%5D` · `order-from-quotation/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22started_at%22%5D` · `order-from-quotation/order-from-quotation-procurement-negotiation%23inquire/link/collection` · `order-from-quotation/order-from-quotation-procurement-negotiation%23inquire/link/curies` · `order-from-quotation/order-from-quotation-procurement-negotiation%23inquire/link/ev%3Apropose-quotation` · `order-from-quotation/order-from-quotation-procurement-negotiation%23inquire/link/self` · `order-from-quotation/order-from-quotation-procurement-negotiation%23inquire/location` · `order-from-quotation/order-from-quotation-procurement-negotiation%23inquire/schema` · `order-from-quotation/order-from-quotation-procurement-negotiation%23inquire/status`
- **客户端验收场景** `["interaction-cc506e985eb507b023718f93b97690f9576df80fdc8f7f19ac72267bd5103780","order-from-quotation","order-from-quotation-procurement-negotiation#inquire"]` · `story` `order-from-quotation-procurement-negotiation` `#/steps/0` · `implementation` `route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` `#/paths/~1inquiries/post` · `acceptance` `["order-from-quotation","order-from-quotation-procurement-negotiation#inquire"]`
- **验收步骤** 提供 `quantity` → 提供 `sku` → 执行 `openRfpInquiry` → 观察 `client-obligation-fa6519c8fd15357497f7e2cb2f1932e068591472a7cee5f705bb5a53b84be85b`
- **停止条件** `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **客户端义务** `client-obligation-fa6519c8fd15357497f7e2cb2f1932e068591472a7cee5f705bb5a53b84be85b` · `afcb98fa-15d1-5ab4-9b33-78b41085755d` · `after-action` · `request` · `openRfpInquiry` · `real-client` · 预期 `{"fields":{"quantity":12,"sku":"cotton-01"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `order-from-quotation/order-from-quotation-procurement-negotiation%23inquire/status`
- **待确认** `expired_at`、`id`、`quantity`、`sku`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2--interaction-cc506e985eb507b023718f93b97690f9576df80fdc8f7f19ac72267bd5103780--b38aa96ffbee4fbbe28b74d347dde21a20f9c0951d9da179151aacca0e81a7cf"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation-procurement-negotiation#inquire`

- **故事步骤** `order-from-quotation-procurement-negotiation` · `inquire`
- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `openRfpInquiry` · `POST /inquiries` · `#/paths/~1inquiries/post`
- **用例请求值** `quantity` = `12` · `sku` = `"cotton-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-quotation`
- **详情读取** `readRfpInquiry` · `GET /inquiries/{inquiryId}` · `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T09:00:00Z"` · `derived` · `$["id"]` = `"order-from-quotation-inquire"` · `service-id` · `$["quantity"]` = `12` · `caller` · `$["sku"]` = `"cotton-01"` · `caller` · `$["started_at"]` = `"2026-07-02T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23inquire/identity` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22expired_at%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22id%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22quantity%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22sku%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23inquire/json-equal/%24%5B%22started_at%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23inquire/link/collection` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23inquire/link/curies` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23inquire/link/ev%3Apropose-quotation` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23inquire/link/self` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23inquire/location` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23inquire/schema` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23inquire/status`
- **客户端验收场景** `["interaction-cc506e985eb507b023718f93b97690f9576df80fdc8f7f19ac72267bd5103780","read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation-procurement-negotiation#inquire"]` · `story` `order-from-quotation-procurement-negotiation` `#/steps/0` · `implementation` `route.open.c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` `#/paths/~1inquiries/post` · `acceptance` `["read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation-procurement-negotiation#inquire"]`
- **验收步骤** 提供 `quantity` → 提供 `sku` → 执行 `openRfpInquiry` → 观察 `client-obligation-4988bb29b9ef0945be58ad24fdda962d52e95c7bb87695aceb6e5349656833ec`
- **停止条件** `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46`
- **客户端义务** `client-obligation-4988bb29b9ef0945be58ad24fdda962d52e95c7bb87695aceb6e5349656833ec` · `afcb98fa-15d1-5ab4-9b33-78b41085755d` · `after-action` · `request` · `openRfpInquiry` · `real-client` · 预期 `{"fields":{"quantity":12,"sku":"cotton-01"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23inquire/status`
- **待确认** `expired_at`、`id`、`quantity`、`sku`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343"></a>

## 提交商品报价单，回应商品询价书

能力卡 [`cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343`](slices/cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343.json)

<a id="cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343--interaction-14f8051b471120b6af3859a37102b03d65e7165646fcdfde67d11cbedee6be74"></a>

### proposeProposalQuotation

报价方就《商品询价书》向询价方提交《商品报价单》，每件12.50元，12件共150元。报价有效至7月4日 11:00（UTC）。

- **交互** `interaction-14f8051b471120b6af3859a37102b03d65e7165646fcdfde67d11cbedee6be74`
- **角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **业务前置** `order-from-quotation-procurement-negotiation#inquire` · `order-from-quotation-procurement-negotiation#quote#discover`
- **关联任务** [`implementation-task-03a66f20fcc8bba57b449d37d8ca6fb529c6ae3a1fd43bce7b0aa8ffcf56b880`](tasks.md#implementation-task-03a66f20fcc8bba57b449d37d8ca6fb529c6ae3a1fd43bce7b0aa8ffcf56b880) · [`implementation-task-0e9164b62ef9941888cae7e048112e1d9ac7feed06872bb842321578cf7bd922`](tasks.md#implementation-task-0e9164b62ef9941888cae7e048112e1d9ac7feed06872bb842321578cf7bd922) · [`implementation-task-76cc46dc7ba8e90938f34e13b88366c7f82d9cb63280e59f190c0c11e5fc12b8`](tasks.md#implementation-task-76cc46dc7ba8e90938f34e13b88366c7f82d9cb63280e59f190c0c11e5fc12b8)
- **关联操作** `proposeProposalQuotation`
- **来源** `story` `order-from-quotation-procurement-negotiation` `#/steps/1` · `implementation` `route.propose.96dffcf3-4679-57fa-b68e-fb7b80619f3d` `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/post`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `quoted_total_minor` · `service` · `int` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **输入责任** `unit_price_minor` · `service` · `int` · 禁填 · 选填 · service-value
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d` · 来源 `service` · 详情读取 `route.read.96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.id` · 来源 `service` · 详情读取 `route.read.96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.started_at` · 来源 `service` · 详情读取 `route.read.96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.expired_at` · 来源 `service` · 详情读取 `route.read.96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.unit_price_minor` · 来源 `service` · 详情读取 `route.read.96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.quoted_total_minor` · 来源 `service` · 详情读取 `route.read.96dffcf3-4679-57fa-b68e-fb7b80619f3d`

<a id="cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343--interaction-14f8051b471120b6af3859a37102b03d65e7165646fcdfde67d11cbedee6be74--97b95f5b69fd10005f6d508085a2bc0d8abd986671752b7b4a52be7da4989be8"></a>

#### `order-from-quotation` / `order-from-quotation-procurement-negotiation#quote`

- **故事步骤** `order-from-quotation-procurement-negotiation` · `quote`
- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `proposeProposalQuotation` · `POST /inquiries/{inquiryId}/quotation` · `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/post`
- **入口资格** 从 `order-from-quotation-procurement-negotiation#quote#discover` 提供的当前关系 `ev:propose-quotation` 进入
- **场景前置** `order-from-quotation-procurement-negotiation#inquire` · `order-from-quotation-procurement-negotiation#quote#discover`
- **资源绑定** `inquiryId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-commodity-order`
- **详情读取** `readProposalQuotation` · `GET /quotations/{quotationId}` · `#/paths/~1quotations~1%7BquotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-04T11:00:00Z"` · `derived` · `$["id"]` = `"order-from-quotation-quote"` · `service-id` · `$["quoted_total_minor"]` = `15000` · `derived` · `$["started_at"]` = `"2026-07-02T11:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `1250` · `service-value`
- **HTTP 义务** `order-from-quotation/order-from-quotation-procurement-negotiation%23quote/identity` · `order-from-quotation/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22expired_at%22%5D` · `order-from-quotation/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22id%22%5D` · `order-from-quotation/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22quoted_total_minor%22%5D` · `order-from-quotation/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22started_at%22%5D` · `order-from-quotation/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22unit_price_minor%22%5D` · `order-from-quotation/order-from-quotation-procurement-negotiation%23quote/link/curies` · `order-from-quotation/order-from-quotation-procurement-negotiation%23quote/link/ev%3Arfp` · `order-from-quotation/order-from-quotation-procurement-negotiation%23quote/link/ev%3Asign-commodity-order` · `order-from-quotation/order-from-quotation-procurement-negotiation%23quote/link/self` · `order-from-quotation/order-from-quotation-procurement-negotiation%23quote/location` · `order-from-quotation/order-from-quotation-procurement-negotiation%23quote/schema` · `order-from-quotation/order-from-quotation-procurement-negotiation%23quote/status`
- **客户端验收场景** `["interaction-14f8051b471120b6af3859a37102b03d65e7165646fcdfde67d11cbedee6be74","order-from-quotation","order-from-quotation-procurement-negotiation#quote"]` · `story` `order-from-quotation-procurement-negotiation` `#/steps/1` · `implementation` `route.propose.96dffcf3-4679-57fa-b68e-fb7b80619f3d` `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/post` · `acceptance` `["order-from-quotation","order-from-quotation-procurement-negotiation#quote"]`
- **验收步骤** 执行 `proposeProposalQuotation` → 观察 `client-obligation-315aed005de7304e84463ad999ab7f4412161a18f8074d7f48818e1e00c60607`
- **停止条件** `96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **客户端义务** `client-obligation-315aed005de7304e84463ad999ab7f4412161a18f8074d7f48818e1e00c60607` · `bcf7ec24-960e-5c7d-b93e-c00e2744e37b` · `after-action` · `request` · `proposeProposalQuotation` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","quoted_total_minor","started_at","unit_price_minor"]}` · 来源 HTTP 义务 `order-from-quotation/order-from-quotation-procurement-negotiation%23quote/status`
- **待确认** `expired_at`、`id`、`quoted_total_minor`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343--interaction-14f8051b471120b6af3859a37102b03d65e7165646fcdfde67d11cbedee6be74--97fd228cc69f4f42f462ecfca3f7577f80b9a5461c465616f8c5cf79b8374403"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation-procurement-negotiation#quote`

- **故事步骤** `order-from-quotation-procurement-negotiation` · `quote`
- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `proposeProposalQuotation` · `POST /inquiries/{inquiryId}/quotation` · `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/post`
- **入口资格** 从 `order-from-quotation-procurement-negotiation#quote#discover` 提供的当前关系 `ev:propose-quotation` 进入
- **场景前置** `order-from-quotation-procurement-negotiation#inquire` · `order-from-quotation-procurement-negotiation#quote#discover`
- **资源绑定** `inquiryId` 来自 `order-from-quotation_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-commodity-order`
- **详情读取** `readProposalQuotation` · `GET /quotations/{quotationId}` · `#/paths/~1quotations~1%7BquotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-04T11:00:00Z"` · `derived` · `$["id"]` = `"order-from-quotation-quote"` · `service-id` · `$["quoted_total_minor"]` = `15000` · `derived` · `$["started_at"]` = `"2026-07-02T11:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `1250` · `service-value`
- **HTTP 义务** `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23quote/identity` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22expired_at%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22id%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22quoted_total_minor%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22started_at%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23quote/link/curies` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23quote/link/ev%3Arfp` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23quote/link/ev%3Asign-commodity-order` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23quote/link/self` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23quote/location` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23quote/schema` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23quote/status`
- **客户端验收场景** `["interaction-14f8051b471120b6af3859a37102b03d65e7165646fcdfde67d11cbedee6be74","read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation-procurement-negotiation#quote"]` · `story` `order-from-quotation-procurement-negotiation` `#/steps/1` · `implementation` `route.propose.96dffcf3-4679-57fa-b68e-fb7b80619f3d` `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/post` · `acceptance` `["read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation-procurement-negotiation#quote"]`
- **验收步骤** 执行 `proposeProposalQuotation` → 观察 `client-obligation-7ce744e45dc58b4a72966200f5cf3c1b63184c94dc94d96f2b2a6a0c845bde13`
- **停止条件** `96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **客户端义务** `client-obligation-7ce744e45dc58b4a72966200f5cf3c1b63184c94dc94d96f2b2a6a0c845bde13` · `bcf7ec24-960e-5c7d-b93e-c00e2744e37b` · `after-action` · `request` · `proposeProposalQuotation` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","quoted_total_minor","started_at","unit_price_minor"]}` · 来源 HTTP 义务 `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation-procurement-negotiation%23quote/status`
- **待确认** `expired_at`、`id`、`quoted_total_minor`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343--interaction-ddb40bb316417387a5828c569db1619bd11e0b3a5bb32f5277a8097471cee23a"></a>

### proposeProposalQuotation

报价方就《商品询价书》向询价方提交《商品报价单》，每件12.50元，12件共150元。报价有效至7月4日 11:00（UTC）。

- **交互** `interaction-ddb40bb316417387a5828c569db1619bd11e0b3a5bb32f5277a8097471cee23a`
- **角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **业务前置** `order-from-quotation-procurement-negotiation#inquire` · `order-from-quotation-procurement-negotiation#quote#discover`
- **关联任务** [`implementation-task-03a66f20fcc8bba57b449d37d8ca6fb529c6ae3a1fd43bce7b0aa8ffcf56b880`](tasks.md#implementation-task-03a66f20fcc8bba57b449d37d8ca6fb529c6ae3a1fd43bce7b0aa8ffcf56b880) · [`implementation-task-0e9164b62ef9941888cae7e048112e1d9ac7feed06872bb842321578cf7bd922`](tasks.md#implementation-task-0e9164b62ef9941888cae7e048112e1d9ac7feed06872bb842321578cf7bd922) · [`implementation-task-76cc46dc7ba8e90938f34e13b88366c7f82d9cb63280e59f190c0c11e5fc12b8`](tasks.md#implementation-task-76cc46dc7ba8e90938f34e13b88366c7f82d9cb63280e59f190c0c11e5fc12b8)
- **关联操作** `proposeProposalQuotation`
- **来源** `story` `order-from-quotation-procurement-negotiation` `#/steps/1` · `implementation` `route.propose.96dffcf3-4679-57fa-b68e-fb7b80619f3d` `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/post` · `acceptance` `["order-from-quotation-procurement-negotiation__http__quote__route.propose.96dffcf3-4679-57fa-b68e-fb7b80619f3d__auth-unauthenticated","order-from-quotation-procurement-negotiation__http__quote__route.propose.96dffcf3-4679-57fa-b68e-fb7b80619f3d__auth-unauthenticated#check"]` · `acceptance` `["order-from-quotation-procurement-negotiation__neg__quote__capability-error-role.price-calculator.calculate_quote_price.QUOTE_EXPIRED","order-from-quotation-procurement-negotiation__neg__quote__capability-error-role.price-calculator.calculate_quote_price.QUOTE_EXPIRED#reject"]`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `quoted_total_minor` · `service` · `int` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **输入责任** `unit_price_minor` · `service` · `int` · 禁填 · 选填 · service-value
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d` · 来源 `service` · 详情读取 `route.read.96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.id` · 来源 `service` · 详情读取 `route.read.96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.started_at` · 来源 `service` · 详情读取 `route.read.96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.expired_at` · 来源 `service` · 详情读取 `route.read.96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.unit_price_minor` · 来源 `service` · 详情读取 `route.read.96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **结果** `accepted` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.quoted_total_minor` · 来源 `service` · 详情读取 `route.read.96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **失败与恢复** `authorization` · `["order-from-quotation-procurement-negotiation__http__quote__route.propose.96dffcf3-4679-57fa-b68e-fb7b80619f3d__auth-unauthenticated","order-from-quotation-procurement-negotiation__http__quote__route.propose.96dffcf3-4679-57fa-b68e-fb7b80619f3d__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `conflict` · `["order-from-quotation-procurement-negotiation__neg__quote__capability-error-role.price-calculator.calculate_quote_price.QUOTE_EXPIRED","order-from-quotation-procurement-negotiation__neg__quote__capability-error-role.price-calculator.calculate_quote_price.QUOTE_EXPIRED#reject"]` · capability.error · 停止当前操作

<a id="cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343--interaction-ddb40bb316417387a5828c569db1619bd11e0b3a5bb32f5277a8097471cee23a--722b2da75439a9a0e9b6e820cc1d08f08dd384a1a1645603bdc5f71cd1dcdcad"></a>

#### `order-from-quotation-procurement-negotiation` / `order-from-quotation-procurement-negotiation#quote`

- **故事步骤** `order-from-quotation-procurement-negotiation` · `quote`
- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `proposeProposalQuotation` · `POST /inquiries/{inquiryId}/quotation` · `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/post`
- **入口资格** 从 `order-from-quotation-procurement-negotiation#quote#discover` 提供的当前关系 `ev:propose-quotation` 进入
- **场景前置** `order-from-quotation-procurement-negotiation#inquire` · `order-from-quotation-procurement-negotiation#quote#discover`
- **资源绑定** `inquiryId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-commodity-order`
- **详情读取** `readProposalQuotation` · `GET /quotations/{quotationId}` · `#/paths/~1quotations~1%7BquotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-04T11:00:00Z"` · `derived` · `$["id"]` = `"order-from-quotation-quote"` · `service-id` · `$["quoted_total_minor"]` = `15000` · `derived` · `$["started_at"]` = `"2026-07-02T11:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `1250` · `service-value`
- **HTTP 义务** `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23quote/identity` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22expired_at%22%5D` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22id%22%5D` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22quoted_total_minor%22%5D` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22started_at%22%5D` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22unit_price_minor%22%5D` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23quote/link/curies` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23quote/link/ev%3Arfp` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23quote/link/ev%3Asign-commodity-order` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23quote/link/self` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23quote/location` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23quote/schema` · `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23quote/status`
- **客户端验收场景** `["interaction-ddb40bb316417387a5828c569db1619bd11e0b3a5bb32f5277a8097471cee23a","order-from-quotation-procurement-negotiation","order-from-quotation-procurement-negotiation#quote"]` · `story` `order-from-quotation-procurement-negotiation` `#/steps/1` · `implementation` `route.propose.96dffcf3-4679-57fa-b68e-fb7b80619f3d` `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/post` · `acceptance` `["order-from-quotation-procurement-negotiation__http__quote__route.propose.96dffcf3-4679-57fa-b68e-fb7b80619f3d__auth-unauthenticated","order-from-quotation-procurement-negotiation__http__quote__route.propose.96dffcf3-4679-57fa-b68e-fb7b80619f3d__auth-unauthenticated#check"]` · `acceptance` `["order-from-quotation-procurement-negotiation__neg__quote__capability-error-role.price-calculator.calculate_quote_price.QUOTE_EXPIRED","order-from-quotation-procurement-negotiation__neg__quote__capability-error-role.price-calculator.calculate_quote_price.QUOTE_EXPIRED#reject"]` · `acceptance` `["order-from-quotation-procurement-negotiation","order-from-quotation-procurement-negotiation#quote"]`
- **验收步骤** 执行 `proposeProposalQuotation` → 观察 `client-obligation-f078a605f38d883f28a7d773422a3e9fc9f15cca6ca78a7bf7c29eae3f0c3a0a`
- **停止条件** `96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **客户端义务** `client-obligation-f078a605f38d883f28a7d773422a3e9fc9f15cca6ca78a7bf7c29eae3f0c3a0a` · `bcf7ec24-960e-5c7d-b93e-c00e2744e37b` · `after-action` · `request` · `proposeProposalQuotation` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","quoted_total_minor","started_at","unit_price_minor"]}` · 来源 HTTP 义务 `order-from-quotation-procurement-negotiation/order-from-quotation-procurement-negotiation%23quote/status`
- **待确认** `expired_at`、`id`、`quoted_total_minor`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343--interaction-ddb40bb316417387a5828c569db1619bd11e0b3a5bb32f5277a8097471cee23a--1ed3e8d11e019179f963402e6a3c28d64946020dea8486252511e99395e541ab"></a>

#### `read.context-procurement-negotiation-6d284460912e` / `order-from-quotation-procurement-negotiation#quote`

- **故事步骤** `order-from-quotation-procurement-negotiation` · `quote`
- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `proposeProposalQuotation` · `POST /inquiries/{inquiryId}/quotation` · `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/post`
- **入口资格** 从 `order-from-quotation-procurement-negotiation#quote#discover` 提供的当前关系 `ev:propose-quotation` 进入
- **场景前置** `order-from-quotation-procurement-negotiation#inquire` · `order-from-quotation-procurement-negotiation#quote#discover`
- **资源绑定** `inquiryId` 来自 `order-from-quotation-procurement-negotiation_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-commodity-order`
- **详情读取** `readProposalQuotation` · `GET /quotations/{quotationId}` · `#/paths/~1quotations~1%7BquotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-04T11:00:00Z"` · `derived` · `$["id"]` = `"order-from-quotation-quote"` · `service-id` · `$["quoted_total_minor"]` = `15000` · `derived` · `$["started_at"]` = `"2026-07-02T11:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `1250` · `service-value`
- **HTTP 义务** `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23quote/identity` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22expired_at%22%5D` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22id%22%5D` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22quoted_total_minor%22%5D` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22started_at%22%5D` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23quote/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23quote/link/curies` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23quote/link/ev%3Arfp` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23quote/link/ev%3Asign-commodity-order` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23quote/link/self` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23quote/location` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23quote/schema` · `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23quote/status`
- **客户端验收场景** `["interaction-ddb40bb316417387a5828c569db1619bd11e0b3a5bb32f5277a8097471cee23a","read.context-procurement-negotiation-6d284460912e","order-from-quotation-procurement-negotiation#quote"]` · `story` `order-from-quotation-procurement-negotiation` `#/steps/1` · `implementation` `route.propose.96dffcf3-4679-57fa-b68e-fb7b80619f3d` `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation/post` · `acceptance` `["order-from-quotation-procurement-negotiation__http__quote__route.propose.96dffcf3-4679-57fa-b68e-fb7b80619f3d__auth-unauthenticated","order-from-quotation-procurement-negotiation__http__quote__route.propose.96dffcf3-4679-57fa-b68e-fb7b80619f3d__auth-unauthenticated#check"]` · `acceptance` `["order-from-quotation-procurement-negotiation__neg__quote__capability-error-role.price-calculator.calculate_quote_price.QUOTE_EXPIRED","order-from-quotation-procurement-negotiation__neg__quote__capability-error-role.price-calculator.calculate_quote_price.QUOTE_EXPIRED#reject"]` · `acceptance` `["read.context-procurement-negotiation-6d284460912e","order-from-quotation-procurement-negotiation#quote"]`
- **验收步骤** 执行 `proposeProposalQuotation` → 观察 `client-obligation-8c619a0610e3df6c06f01f06137699f49e151a8b3fddd425de4ef3cafb536f62`
- **停止条件** `96dffcf3-4679-57fa-b68e-fb7b80619f3d`
- **客户端义务** `client-obligation-8c619a0610e3df6c06f01f06137699f49e151a8b3fddd425de4ef3cafb536f62` · `bcf7ec24-960e-5c7d-b93e-c00e2744e37b` · `after-action` · `request` · `proposeProposalQuotation` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","quoted_total_minor","started_at","unit_price_minor"]}` · 来源 HTTP 义务 `read.context-procurement-negotiation-6d284460912e/order-from-quotation-procurement-negotiation%23quote/status`
- **待确认** `expired_at`、`id`、`quoted_total_minor`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76"></a>

## 发起货款支付申请，开启一个有截止时间的履约窗口

能力卡 [`cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76`](slices/cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76.json)

<a id="cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76--interaction-247e6c8000684c848e2363c92c211adfa9416491bae114cbb2081f1826cc3178"></a>

### requestRequestPayment

供货方根据《商品订单合同》向采购方发出《货款支付申请》，请付货款150元。付款申请有效至7月3日 13:00（UTC）。

- **交互** `interaction-247e6c8000684c848e2363c92c211adfa9416491bae114cbb2081f1826cc3178`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `order-from-quotation#sign` · `order-from-quotation#bill#discover`
- **关联任务** [`implementation-task-ac3e900a17b21d327491c6454f366c8dabde155145b3ea13131b21502aa7a2ed`](tasks.md#implementation-task-ac3e900a17b21d327491c6454f366c8dabde155145b3ea13131b21502aa7a2ed) · [`implementation-task-90d649068a6164b1d36496461dc15fd364a9b5ef5659e7b6557bc635eab5ce3a`](tasks.md#implementation-task-90d649068a6164b1d36496461dc15fd364a9b5ef5659e7b6557bc635eab5ce3a) · [`implementation-task-e3f3b8a88dbb6d77cd849bc00a19d827f91335209730cee2f35dc504da7d3af4`](tasks.md#implementation-task-e3f3b8a88dbb6d77cd849bc00a19d827f91335209730cee2f35dc504da7d3af4)
- **关联操作** `requestRequestPayment`
- **来源** `story` `order-from-quotation` `#/steps/1` · `implementation` `route.request.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/post`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` · 来源 `service` · 详情读取 `route.read.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.id` · 来源 `service` · 详情读取 `route.read.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.started_at` · 来源 `service` · 详情读取 `route.read.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.expired_at` · 来源 `service` · 详情读取 `route.read.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84`

<a id="cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76--interaction-247e6c8000684c848e2363c92c211adfa9416491bae114cbb2081f1826cc3178--3d20ee409bac985ca4bfd91037449f934fe9a809195c881176a8bc1919607401"></a>

#### `order-from-quotation` / `order-from-quotation#bill`

- **故事步骤** `order-from-quotation` · `bill`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `requestRequestPayment` · `POST /commodity-orders/{contractId}/payment` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/post`
- **入口资格** 从 `order-from-quotation#bill#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `order-from-quotation#sign` · `order-from-quotation#bill#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-03T13:00:00Z"` · `derived` · `$["id"]` = `"order-from-quotation-bill"` · `service-id` · `$["started_at"]` = `"2026-07-02T13:00:00Z"` · `service-time`
- **HTTP 义务** `order-from-quotation/order-from-quotation%23bill/identity` · `order-from-quotation/order-from-quotation%23bill/json-equal/%24%5B%22expired_at%22%5D` · `order-from-quotation/order-from-quotation%23bill/json-equal/%24%5B%22id%22%5D` · `order-from-quotation/order-from-quotation%23bill/json-equal/%24%5B%22started_at%22%5D` · `order-from-quotation/order-from-quotation%23bill/link/curies` · `order-from-quotation/order-from-quotation%23bill/link/ev%3Aconfirm-payment` · `order-from-quotation/order-from-quotation%23bill/link/ev%3Acontract` · `order-from-quotation/order-from-quotation%23bill/link/self` · `order-from-quotation/order-from-quotation%23bill/location` · `order-from-quotation/order-from-quotation%23bill/schema` · `order-from-quotation/order-from-quotation%23bill/status`
- **客户端验收场景** `["interaction-247e6c8000684c848e2363c92c211adfa9416491bae114cbb2081f1826cc3178","order-from-quotation","order-from-quotation#bill"]` · `story` `order-from-quotation` `#/steps/1` · `implementation` `route.request.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/post` · `acceptance` `["order-from-quotation","order-from-quotation#bill"]`
- **验收步骤** 执行 `requestRequestPayment` → 观察 `client-obligation-e4128a4307be6cffb732eeeec412a232d849331ebb010fd8f2384fa2adfba86b`
- **停止条件** `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84`
- **客户端义务** `client-obligation-e4128a4307be6cffb732eeeec412a232d849331ebb010fd8f2384fa2adfba86b` · `156330a3-78e1-56eb-a7d0-f5a95e2247e2` · `after-action` · `request` · `requestRequestPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `order-from-quotation/order-from-quotation%23bill/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76--interaction-247e6c8000684c848e2363c92c211adfa9416491bae114cbb2081f1826cc3178--8d463e13eeccbede6b3e063936299498f4259f614ebf09f8c2e5e4237a7e8d85"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation#bill`

- **故事步骤** `order-from-quotation` · `bill`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `requestRequestPayment` · `POST /commodity-orders/{contractId}/payment` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/post`
- **入口资格** 从 `order-from-quotation#bill#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `order-from-quotation#sign` · `order-from-quotation#bill#discover`
- **资源绑定** `contractId` 来自 `order-from-quotation_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-03T13:00:00Z"` · `derived` · `$["id"]` = `"order-from-quotation-bill"` · `service-id` · `$["started_at"]` = `"2026-07-02T13:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23bill/identity` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23bill/json-equal/%24%5B%22expired_at%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23bill/json-equal/%24%5B%22id%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23bill/json-equal/%24%5B%22started_at%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23bill/link/curies` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23bill/link/ev%3Aconfirm-payment` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23bill/link/ev%3Acontract` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23bill/link/self` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23bill/location` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23bill/schema` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23bill/status`
- **客户端验收场景** `["interaction-247e6c8000684c848e2363c92c211adfa9416491bae114cbb2081f1826cc3178","read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation#bill"]` · `story` `order-from-quotation` `#/steps/1` · `implementation` `route.request.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/post` · `acceptance` `["read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation#bill"]`
- **验收步骤** 执行 `requestRequestPayment` → 观察 `client-obligation-e0d00f6e8c513cfd3c85b73af0459d47ab1b78eb5d0312a9172703c378de77f6`
- **停止条件** `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84`
- **客户端义务** `client-obligation-e0d00f6e8c513cfd3c85b73af0459d47ab1b78eb5d0312a9172703c378de77f6` · `156330a3-78e1-56eb-a7d0-f5a95e2247e2` · `after-action` · `request` · `requestRequestPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23bill/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76--interaction-c359b2a07d5516d40d86427cbf4bcd95ec555543e5a46b75e2efc9206b87a850"></a>

### requestRequestPayment

供货方根据《商品订单合同》向采购方发出《货款支付申请》，请付货款45元。付款申请有效至7月6日 13:00（UTC）。

- **交互** `interaction-c359b2a07d5516d40d86427cbf4bcd95ec555543e5a46b75e2efc9206b87a850`
- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#sign` · `direct-order#bill#discover`
- **关联任务** [`implementation-task-ac3e900a17b21d327491c6454f366c8dabde155145b3ea13131b21502aa7a2ed`](tasks.md#implementation-task-ac3e900a17b21d327491c6454f366c8dabde155145b3ea13131b21502aa7a2ed) · [`implementation-task-90d649068a6164b1d36496461dc15fd364a9b5ef5659e7b6557bc635eab5ce3a`](tasks.md#implementation-task-90d649068a6164b1d36496461dc15fd364a9b5ef5659e7b6557bc635eab5ce3a) · [`implementation-task-e3f3b8a88dbb6d77cd849bc00a19d827f91335209730cee2f35dc504da7d3af4`](tasks.md#implementation-task-e3f3b8a88dbb6d77cd849bc00a19d827f91335209730cee2f35dc504da7d3af4)
- **关联操作** `requestRequestPayment`
- **来源** `story` `direct-order` `#/steps/1` · `implementation` `route.request.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/post` · `acceptance` `["direct-order__http__bill__route.request.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84__auth-unauthenticated","direct-order__http__bill__route.request.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__bill__state-duplicate-singleton","direct-order__neg__bill__state-duplicate-singleton#reject"]`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` · 来源 `service` · 详情读取 `route.read.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.id` · 来源 `service` · 详情读取 `route.read.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.started_at` · 来源 `service` · 详情读取 `route.read.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84`
- **结果** `accepted` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.expired_at` · 来源 `service` · 详情读取 `route.read.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84`
- **失败与恢复** `authorization` · `["direct-order__http__bill__route.request.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84__auth-unauthenticated","direct-order__http__bill__route.request.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `conflict` · `["direct-order__neg__bill__state-duplicate-singleton","direct-order__neg__bill__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76--interaction-c359b2a07d5516d40d86427cbf4bcd95ec555543e5a46b75e2efc9206b87a850--cec6768d5bb01a49b0ac934fd280262651388fc384eaec23ff98cddea3b6763c"></a>

#### `direct-order` / `direct-order#bill`

- **故事步骤** `direct-order` · `bill`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `requestRequestPayment` · `POST /commodity-orders/{contractId}/payment` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/post`
- **入口资格** 从 `direct-order#bill#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `direct-order#sign` · `direct-order#bill#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-06T13:00:00Z"` · `derived` · `$["id"]` = `"direct-order-bill"` · `service-id` · `$["started_at"]` = `"2026-07-05T13:00:00Z"` · `service-time`
- **HTTP 义务** `direct-order/direct-order%23bill/identity` · `direct-order/direct-order%23bill/json-equal/%24%5B%22expired_at%22%5D` · `direct-order/direct-order%23bill/json-equal/%24%5B%22id%22%5D` · `direct-order/direct-order%23bill/json-equal/%24%5B%22started_at%22%5D` · `direct-order/direct-order%23bill/link/curies` · `direct-order/direct-order%23bill/link/ev%3Aconfirm-payment` · `direct-order/direct-order%23bill/link/ev%3Acontract` · `direct-order/direct-order%23bill/link/self` · `direct-order/direct-order%23bill/location` · `direct-order/direct-order%23bill/schema` · `direct-order/direct-order%23bill/status`
- **客户端验收场景** `["interaction-c359b2a07d5516d40d86427cbf4bcd95ec555543e5a46b75e2efc9206b87a850","direct-order","direct-order#bill"]` · `story` `direct-order` `#/steps/1` · `implementation` `route.request.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/post` · `acceptance` `["direct-order__http__bill__route.request.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84__auth-unauthenticated","direct-order__http__bill__route.request.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__bill__state-duplicate-singleton","direct-order__neg__bill__state-duplicate-singleton#reject"]` · `acceptance` `["direct-order","direct-order#bill"]`
- **验收步骤** 执行 `requestRequestPayment` → 观察 `client-obligation-0542a6116a89461e8e93a078fdcf979d313b7d4fb29a4999d4adee50c3b42e41`
- **停止条件** `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84`
- **客户端义务** `client-obligation-0542a6116a89461e8e93a078fdcf979d313b7d4fb29a4999d4adee50c3b42e41` · `156330a3-78e1-56eb-a7d0-f5a95e2247e2` · `after-action` · `request` · `requestRequestPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `direct-order/direct-order%23bill/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76--interaction-c359b2a07d5516d40d86427cbf4bcd95ec555543e5a46b75e2efc9206b87a850--d34b8f82a5e610c5b5a0dbd5ed6102b9173e3ed65a8c3fb2fc04b35aeae59987"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `direct-order#bill`

- **故事步骤** `direct-order` · `bill`
- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `requestRequestPayment` · `POST /commodity-orders/{contractId}/payment` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/post`
- **入口资格** 从 `direct-order#bill#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `direct-order#sign` · `direct-order#bill#discover`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-06T13:00:00Z"` · `derived` · `$["id"]` = `"direct-order-bill"` · `service-id` · `$["started_at"]` = `"2026-07-05T13:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/direct-order%23bill/identity` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23bill/json-equal/%24%5B%22expired_at%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23bill/json-equal/%24%5B%22id%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23bill/json-equal/%24%5B%22started_at%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23bill/link/curies` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23bill/link/ev%3Aconfirm-payment` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23bill/link/ev%3Acontract` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23bill/link/self` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23bill/location` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23bill/schema` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23bill/status`
- **客户端验收场景** `["interaction-c359b2a07d5516d40d86427cbf4bcd95ec555543e5a46b75e2efc9206b87a850","read.context-commodity-order-6c9ecf5e9388","direct-order#bill"]` · `story` `direct-order` `#/steps/1` · `implementation` `route.request.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` `#/paths/~1commodity-orders~1%7BcontractId%7D~1payment/post` · `acceptance` `["direct-order__http__bill__route.request.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84__auth-unauthenticated","direct-order__http__bill__route.request.50acae6b-003e-5c2e-9fc6-e2c8e62e6e84__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__bill__state-duplicate-singleton","direct-order__neg__bill__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-commodity-order-6c9ecf5e9388","direct-order#bill"]`
- **验收步骤** 执行 `requestRequestPayment` → 观察 `client-obligation-b5f236cb2d71bb65e8b0cab704bad9374926e9bb23195d5c7b9f1a5de933cdc1`
- **停止条件** `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84`
- **客户端义务** `client-obligation-b5f236cb2d71bb65e8b0cab704bad9374926e9bb23195d5c7b9f1a5de933cdc1` · `156330a3-78e1-56eb-a7d0-f5a95e2247e2` · `after-action` · `request` · `requestRequestPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-commodity-order-6c9ecf5e9388/direct-order%23bill/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183"></a>

## 发起发票开具申请，开启一个有截止时间的履约窗口

能力卡 [`cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183`](slices/cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183.json)

<a id="cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183--interaction-20634552bce28c671abc42f6ef72806116453b4a00ad88b42e0b464f0d3abcea"></a>

### requestRequestInvoice

采购方凭《货款支付回执》和《商品交付回执》向供货方提交《发票开具申请》，请求按实付的150元开票。申请有效至7月5日 10:00（UTC）。

- **交互** `interaction-20634552bce28c671abc42f6ef72806116453b4a00ad88b42e0b464f0d3abcea`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `order-from-quotation#pay` · `order-from-quotation#deliver`
- **关联任务** [`implementation-task-52336e5934e09a3e1b421a576675ee7f7df95aa41393ce7b1ed6238db125346e`](tasks.md#implementation-task-52336e5934e09a3e1b421a576675ee7f7df95aa41393ce7b1ed6238db125346e) · [`implementation-task-059c6e4348480e53ccd23ea0fcd01f67862cc85455c62ed35c9f2a6c516473f5`](tasks.md#implementation-task-059c6e4348480e53ccd23ea0fcd01f67862cc85455c62ed35c9f2a6c516473f5) · [`implementation-task-c8faeaa2ff70c763fc48032e3b978229734d05f69c39b0f8e8dcf3cb7c7f514a`](tasks.md#implementation-task-c8faeaa2ff70c763fc48032e3b978229734d05f69c39b0f8e8dcf3cb7c7f514a)
- **关联操作** `requestRequestInvoice`
- **来源** `story` `order-from-quotation` `#/steps/5` · `implementation` `route.request.7396b080-fd2e-5593-b77e-e6100c2181da` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/post`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da` · 来源 `service` · 详情读取 `route.read.7396b080-fd2e-5593-b77e-e6100c2181da`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.id` · 来源 `service` · 详情读取 `route.read.7396b080-fd2e-5593-b77e-e6100c2181da`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.started_at` · 来源 `service` · 详情读取 `route.read.7396b080-fd2e-5593-b77e-e6100c2181da`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.expired_at` · 来源 `service` · 详情读取 `route.read.7396b080-fd2e-5593-b77e-e6100c2181da`

<a id="cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183--interaction-20634552bce28c671abc42f6ef72806116453b4a00ad88b42e0b464f0d3abcea--a8091d6a26d232b3d063eeaf384e3e6ca0dd3e482c3195c211acfb691e72d66d"></a>

#### `order-from-quotation` / `order-from-quotation#invoice`

- **故事步骤** `order-from-quotation` · `invoice`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestInvoice` · `POST /commodity-orders/{contractId}/invoice` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/post`
- **入口资格** 从 `order-from-quotation#pay` 提供的当前关系 `ev:request-invoice` 进入
- **场景前置** `order-from-quotation#pay` · `order-from-quotation#deliver`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-invoice`
- **详情读取** `readRequestInvoice` · `GET /invoice-requests/{invoiceRequestId}` · `#/paths/~1invoice-requests~1%7BinvoiceRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T10:00:00Z"` · `derived` · `$["id"]` = `"order-from-quotation-invoice"` · `service-id` · `$["started_at"]` = `"2026-07-03T10:00:00Z"` · `service-time`
- **HTTP 义务** `order-from-quotation/order-from-quotation%23invoice/identity` · `order-from-quotation/order-from-quotation%23invoice/json-equal/%24%5B%22expired_at%22%5D` · `order-from-quotation/order-from-quotation%23invoice/json-equal/%24%5B%22id%22%5D` · `order-from-quotation/order-from-quotation%23invoice/json-equal/%24%5B%22started_at%22%5D` · `order-from-quotation/order-from-quotation%23invoice/link/curies` · `order-from-quotation/order-from-quotation%23invoice/link/ev%3Aconfirm-invoice` · `order-from-quotation/order-from-quotation%23invoice/link/ev%3Acontract` · `order-from-quotation/order-from-quotation%23invoice/link/self` · `order-from-quotation/order-from-quotation%23invoice/location` · `order-from-quotation/order-from-quotation%23invoice/schema` · `order-from-quotation/order-from-quotation%23invoice/status`
- **客户端验收场景** `["interaction-20634552bce28c671abc42f6ef72806116453b4a00ad88b42e0b464f0d3abcea","order-from-quotation","order-from-quotation#invoice"]` · `story` `order-from-quotation` `#/steps/5` · `implementation` `route.request.7396b080-fd2e-5593-b77e-e6100c2181da` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/post` · `acceptance` `["order-from-quotation","order-from-quotation#invoice"]`
- **验收步骤** 执行 `requestRequestInvoice` → 观察 `client-obligation-8c737b8c1bffe69b2077b49df6f94099eb2a59a75ffda6d9cf5cb545cdc0ee4e`
- **停止条件** `7396b080-fd2e-5593-b77e-e6100c2181da`
- **客户端义务** `client-obligation-8c737b8c1bffe69b2077b49df6f94099eb2a59a75ffda6d9cf5cb545cdc0ee4e` · `7e478f09-9208-5ddf-92c7-d48551a25827` · `after-action` · `request` · `requestRequestInvoice` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `order-from-quotation/order-from-quotation%23invoice/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183--interaction-20634552bce28c671abc42f6ef72806116453b4a00ad88b42e0b464f0d3abcea--3745fda3795f9397bda569ba390bad59c64b8a337101a1f677841342754a578d"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation#invoice`

- **故事步骤** `order-from-quotation` · `invoice`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestInvoice` · `POST /commodity-orders/{contractId}/invoice` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/post`
- **入口资格** 从 `order-from-quotation#pay` 提供的当前关系 `ev:request-invoice` 进入
- **场景前置** `order-from-quotation#pay` · `order-from-quotation#deliver`
- **资源绑定** `contractId` 来自 `order-from-quotation_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-invoice`
- **详情读取** `readRequestInvoice` · `GET /invoice-requests/{invoiceRequestId}` · `#/paths/~1invoice-requests~1%7BinvoiceRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T10:00:00Z"` · `derived` · `$["id"]` = `"order-from-quotation-invoice"` · `service-id` · `$["started_at"]` = `"2026-07-03T10:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23invoice/identity` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23invoice/json-equal/%24%5B%22expired_at%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23invoice/json-equal/%24%5B%22id%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23invoice/json-equal/%24%5B%22started_at%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23invoice/link/curies` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23invoice/link/ev%3Aconfirm-invoice` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23invoice/link/ev%3Acontract` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23invoice/link/self` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23invoice/location` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23invoice/schema` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23invoice/status`
- **客户端验收场景** `["interaction-20634552bce28c671abc42f6ef72806116453b4a00ad88b42e0b464f0d3abcea","read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation#invoice"]` · `story` `order-from-quotation` `#/steps/5` · `implementation` `route.request.7396b080-fd2e-5593-b77e-e6100c2181da` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/post` · `acceptance` `["read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation#invoice"]`
- **验收步骤** 执行 `requestRequestInvoice` → 观察 `client-obligation-b9a0900e82af0dd6501868d773da4c3a78544c5df69f8c892b12a4a46253f46d`
- **停止条件** `7396b080-fd2e-5593-b77e-e6100c2181da`
- **客户端义务** `client-obligation-b9a0900e82af0dd6501868d773da4c3a78544c5df69f8c892b12a4a46253f46d` · `7e478f09-9208-5ddf-92c7-d48551a25827` · `after-action` · `request` · `requestRequestInvoice` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23invoice/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183--interaction-f22727cb20b39b481b4346371a1653d0052b63e58cc998eeb67cd330da1b085c"></a>

### requestRequestInvoice

采购方凭《货款支付回执》和《商品交付回执》向供货方提交《发票开具申请》，请求按实付的45元开票。申请有效至7月8日 10:00（UTC）。

- **交互** `interaction-f22727cb20b39b481b4346371a1653d0052b63e58cc998eeb67cd330da1b085c`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#pay` · `direct-order#deliver`
- **关联任务** [`implementation-task-52336e5934e09a3e1b421a576675ee7f7df95aa41393ce7b1ed6238db125346e`](tasks.md#implementation-task-52336e5934e09a3e1b421a576675ee7f7df95aa41393ce7b1ed6238db125346e) · [`implementation-task-059c6e4348480e53ccd23ea0fcd01f67862cc85455c62ed35c9f2a6c516473f5`](tasks.md#implementation-task-059c6e4348480e53ccd23ea0fcd01f67862cc85455c62ed35c9f2a6c516473f5) · [`implementation-task-c8faeaa2ff70c763fc48032e3b978229734d05f69c39b0f8e8dcf3cb7c7f514a`](tasks.md#implementation-task-c8faeaa2ff70c763fc48032e3b978229734d05f69c39b0f8e8dcf3cb7c7f514a)
- **关联操作** `requestRequestInvoice`
- **来源** `story` `direct-order` `#/steps/5` · `implementation` `route.request.7396b080-fd2e-5593-b77e-e6100c2181da` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/post` · `acceptance` `["direct-order__http__invoice__route.request.7396b080-fd2e-5593-b77e-e6100c2181da__auth-unauthenticated","direct-order__http__invoice__route.request.7396b080-fd2e-5593-b77e-e6100c2181da__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__invoice__state-duplicate-singleton","direct-order__neg__invoice__state-duplicate-singleton#reject"]`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da` · 来源 `service` · 详情读取 `route.read.7396b080-fd2e-5593-b77e-e6100c2181da`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.id` · 来源 `service` · 详情读取 `route.read.7396b080-fd2e-5593-b77e-e6100c2181da`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.started_at` · 来源 `service` · 详情读取 `route.read.7396b080-fd2e-5593-b77e-e6100c2181da`
- **结果** `accepted` · `7396b080-fd2e-5593-b77e-e6100c2181da.expired_at` · 来源 `service` · 详情读取 `route.read.7396b080-fd2e-5593-b77e-e6100c2181da`
- **失败与恢复** `authorization` · `["direct-order__http__invoice__route.request.7396b080-fd2e-5593-b77e-e6100c2181da__auth-unauthenticated","direct-order__http__invoice__route.request.7396b080-fd2e-5593-b77e-e6100c2181da__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `conflict` · `["direct-order__neg__invoice__state-duplicate-singleton","direct-order__neg__invoice__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183--interaction-f22727cb20b39b481b4346371a1653d0052b63e58cc998eeb67cd330da1b085c--861af879b310c509fd72e82c69f777163b862cd6e86851989e9b2abe6ff1c223"></a>

#### `direct-order` / `direct-order#invoice`

- **故事步骤** `direct-order` · `invoice`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestInvoice` · `POST /commodity-orders/{contractId}/invoice` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/post`
- **入口资格** 从 `direct-order#pay` 提供的当前关系 `ev:request-invoice` 进入
- **场景前置** `direct-order#pay` · `direct-order#deliver`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-invoice`
- **详情读取** `readRequestInvoice` · `GET /invoice-requests/{invoiceRequestId}` · `#/paths/~1invoice-requests~1%7BinvoiceRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-08T10:00:00Z"` · `derived` · `$["id"]` = `"direct-order-invoice"` · `service-id` · `$["started_at"]` = `"2026-07-06T10:00:00Z"` · `service-time`
- **HTTP 义务** `direct-order/direct-order%23invoice/identity` · `direct-order/direct-order%23invoice/json-equal/%24%5B%22expired_at%22%5D` · `direct-order/direct-order%23invoice/json-equal/%24%5B%22id%22%5D` · `direct-order/direct-order%23invoice/json-equal/%24%5B%22started_at%22%5D` · `direct-order/direct-order%23invoice/link/curies` · `direct-order/direct-order%23invoice/link/ev%3Aconfirm-invoice` · `direct-order/direct-order%23invoice/link/ev%3Acontract` · `direct-order/direct-order%23invoice/link/self` · `direct-order/direct-order%23invoice/location` · `direct-order/direct-order%23invoice/schema` · `direct-order/direct-order%23invoice/status`
- **客户端验收场景** `["interaction-f22727cb20b39b481b4346371a1653d0052b63e58cc998eeb67cd330da1b085c","direct-order","direct-order#invoice"]` · `story` `direct-order` `#/steps/5` · `implementation` `route.request.7396b080-fd2e-5593-b77e-e6100c2181da` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/post` · `acceptance` `["direct-order__http__invoice__route.request.7396b080-fd2e-5593-b77e-e6100c2181da__auth-unauthenticated","direct-order__http__invoice__route.request.7396b080-fd2e-5593-b77e-e6100c2181da__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__invoice__state-duplicate-singleton","direct-order__neg__invoice__state-duplicate-singleton#reject"]` · `acceptance` `["direct-order","direct-order#invoice"]`
- **验收步骤** 执行 `requestRequestInvoice` → 观察 `client-obligation-a70a09ab88cbbe38c58a160b294f23199ef0944656a8cff30ecbeadbe07a8328`
- **停止条件** `7396b080-fd2e-5593-b77e-e6100c2181da`
- **客户端义务** `client-obligation-a70a09ab88cbbe38c58a160b294f23199ef0944656a8cff30ecbeadbe07a8328` · `7e478f09-9208-5ddf-92c7-d48551a25827` · `after-action` · `request` · `requestRequestInvoice` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `direct-order/direct-order%23invoice/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183--interaction-f22727cb20b39b481b4346371a1653d0052b63e58cc998eeb67cd330da1b085c--aac876bbc3129249da10531af6032699fb67a9887fc23d10cdc64733b5ff987f"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `direct-order#invoice`

- **故事步骤** `direct-order` · `invoice`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestInvoice` · `POST /commodity-orders/{contractId}/invoice` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/post`
- **入口资格** 从 `direct-order#pay` 提供的当前关系 `ev:request-invoice` 进入
- **场景前置** `direct-order#pay` · `direct-order#deliver`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-invoice`
- **详情读取** `readRequestInvoice` · `GET /invoice-requests/{invoiceRequestId}` · `#/paths/~1invoice-requests~1%7BinvoiceRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-08T10:00:00Z"` · `derived` · `$["id"]` = `"direct-order-invoice"` · `service-id` · `$["started_at"]` = `"2026-07-06T10:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/direct-order%23invoice/identity` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23invoice/json-equal/%24%5B%22expired_at%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23invoice/json-equal/%24%5B%22id%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23invoice/json-equal/%24%5B%22started_at%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23invoice/link/curies` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23invoice/link/ev%3Aconfirm-invoice` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23invoice/link/ev%3Acontract` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23invoice/link/self` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23invoice/location` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23invoice/schema` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23invoice/status`
- **客户端验收场景** `["interaction-f22727cb20b39b481b4346371a1653d0052b63e58cc998eeb67cd330da1b085c","read.context-commodity-order-6c9ecf5e9388","direct-order#invoice"]` · `story` `direct-order` `#/steps/5` · `implementation` `route.request.7396b080-fd2e-5593-b77e-e6100c2181da` `#/paths/~1commodity-orders~1%7BcontractId%7D~1invoice/post` · `acceptance` `["direct-order__http__invoice__route.request.7396b080-fd2e-5593-b77e-e6100c2181da__auth-unauthenticated","direct-order__http__invoice__route.request.7396b080-fd2e-5593-b77e-e6100c2181da__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__invoice__state-duplicate-singleton","direct-order__neg__invoice__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-commodity-order-6c9ecf5e9388","direct-order#invoice"]`
- **验收步骤** 执行 `requestRequestInvoice` → 观察 `client-obligation-6a804815e7af8c83770611f196740bca31785416ec429e8cace243b6d70238ed`
- **停止条件** `7396b080-fd2e-5593-b77e-e6100c2181da`
- **客户端义务** `client-obligation-6a804815e7af8c83770611f196740bca31785416ec429e8cace243b6d70238ed` · `7e478f09-9208-5ddf-92c7-d48551a25827` · `after-action` · `request` · `requestRequestInvoice` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-commodity-order-6c9ecf5e9388/direct-order%23invoice/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c"></a>

## 发起商品交付申请，开启一个有截止时间的履约窗口

能力卡 [`cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c`](slices/cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c.json)

<a id="cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c--interaction-4d77b804c5d27153af0e3389321bc322fc5270d61e99ca1c10afe4c2656d22b7"></a>

### requestRequestDelivery

采购方凭《货款支付回执》向供货方提交《商品交付申请》，请求交付已付款的商品。申请截止时间为7月5日 15:00（UTC）。

- **交互** `interaction-4d77b804c5d27153af0e3389321bc322fc5270d61e99ca1c10afe4c2656d22b7`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `order-from-quotation#pay`
- **关联任务** [`implementation-task-ed938eb17f61ec6812405059740f89e0f0c65bcd9307cd752185138b6252312c`](tasks.md#implementation-task-ed938eb17f61ec6812405059740f89e0f0c65bcd9307cd752185138b6252312c) · [`implementation-task-25dcac7c2b50676500f83f2684510d0ec32d180e5e62112ba2b282987b22138c`](tasks.md#implementation-task-25dcac7c2b50676500f83f2684510d0ec32d180e5e62112ba2b282987b22138c) · [`implementation-task-7ff48fc691874a24cd6019c11a4c29a0ce227784133c2f30f4339152193b1ee5`](tasks.md#implementation-task-7ff48fc691874a24cd6019c11a4c29a0ce227784133c2f30f4339152193b1ee5)
- **关联操作** `requestRequestDelivery`
- **来源** `story` `order-from-quotation` `#/steps/3` · `implementation` `route.request.ef856da5-0362-5997-ba39-b1a54a6fdb70` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/post`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70` · 来源 `service` · 详情读取 `route.read.ef856da5-0362-5997-ba39-b1a54a6fdb70`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.id` · 来源 `service` · 详情读取 `route.read.ef856da5-0362-5997-ba39-b1a54a6fdb70`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.started_at` · 来源 `service` · 详情读取 `route.read.ef856da5-0362-5997-ba39-b1a54a6fdb70`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.expired_at` · 来源 `service` · 详情读取 `route.read.ef856da5-0362-5997-ba39-b1a54a6fdb70`

<a id="cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c--interaction-4d77b804c5d27153af0e3389321bc322fc5270d61e99ca1c10afe4c2656d22b7--6ea8146b02e58d7ce4ac03e0747eb1a2abdde3a0dc5a8401050c8f5771816e91"></a>

#### `order-from-quotation` / `order-from-quotation#ship`

- **故事步骤** `order-from-quotation` · `ship`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestDelivery` · `POST /commodity-orders/{contractId}/delivery` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/post`
- **入口资格** 从 `order-from-quotation#pay` 提供的当前关系 `ev:request-delivery` 进入
- **场景前置** `order-from-quotation#pay`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-delivery`
- **详情读取** `readRequestDelivery` · `GET /delivery-requests/{deliveryRequestId}` · `#/paths/~1delivery-requests~1%7BdeliveryRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T15:00:00Z"` · `derived` · `$["id"]` = `"order-from-quotation-ship"` · `service-id` · `$["started_at"]` = `"2026-07-02T15:00:00Z"` · `service-time`
- **HTTP 义务** `order-from-quotation/order-from-quotation%23ship/identity` · `order-from-quotation/order-from-quotation%23ship/json-equal/%24%5B%22expired_at%22%5D` · `order-from-quotation/order-from-quotation%23ship/json-equal/%24%5B%22id%22%5D` · `order-from-quotation/order-from-quotation%23ship/json-equal/%24%5B%22started_at%22%5D` · `order-from-quotation/order-from-quotation%23ship/link/curies` · `order-from-quotation/order-from-quotation%23ship/link/ev%3Aconfirm-delivery` · `order-from-quotation/order-from-quotation%23ship/link/ev%3Acontract` · `order-from-quotation/order-from-quotation%23ship/link/self` · `order-from-quotation/order-from-quotation%23ship/location` · `order-from-quotation/order-from-quotation%23ship/schema` · `order-from-quotation/order-from-quotation%23ship/status`
- **客户端验收场景** `["interaction-4d77b804c5d27153af0e3389321bc322fc5270d61e99ca1c10afe4c2656d22b7","order-from-quotation","order-from-quotation#ship"]` · `story` `order-from-quotation` `#/steps/3` · `implementation` `route.request.ef856da5-0362-5997-ba39-b1a54a6fdb70` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/post` · `acceptance` `["order-from-quotation","order-from-quotation#ship"]`
- **验收步骤** 执行 `requestRequestDelivery` → 观察 `client-obligation-7d40fc831cbb14b888825abf5dcc1c6e730a75b103b4d85d2bf4c43ab9a91742`
- **停止条件** `ef856da5-0362-5997-ba39-b1a54a6fdb70`
- **客户端义务** `client-obligation-7d40fc831cbb14b888825abf5dcc1c6e730a75b103b4d85d2bf4c43ab9a91742` · `7e478f09-9208-5ddf-92c7-d48551a25827` · `after-action` · `request` · `requestRequestDelivery` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `order-from-quotation/order-from-quotation%23ship/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c--interaction-4d77b804c5d27153af0e3389321bc322fc5270d61e99ca1c10afe4c2656d22b7--86d859f1ffc076f5410e2452560c97ffffd0b4f8be64fa4594429022bf666250"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation#ship`

- **故事步骤** `order-from-quotation` · `ship`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestDelivery` · `POST /commodity-orders/{contractId}/delivery` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/post`
- **入口资格** 从 `order-from-quotation#pay` 提供的当前关系 `ev:request-delivery` 进入
- **场景前置** `order-from-quotation#pay`
- **资源绑定** `contractId` 来自 `order-from-quotation_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-delivery`
- **详情读取** `readRequestDelivery` · `GET /delivery-requests/{deliveryRequestId}` · `#/paths/~1delivery-requests~1%7BdeliveryRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T15:00:00Z"` · `derived` · `$["id"]` = `"order-from-quotation-ship"` · `service-id` · `$["started_at"]` = `"2026-07-02T15:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23ship/identity` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23ship/json-equal/%24%5B%22expired_at%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23ship/json-equal/%24%5B%22id%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23ship/json-equal/%24%5B%22started_at%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23ship/link/curies` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23ship/link/ev%3Aconfirm-delivery` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23ship/link/ev%3Acontract` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23ship/link/self` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23ship/location` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23ship/schema` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23ship/status`
- **客户端验收场景** `["interaction-4d77b804c5d27153af0e3389321bc322fc5270d61e99ca1c10afe4c2656d22b7","read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation#ship"]` · `story` `order-from-quotation` `#/steps/3` · `implementation` `route.request.ef856da5-0362-5997-ba39-b1a54a6fdb70` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/post` · `acceptance` `["read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation#ship"]`
- **验收步骤** 执行 `requestRequestDelivery` → 观察 `client-obligation-d5b8eb0d38e19870fbd2ea989fb5932f49b468270d8c4e4fe740ae3c108fd6a5`
- **停止条件** `ef856da5-0362-5997-ba39-b1a54a6fdb70`
- **客户端义务** `client-obligation-d5b8eb0d38e19870fbd2ea989fb5932f49b468270d8c4e4fe740ae3c108fd6a5` · `7e478f09-9208-5ddf-92c7-d48551a25827` · `after-action` · `request` · `requestRequestDelivery` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23ship/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c--interaction-9638e56fd3af1c67e069048ec63f58d8171ac32e723118b5561d4403edc06d98"></a>

### requestRequestDelivery

采购方凭《货款支付回执》向供货方提交《商品交付申请》，请求交付已付款的商品。申请截止时间为7月8日 15:00（UTC）。

- **交互** `interaction-9638e56fd3af1c67e069048ec63f58d8171ac32e723118b5561d4403edc06d98`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#pay`
- **关联任务** [`implementation-task-ed938eb17f61ec6812405059740f89e0f0c65bcd9307cd752185138b6252312c`](tasks.md#implementation-task-ed938eb17f61ec6812405059740f89e0f0c65bcd9307cd752185138b6252312c) · [`implementation-task-25dcac7c2b50676500f83f2684510d0ec32d180e5e62112ba2b282987b22138c`](tasks.md#implementation-task-25dcac7c2b50676500f83f2684510d0ec32d180e5e62112ba2b282987b22138c) · [`implementation-task-7ff48fc691874a24cd6019c11a4c29a0ce227784133c2f30f4339152193b1ee5`](tasks.md#implementation-task-7ff48fc691874a24cd6019c11a4c29a0ce227784133c2f30f4339152193b1ee5)
- **关联操作** `requestRequestDelivery`
- **来源** `story` `direct-order` `#/steps/3` · `implementation` `route.request.ef856da5-0362-5997-ba39-b1a54a6fdb70` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/post` · `acceptance` `["direct-order__http__ship__route.request.ef856da5-0362-5997-ba39-b1a54a6fdb70__auth-unauthenticated","direct-order__http__ship__route.request.ef856da5-0362-5997-ba39-b1a54a6fdb70__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__ship__state-duplicate-singleton","direct-order__neg__ship__state-duplicate-singleton#reject"]`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70` · 来源 `service` · 详情读取 `route.read.ef856da5-0362-5997-ba39-b1a54a6fdb70`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.id` · 来源 `service` · 详情读取 `route.read.ef856da5-0362-5997-ba39-b1a54a6fdb70`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.started_at` · 来源 `service` · 详情读取 `route.read.ef856da5-0362-5997-ba39-b1a54a6fdb70`
- **结果** `accepted` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.expired_at` · 来源 `service` · 详情读取 `route.read.ef856da5-0362-5997-ba39-b1a54a6fdb70`
- **失败与恢复** `authorization` · `["direct-order__http__ship__route.request.ef856da5-0362-5997-ba39-b1a54a6fdb70__auth-unauthenticated","direct-order__http__ship__route.request.ef856da5-0362-5997-ba39-b1a54a6fdb70__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `conflict` · `["direct-order__neg__ship__state-duplicate-singleton","direct-order__neg__ship__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c--interaction-9638e56fd3af1c67e069048ec63f58d8171ac32e723118b5561d4403edc06d98--72f9878da9eb77aae7106b3fe2ac1cedeea5b3cbee418bfeb2d03d15ce3586ff"></a>

#### `direct-order` / `direct-order#ship`

- **故事步骤** `direct-order` · `ship`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestDelivery` · `POST /commodity-orders/{contractId}/delivery` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/post`
- **入口资格** 从 `direct-order#pay` 提供的当前关系 `ev:request-delivery` 进入
- **场景前置** `direct-order#pay`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-delivery`
- **详情读取** `readRequestDelivery` · `GET /delivery-requests/{deliveryRequestId}` · `#/paths/~1delivery-requests~1%7BdeliveryRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-08T15:00:00Z"` · `derived` · `$["id"]` = `"direct-order-ship"` · `service-id` · `$["started_at"]` = `"2026-07-05T15:00:00Z"` · `service-time`
- **HTTP 义务** `direct-order/direct-order%23ship/identity` · `direct-order/direct-order%23ship/json-equal/%24%5B%22expired_at%22%5D` · `direct-order/direct-order%23ship/json-equal/%24%5B%22id%22%5D` · `direct-order/direct-order%23ship/json-equal/%24%5B%22started_at%22%5D` · `direct-order/direct-order%23ship/link/curies` · `direct-order/direct-order%23ship/link/ev%3Aconfirm-delivery` · `direct-order/direct-order%23ship/link/ev%3Acontract` · `direct-order/direct-order%23ship/link/self` · `direct-order/direct-order%23ship/location` · `direct-order/direct-order%23ship/schema` · `direct-order/direct-order%23ship/status`
- **客户端验收场景** `["interaction-9638e56fd3af1c67e069048ec63f58d8171ac32e723118b5561d4403edc06d98","direct-order","direct-order#ship"]` · `story` `direct-order` `#/steps/3` · `implementation` `route.request.ef856da5-0362-5997-ba39-b1a54a6fdb70` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/post` · `acceptance` `["direct-order__http__ship__route.request.ef856da5-0362-5997-ba39-b1a54a6fdb70__auth-unauthenticated","direct-order__http__ship__route.request.ef856da5-0362-5997-ba39-b1a54a6fdb70__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__ship__state-duplicate-singleton","direct-order__neg__ship__state-duplicate-singleton#reject"]` · `acceptance` `["direct-order","direct-order#ship"]`
- **验收步骤** 执行 `requestRequestDelivery` → 观察 `client-obligation-6922e760b81315e60e71ef666dbb613436282b658330280c831f391159658b5f`
- **停止条件** `ef856da5-0362-5997-ba39-b1a54a6fdb70`
- **客户端义务** `client-obligation-6922e760b81315e60e71ef666dbb613436282b658330280c831f391159658b5f` · `7e478f09-9208-5ddf-92c7-d48551a25827` · `after-action` · `request` · `requestRequestDelivery` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `direct-order/direct-order%23ship/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c--interaction-9638e56fd3af1c67e069048ec63f58d8171ac32e723118b5561d4403edc06d98--69c441fd58bc1e529570367491ae1caf366cfba728c46122098a0fe50ae754b9"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `direct-order#ship`

- **故事步骤** `direct-order` · `ship`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestDelivery` · `POST /commodity-orders/{contractId}/delivery` · `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/post`
- **入口资格** 从 `direct-order#pay` 提供的当前关系 `ev:request-delivery` 进入
- **场景前置** `direct-order#pay`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-delivery`
- **详情读取** `readRequestDelivery` · `GET /delivery-requests/{deliveryRequestId}` · `#/paths/~1delivery-requests~1%7BdeliveryRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-08T15:00:00Z"` · `derived` · `$["id"]` = `"direct-order-ship"` · `service-id` · `$["started_at"]` = `"2026-07-05T15:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/direct-order%23ship/identity` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23ship/json-equal/%24%5B%22expired_at%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23ship/json-equal/%24%5B%22id%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23ship/json-equal/%24%5B%22started_at%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23ship/link/curies` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23ship/link/ev%3Aconfirm-delivery` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23ship/link/ev%3Acontract` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23ship/link/self` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23ship/location` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23ship/schema` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23ship/status`
- **客户端验收场景** `["interaction-9638e56fd3af1c67e069048ec63f58d8171ac32e723118b5561d4403edc06d98","read.context-commodity-order-6c9ecf5e9388","direct-order#ship"]` · `story` `direct-order` `#/steps/3` · `implementation` `route.request.ef856da5-0362-5997-ba39-b1a54a6fdb70` `#/paths/~1commodity-orders~1%7BcontractId%7D~1delivery/post` · `acceptance` `["direct-order__http__ship__route.request.ef856da5-0362-5997-ba39-b1a54a6fdb70__auth-unauthenticated","direct-order__http__ship__route.request.ef856da5-0362-5997-ba39-b1a54a6fdb70__auth-unauthenticated#check"]` · `acceptance` `["direct-order__neg__ship__state-duplicate-singleton","direct-order__neg__ship__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-commodity-order-6c9ecf5e9388","direct-order#ship"]`
- **验收步骤** 执行 `requestRequestDelivery` → 观察 `client-obligation-d16a2227c94059589c37795778f99f975f237afe6900085f232ca80bd8086933`
- **停止条件** `ef856da5-0362-5997-ba39-b1a54a6fdb70`
- **客户端义务** `client-obligation-d16a2227c94059589c37795778f99f975f237afe6900085f232ca80bd8086933` · `7e478f09-9208-5ddf-92c7-d48551a25827` · `after-action` · `request` · `requestRequestDelivery` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-commodity-order-6c9ecf5e9388/direct-order%23ship/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d"></a>

## 签署商品订单合同，双方权责自此成立

能力卡 [`cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d`](slices/cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d.json)

<a id="cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d--interaction-c3793baa8b8b4ad5ba485264e3da4bc8f9bcc53e08f17502ae4daaac74a8bc33"></a>

### sign-from-proposal.quotationContractCommodityOrder

询价方在采购磋商渠道接受报价方的《商品报价单》，签署《商品订单合同》，订购12件货号为 cotton-01 的商品。合同单价为12.50元，合计150元。

- **交互** `interaction-c3793baa8b8b4ad5ba485264e3da4bc8f9bcc53e08f17502ae4daaac74a8bc33`
- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **业务前置** `order-from-quotation-procurement-negotiation#quote` · `order-from-quotation#sign#discover`
- **关联任务** [`implementation-task-22479d540b49dc140934e82034c469f50176489772baeba41efc2db3e320d6c5`](tasks.md#implementation-task-22479d540b49dc140934e82034c469f50176489772baeba41efc2db3e320d6c5) · [`implementation-task-b89a82d06543c6a96d01afc7c86a08ab75254b45937c04e4d2fb0d747796ba8e`](tasks.md#implementation-task-b89a82d06543c6a96d01afc7c86a08ab75254b45937c04e4d2fb0d747796ba8e) · [`implementation-task-f433ea4b47b5225fdd47d698fa1aa59e9a4cfcda706fe4e4d938cec3b201c5ab`](tasks.md#implementation-task-f433ea4b47b5225fdd47d698fa1aa59e9a4cfcda706fe4e4d938cec3b201c5ab)
- **关联操作** `sign-from-proposal.quotationContractCommodityOrder`
- **来源** `story` `order-from-quotation` `#/steps/0` · `implementation` `route.sign-from-96dffcf3-4679-57fa-b68e-fb7b80619f3d.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation~1commodity-orders/post` · `acceptance` `["order-from-quotation__http__sign__route.sign-from-96dffcf3-4679-57fa-b68e-fb7b80619f3d.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated","order-from-quotation__http__sign__route.sign-from-96dffcf3-4679-57fa-b68e-fb7b80619f3d.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated#check"]` · `acceptance` `["order-from-quotation__neg__sign__input-missing-required-quantity","order-from-quotation__neg__sign__input-missing-required-quantity#reject"]`
- **输入责任** `sku` · `user` · `id` · 可写 · 必填
- **输入责任** `quantity` · `user` · `int` · 可写 · 必填
- **输入责任** `unit_price_minor` · `user` · `int` · 可写 · 必填
- **输入责任** `total_amount_minor` · `service` · `int` · 禁填 · 选填 · derived
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · 来源 `service` · 详情读取 `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · 来源 `service` · 详情读取 `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · 来源 `service` · 详情读取 `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · 来源 `service` · 详情读取 `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · 来源 `service` · 详情读取 `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · 来源 `service` · 详情读取 `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor` · 来源 `service` · 详情读取 `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **失败与恢复** `authorization` · `["order-from-quotation__http__sign__route.sign-from-96dffcf3-4679-57fa-b68e-fb7b80619f3d.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated","order-from-quotation__http__sign__route.sign-from-96dffcf3-4679-57fa-b68e-fb7b80619f3d.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `field` · `["order-from-quotation__neg__sign__input-missing-required-quantity","order-from-quotation__neg__sign__input-missing-required-quantity#reject"]` · input.missing\_required · 字段 `/quantity` · 停止当前操作

<a id="cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d--interaction-c3793baa8b8b4ad5ba485264e3da4bc8f9bcc53e08f17502ae4daaac74a8bc33--24adfa4fdda45e8047f74336f73619cec64c540aabab9d45c37a6ba98977319c"></a>

#### `order-from-quotation` / `order-from-quotation#sign`

- **故事步骤** `order-from-quotation` · `sign`
- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `sign-from-proposal.quotationContractCommodityOrder` · `POST /inquiries/{inquiryId}/quotation/commodity-orders` · `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation~1commodity-orders/post`
- **入口资格** 从 `order-from-quotation#sign#discover` 提供的当前关系 `ev:sign-commodity-order` 进入
- **场景前置** `order-from-quotation-procurement-negotiation#quote` · `order-from-quotation#sign#discover`
- **资源绑定** `inquiryId` 来自 `capture_1_0`
- **用例请求值** `quantity` = `12` · `sku` = `"cotton-01"` · `unit_price_minor` = `1250`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposal`
- **响应中不可用的关系** `ev:request-delivery` · `ev:request-invoice` · `ev:request-payment`
- **详情读取** `readContractCommodityOrder` · `GET /commodity-orders/{contractId}` · `#/paths/~1commodity-orders~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["id"]` = `"order-from-quotation-sign"` · `service-id` · `$["quantity"]` = `12` · `caller` · `$["signed_at"]` = `"2026-07-02T12:00:00Z"` · `service-time` · `$["sku"]` = `"cotton-01"` · `caller` · `$["total_amount_minor"]` = `15000` · `derived` · `$["unit_price_minor"]` = `1250` · `caller`
- **服务端计算** `total_amount_minor` 订单总价 = 12 × 1250 = 15000（`rule.order-total`）
- **HTTP 义务** `order-from-quotation/order-from-quotation%23sign/identity` · `order-from-quotation/order-from-quotation%23sign/json-equal/%24%5B%22id%22%5D` · `order-from-quotation/order-from-quotation%23sign/json-equal/%24%5B%22quantity%22%5D` · `order-from-quotation/order-from-quotation%23sign/json-equal/%24%5B%22signed_at%22%5D` · `order-from-quotation/order-from-quotation%23sign/json-equal/%24%5B%22sku%22%5D` · `order-from-quotation/order-from-quotation%23sign/json-equal/%24%5B%22total_amount_minor%22%5D` · `order-from-quotation/order-from-quotation%23sign/json-equal/%24%5B%22unit_price_minor%22%5D` · `order-from-quotation/order-from-quotation%23sign/link/collection` · `order-from-quotation/order-from-quotation%23sign/link/curies` · `order-from-quotation/order-from-quotation%23sign/link/ev%3Aproposal` · `order-from-quotation/order-from-quotation%23sign/link/ev%3Arequest-delivery` · `order-from-quotation/order-from-quotation%23sign/link/ev%3Arequest-invoice` · `order-from-quotation/order-from-quotation%23sign/link/ev%3Arequest-payment` · `order-from-quotation/order-from-quotation%23sign/link/self` · `order-from-quotation/order-from-quotation%23sign/location` · `order-from-quotation/order-from-quotation%23sign/schema` · `order-from-quotation/order-from-quotation%23sign/status`
- **客户端验收场景** `["interaction-c3793baa8b8b4ad5ba485264e3da4bc8f9bcc53e08f17502ae4daaac74a8bc33","order-from-quotation","order-from-quotation#sign"]` · `story` `order-from-quotation` `#/steps/0` · `implementation` `route.sign-from-96dffcf3-4679-57fa-b68e-fb7b80619f3d.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation~1commodity-orders/post` · `acceptance` `["order-from-quotation__http__sign__route.sign-from-96dffcf3-4679-57fa-b68e-fb7b80619f3d.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated","order-from-quotation__http__sign__route.sign-from-96dffcf3-4679-57fa-b68e-fb7b80619f3d.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated#check"]` · `acceptance` `["order-from-quotation__neg__sign__input-missing-required-quantity","order-from-quotation__neg__sign__input-missing-required-quantity#reject"]` · `acceptance` `["order-from-quotation","order-from-quotation#sign"]`
- **验收步骤** 提供 `quantity` → 提供 `sku` → 提供 `unit_price_minor` → 执行 `sign-from-proposal.quotationContractCommodityOrder` → 观察 `client-obligation-3ee3565c36512a8dd02455f78f72f63586e327e5211d3a6c22a250ca157d8748`
- **停止条件** `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **客户端义务** `client-obligation-3ee3565c36512a8dd02455f78f72f63586e327e5211d3a6c22a250ca157d8748` · `afcb98fa-15d1-5ab4-9b33-78b41085755d` · `after-action` · `request` · `sign-from-proposal.quotationContractCommodityOrder` · `real-client` · 预期 `{"fields":{"quantity":12,"sku":"cotton-01","unit_price_minor":1250},"forbidden":["id","signed_at","total_amount_minor"]}` · 来源 HTTP 义务 `order-from-quotation/order-from-quotation%23sign/status`
- **待确认** `id`、`quantity`、`signed_at`、`sku`、`total_amount_minor`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d--interaction-c3793baa8b8b4ad5ba485264e3da4bc8f9bcc53e08f17502ae4daaac74a8bc33--5bd79487a1be047a6c97fc75cf1dbd5d4b348236073474b5ac1defe5dfe7f9c3"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation#sign`

- **故事步骤** `order-from-quotation` · `sign`
- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `sign-from-proposal.quotationContractCommodityOrder` · `POST /inquiries/{inquiryId}/quotation/commodity-orders` · `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation~1commodity-orders/post`
- **入口资格** 从 `order-from-quotation#sign#discover` 提供的当前关系 `ev:sign-commodity-order` 进入
- **场景前置** `order-from-quotation-procurement-negotiation#quote` · `order-from-quotation#sign#discover`
- **资源绑定** `inquiryId` 来自 `order-from-quotation_capture_1_0`
- **用例请求值** `quantity` = `12` · `sku` = `"cotton-01"` · `unit_price_minor` = `1250`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposal`
- **响应中不可用的关系** `ev:request-delivery` · `ev:request-invoice` · `ev:request-payment`
- **详情读取** `readContractCommodityOrder` · `GET /commodity-orders/{contractId}` · `#/paths/~1commodity-orders~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["id"]` = `"order-from-quotation-sign"` · `service-id` · `$["quantity"]` = `12` · `caller` · `$["signed_at"]` = `"2026-07-02T12:00:00Z"` · `service-time` · `$["sku"]` = `"cotton-01"` · `caller` · `$["total_amount_minor"]` = `15000` · `derived` · `$["unit_price_minor"]` = `1250` · `caller`
- **服务端计算** `total_amount_minor` 订单总价 = 12 × 1250 = 15000（`rule.order-total`）
- **HTTP 义务** `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/identity` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/json-equal/%24%5B%22id%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/json-equal/%24%5B%22quantity%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/json-equal/%24%5B%22signed_at%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/json-equal/%24%5B%22sku%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/json-equal/%24%5B%22total_amount_minor%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/link/collection` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/link/curies` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/link/ev%3Aproposal` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/link/ev%3Arequest-delivery` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/link/ev%3Arequest-invoice` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/link/ev%3Arequest-payment` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/link/self` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/location` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/schema` · `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/status`
- **客户端验收场景** `["interaction-c3793baa8b8b4ad5ba485264e3da4bc8f9bcc53e08f17502ae4daaac74a8bc33","read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation#sign"]` · `story` `order-from-quotation` `#/steps/0` · `implementation` `route.sign-from-96dffcf3-4679-57fa-b68e-fb7b80619f3d.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` `#/paths/~1inquiries~1%7BinquiryId%7D~1quotation~1commodity-orders/post` · `acceptance` `["order-from-quotation__http__sign__route.sign-from-96dffcf3-4679-57fa-b68e-fb7b80619f3d.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated","order-from-quotation__http__sign__route.sign-from-96dffcf3-4679-57fa-b68e-fb7b80619f3d.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated#check"]` · `acceptance` `["order-from-quotation__neg__sign__input-missing-required-quantity","order-from-quotation__neg__sign__input-missing-required-quantity#reject"]` · `acceptance` `["read.context-procurement-negotiation-459f1e9bae1c","order-from-quotation#sign"]`
- **验收步骤** 提供 `quantity` → 提供 `sku` → 提供 `unit_price_minor` → 执行 `sign-from-proposal.quotationContractCommodityOrder` → 观察 `client-obligation-0667d345c55ceda4191ed2bdb7e438980dd650baa8d878fe0214d44ff961a79e`
- **停止条件** `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **客户端义务** `client-obligation-0667d345c55ceda4191ed2bdb7e438980dd650baa8d878fe0214d44ff961a79e` · `afcb98fa-15d1-5ab4-9b33-78b41085755d` · `after-action` · `request` · `sign-from-proposal.quotationContractCommodityOrder` · `real-client` · 预期 `{"fields":{"quantity":12,"sku":"cotton-01","unit_price_minor":1250},"forbidden":["id","signed_at","total_amount_minor"]}` · 来源 HTTP 义务 `read.context-procurement-negotiation-459f1e9bae1c/order-from-quotation%23sign/status`
- **待确认** `id`、`quantity`、`signed_at`、`sku`、`total_amount_minor`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d--interaction-d8166b50035114da9bda9203bc22b159cf8f1cb4a6bcb30c9ab8bac4f0f81675"></a>

### signContractCommodityOrder

采购方与供货方签署《商品订单合同》，直接订购3件货号为 cotton-01 的商品。合同单价为15元，合计45元。

- **交互** `interaction-d8166b50035114da9bda9203bc22b159cf8f1cb4a6bcb30c9ab8bac4f0f81675`
- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **关联任务** [`implementation-task-22479d540b49dc140934e82034c469f50176489772baeba41efc2db3e320d6c5`](tasks.md#implementation-task-22479d540b49dc140934e82034c469f50176489772baeba41efc2db3e320d6c5) · [`implementation-task-b89a82d06543c6a96d01afc7c86a08ab75254b45937c04e4d2fb0d747796ba8e`](tasks.md#implementation-task-b89a82d06543c6a96d01afc7c86a08ab75254b45937c04e4d2fb0d747796ba8e) · [`implementation-task-f433ea4b47b5225fdd47d698fa1aa59e9a4cfcda706fe4e4d938cec3b201c5ab`](tasks.md#implementation-task-f433ea4b47b5225fdd47d698fa1aa59e9a4cfcda706fe4e4d938cec3b201c5ab)
- **关联操作** `signContractCommodityOrder`
- **来源** `story` `direct-order` `#/steps/0` · `implementation` `route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` `#/paths/~1commodity-orders/post` · `acceptance` `["direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated","direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated#check"]` · `acceptance` `["direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__idempotency-conflict","direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__idempotency-conflict#check"]` · `acceptance` `["direct-order__neg__sign__input-missing-required-quantity","direct-order__neg__sign__input-missing-required-quantity#reject"]`
- **输入责任** `sku` · `user` · `id` · 可写 · 必填
- **输入责任** `quantity` · `user` · `int` · 可写 · 必填
- **输入责任** `unit_price_minor` · `user` · `int` · 可写 · 必填
- **输入责任** `total_amount_minor` · `service` · `int` · 禁填 · 选填 · derived
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · 来源 `service` · 详情读取 `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · 来源 `service` · 详情读取 `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · 来源 `service` · 详情读取 `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · 来源 `service` · 详情读取 `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · 来源 `service` · 详情读取 `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · 来源 `service` · 详情读取 `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **结果** `accepted` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor` · 来源 `service` · 详情读取 `route.read.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **失败与恢复** `authorization` · `["direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated","direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `operation` · `["direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__idempotency-conflict","direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__idempotency-conflict#check"]` · idempotency.conflict · 停止当前操作
- **失败与恢复** `field` · `["direct-order__neg__sign__input-missing-required-quantity","direct-order__neg__sign__input-missing-required-quantity#reject"]` · input.missing\_required · 字段 `/quantity` · 停止当前操作

<a id="cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d--interaction-d8166b50035114da9bda9203bc22b159cf8f1cb4a6bcb30c9ab8bac4f0f81675--88e09fe8279bc0a85d2cde9aa71a76165d0067b4cc0446ef3992b3f77266679a"></a>

#### `direct-order` / `direct-order#sign`

- **故事步骤** `direct-order` · `sign`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `signContractCommodityOrder` · `POST /commodity-orders` · `#/paths/~1commodity-orders/post`
- **用例请求值** `quantity` = `3` · `sku` = `"cotton-01"` · `unit_price_minor` = `1500`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:request-delivery` · `ev:request-invoice`
- **响应中不可用的关系** `ev:request-payment`
- **详情读取** `readContractCommodityOrder` · `GET /commodity-orders/{contractId}` · `#/paths/~1commodity-orders~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["id"]` = `"direct-order-sign"` · `service-id` · `$["quantity"]` = `3` · `caller` · `$["signed_at"]` = `"2026-07-05T12:00:00Z"` · `service-time` · `$["sku"]` = `"cotton-01"` · `caller` · `$["total_amount_minor"]` = `4500` · `derived` · `$["unit_price_minor"]` = `1500` · `caller`
- **服务端计算** `total_amount_minor` 订单总价 = 3 × 1500 = 4500（`rule.order-total`）
- **HTTP 义务** `direct-order/direct-order%23sign/identity` · `direct-order/direct-order%23sign/json-equal/%24%5B%22id%22%5D` · `direct-order/direct-order%23sign/json-equal/%24%5B%22quantity%22%5D` · `direct-order/direct-order%23sign/json-equal/%24%5B%22signed_at%22%5D` · `direct-order/direct-order%23sign/json-equal/%24%5B%22sku%22%5D` · `direct-order/direct-order%23sign/json-equal/%24%5B%22total_amount_minor%22%5D` · `direct-order/direct-order%23sign/json-equal/%24%5B%22unit_price_minor%22%5D` · `direct-order/direct-order%23sign/link/collection` · `direct-order/direct-order%23sign/link/curies` · `direct-order/direct-order%23sign/link/ev%3Arequest-delivery` · `direct-order/direct-order%23sign/link/ev%3Arequest-invoice` · `direct-order/direct-order%23sign/link/ev%3Arequest-payment` · `direct-order/direct-order%23sign/link/self` · `direct-order/direct-order%23sign/location` · `direct-order/direct-order%23sign/schema` · `direct-order/direct-order%23sign/status`
- **客户端验收场景** `["interaction-d8166b50035114da9bda9203bc22b159cf8f1cb4a6bcb30c9ab8bac4f0f81675","direct-order","direct-order#sign"]` · `story` `direct-order` `#/steps/0` · `implementation` `route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` `#/paths/~1commodity-orders/post` · `acceptance` `["direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated","direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated#check"]` · `acceptance` `["direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__idempotency-conflict","direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__idempotency-conflict#check"]` · `acceptance` `["direct-order__neg__sign__input-missing-required-quantity","direct-order__neg__sign__input-missing-required-quantity#reject"]` · `acceptance` `["direct-order","direct-order#sign"]`
- **验收步骤** 提供 `quantity` → 提供 `sku` → 提供 `unit_price_minor` → 执行 `signContractCommodityOrder` → 观察 `client-obligation-f7aa0b0be7860b6b7d0751913bbe3c25cb82a157695a23e307fb295163cb5108`
- **停止条件** `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **客户端义务** `client-obligation-f7aa0b0be7860b6b7d0751913bbe3c25cb82a157695a23e307fb295163cb5108` · `7e478f09-9208-5ddf-92c7-d48551a25827` · `after-action` · `request` · `signContractCommodityOrder` · `real-client` · 预期 `{"fields":{"quantity":3,"sku":"cotton-01","unit_price_minor":1500},"forbidden":["id","signed_at","total_amount_minor"]}` · 来源 HTTP 义务 `direct-order/direct-order%23sign/status`
- **待确认** `id`、`quantity`、`signed_at`、`sku`、`total_amount_minor`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d--interaction-d8166b50035114da9bda9203bc22b159cf8f1cb4a6bcb30c9ab8bac4f0f81675--58ca33f798b98d918195ff6364e2bb35364d0e5174c6a9d1654f5a16117c462c"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `direct-order#sign`

- **故事步骤** `direct-order` · `sign`
- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `signContractCommodityOrder` · `POST /commodity-orders` · `#/paths/~1commodity-orders/post`
- **用例请求值** `quantity` = `3` · `sku` = `"cotton-01"` · `unit_price_minor` = `1500`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:request-delivery` · `ev:request-invoice`
- **响应中不可用的关系** `ev:request-payment`
- **详情读取** `readContractCommodityOrder` · `GET /commodity-orders/{contractId}` · `#/paths/~1commodity-orders~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["id"]` = `"direct-order-sign"` · `service-id` · `$["quantity"]` = `3` · `caller` · `$["signed_at"]` = `"2026-07-05T12:00:00Z"` · `service-time` · `$["sku"]` = `"cotton-01"` · `caller` · `$["total_amount_minor"]` = `4500` · `derived` · `$["unit_price_minor"]` = `1500` · `caller`
- **服务端计算** `total_amount_minor` 订单总价 = 3 × 1500 = 4500（`rule.order-total`）
- **HTTP 义务** `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/identity` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/json-equal/%24%5B%22id%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/json-equal/%24%5B%22quantity%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/json-equal/%24%5B%22signed_at%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/json-equal/%24%5B%22sku%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/json-equal/%24%5B%22total_amount_minor%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/link/collection` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/link/curies` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/link/ev%3Arequest-delivery` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/link/ev%3Arequest-invoice` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/link/ev%3Arequest-payment` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/link/self` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/location` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/schema` · `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/status`
- **客户端验收场景** `["interaction-d8166b50035114da9bda9203bc22b159cf8f1cb4a6bcb30c9ab8bac4f0f81675","read.context-commodity-order-6c9ecf5e9388","direct-order#sign"]` · `story` `direct-order` `#/steps/0` · `implementation` `route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` `#/paths/~1commodity-orders/post` · `acceptance` `["direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated","direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__auth-unauthenticated#check"]` · `acceptance` `["direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__idempotency-conflict","direct-order__http__sign__route.sign.58bdffd7-04fb-5037-9f60-d1ae62f1a4d5__idempotency-conflict#check"]` · `acceptance` `["direct-order__neg__sign__input-missing-required-quantity","direct-order__neg__sign__input-missing-required-quantity#reject"]` · `acceptance` `["read.context-commodity-order-6c9ecf5e9388","direct-order#sign"]`
- **验收步骤** 提供 `quantity` → 提供 `sku` → 提供 `unit_price_minor` → 执行 `signContractCommodityOrder` → 观察 `client-obligation-20ac2618cfab85527c97dd8572c60f16b32dc5a2f0251c8b26248c45291f1bda`
- **停止条件** `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5`
- **客户端义务** `client-obligation-20ac2618cfab85527c97dd8572c60f16b32dc5a2f0251c8b26248c45291f1bda` · `7e478f09-9208-5ddf-92c7-d48551a25827` · `after-action` · `request` · `signContractCommodityOrder` · `real-client` · 预期 `{"fields":{"quantity":3,"sku":"cotton-01","unit_price_minor":1500},"forbidden":["id","signed_at","total_amount_minor"]}` · 来源 HTTP 义务 `read.context-commodity-order-6c9ecf5e9388/direct-order%23sign/status`
- **待确认** `id`、`quantity`、`signed_at`、`sku`、`total_amount_minor`、`unit_price_minor` 的界面展示要求尚未声明。

## 待确认与未编译

- `unsupported` Service discovery has no separate domain implementation.（`api.root`、`getApiRoot`）
- `missing-observation` No authored client observation for listContractCommodityOrder.（`cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c`、`interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-1"]`、`["interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-1"]`）
- `missing-observation` No authored client observation for listContractCommodityOrder.（`cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c`、`interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-2"]`、`["interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-2"]`）
- `missing-observation` No authored client observation for listRfpInquiry.（`cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b`、`interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-2"]`、`["interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-2"]`）
- `missing-observation` No authored client observation for listRfpInquiry.（`cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b`、`interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-1"]`、`["interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-1"]`）
- `missing-observation` No authored client observation for readRequestPayment.（`cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f`、`interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-28"]`、`["interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-28"]`）
- `missing-observation` No authored client observation for readRequestPayment.（`cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f`、`interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-27"]`、`["interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-27"]`）
- `missing-observation` No authored client observation for readContractCommodityOrder.（`cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be`、`interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-22"]`、`["interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-22"]`）
- `missing-observation` No authored client observation for readContractCommodityOrder.（`cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be`、`interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-21"]`、`["interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-21"]`）
- `missing-observation` No authored client observation for readRequestInvoice.（`cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59`、`interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-25"]`、`["interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-25"]`）
- `missing-observation` No authored client observation for readRequestInvoice.（`cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59`、`interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-26"]`、`["interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-26"]`）
- `missing-observation` No authored client observation for readProposalQuotation.（`cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf`、`interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-5"]`、`["interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-5"]`）
- `missing-observation` No authored client observation for readProposalQuotation.（`cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf`、`interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-6"]`、`["interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-6"]`）
- `missing-observation` No authored client observation for readConfirmationPayment.（`cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136`、`interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-19"]`、`["interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-19"]`）
- `missing-observation` No authored client observation for readConfirmationPayment.（`cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136`、`interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-20"]`、`["interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-20"]`）
- `missing-observation` No authored client observation for readRfpInquiry.（`cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d`、`interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-7"]`、`["interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-7"]`）
- `missing-observation` No authored client observation for readRfpInquiry.（`cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d`、`interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-8"]`、`["interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-8"]`）
- `missing-observation` No authored client observation for readRequestDelivery.（`cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd`、`interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-23"]`、`["interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-23"]`）
- `missing-observation` No authored client observation for readRequestDelivery.（`cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd`、`interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-24"]`、`["interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-24"]`）
- `missing-observation` No authored client observation for readConfirmationDelivery.（`cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73`、`interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-16"]`、`["interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-16"]`）
- `missing-observation` No authored client observation for readConfirmationDelivery.（`cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73`、`interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-15"]`、`["interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-15"]`）
- `missing-observation` No authored client observation for readConfirmationInvoice.（`cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d`、`interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-18"]`、`["interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-18"]`）
- `missing-observation` No authored client observation for readConfirmationInvoice.（`cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d`、`interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-17"]`、`["interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-17"]`）
- `missing-observation` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200`、`interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-14"]`、`["interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-14"]`）
- `missing-observation` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200`、`interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-13"]`、`["interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-13"]`）
- `missing-observation` No authored client observation for read-from-contract.commodity-orderRequestPayment.（`cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0`、`interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-8"]`、`["interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-8"]`）
- `missing-observation` No authored client observation for read-from-contract.commodity-orderRequestPayment.（`cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0`、`interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-7"]`、`["interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-7"]`）
- `missing-observation` No authored client observation for read-from-contract.commodity-orderRequestDelivery.（`cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c`、`interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-3"]`、`["interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-3"]`）
- `missing-observation` No authored client observation for read-from-contract.commodity-orderRequestDelivery.（`cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c`、`interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-4"]`、`["interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-4"]`）
- `missing-observation` No authored client observation for read-from-contract.commodity-orderRequestInvoice.（`cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1`、`interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-5"]`、`["interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-5"]`）
- `missing-observation` No authored client observation for read-from-contract.commodity-orderRequestInvoice.（`cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1`、`interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-6"]`、`["interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-6"]`）
- `missing-observation` No authored client observation for read-from-request.invoiceConfirmationInvoice.（`cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a`、`interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-12"]`、`["interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-12"]`）
- `missing-observation` No authored client observation for read-from-request.invoiceConfirmationInvoice.（`cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a`、`interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-11"]`、`["interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-11"]`）
- `missing-observation` No authored client observation for read-from-proposal.quotationContractCommodityOrder.（`cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484`、`interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1`、`["read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-2"]`、`["interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1","read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-2"]`）
- `missing-observation` No authored client observation for read-from-proposal.quotationContractCommodityOrder.（`cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484`、`interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff`、`["read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-1"]`、`["interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff","read.context-procurement-negotiation-459f1e9bae1c","read.context-procurement-negotiation-459f1e9bae1c#get-1"]`）
- `missing-observation` No authored client observation for read-from-rfp.inquiryProposalQuotation.（`cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39`、`interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-3"]`、`["interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-3"]`）
- `missing-observation` No authored client observation for read-from-rfp.inquiryProposalQuotation.（`cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39`、`interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836`、`["read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-4"]`、`["interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836","read.context-procurement-negotiation-6d284460912e","read.context-procurement-negotiation-6d284460912e#get-4"]`）
- `missing-observation` No authored client observation for read-from-request.deliveryConfirmationDelivery.（`cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a`、`interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-10"]`、`["interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-10"]`）
- `missing-observation` No authored client observation for read-from-request.deliveryConfirmationDelivery.（`cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a`、`interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c`、`["read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-9"]`、`["interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c","read.context-commodity-order-6c9ecf5e9388","read.context-commodity-order-6c9ecf5e9388#get-9"]`）
