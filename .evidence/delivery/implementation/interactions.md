# 业务调用说明

[研发任务](tasks.md) · [实现计划](plan.json) · [HTTP 验收计划](../../acceptance/evidence-acceptance.json)

<a id="cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c"></a>

## [商品订单合同列表](slices/cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c.json)

<a id="cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c--interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d"></a>

### 商品订单合同列表

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-7efb8c7134b5c315b47a5f1080591f229075a733da1caeb5955c467fa580f632) · [前端对接](tasks.md#implementation-task-7f1b37b92641f9329af07e2d420fe34ffa82cbd6dad912da115d9ce95117ee53) · [HTTP 验收](tasks.md#implementation-task-84a61b58140b49f25b135546928a4d1fac470cd007d0531b63ea805d942abf8c)
- **成功结果** `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor`

<a id="cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c--interaction-25290702083bc4192b7ce4a84af349ad2d6ae1eb640b590394bce048e559bc8d--b5167381f6a6c2c125969518c8c7fde4cb738f3ec2957248ea9cc141a0f08b5d"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-1`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `listContractCommodityOrder` · `GET /commodity-orders`
- **场景前置** `direct-order#sign`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c--interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7"></a>

### 商品订单合同列表

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-7efb8c7134b5c315b47a5f1080591f229075a733da1caeb5955c467fa580f632) · [前端对接](tasks.md#implementation-task-7f1b37b92641f9329af07e2d420fe34ffa82cbd6dad912da115d9ce95117ee53) · [HTTP 验收](tasks.md#implementation-task-84a61b58140b49f25b135546928a4d1fac470cd007d0531b63ea805d942abf8c)
- **成功结果** `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor`

<a id="cap-read-route-list-58bdffd7-04fb-5037-9f60--b029e179e7c4cb195654ab3304f66cef461cbbcce85ed59d502a327f85ec910c--interaction-2bcd716872d8250106917662014e26998d2c2842532ff7be280196ee01b5c7d7--9bdbee7628c4de755f95acc649c67470012dac8ab4a35499762aeaecad9b7982"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-2`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `listContractCommodityOrder` · `GET /commodity-orders`
- **场景前置** `direct-order#sign`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b"></a>

## [商品询价书列表](slices/cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b.json)

<a id="cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b--interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb"></a>

### 商品询价书列表

- **角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **业务前置** `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [服务端](tasks.md#implementation-task-9c8d0a4ec99d5b29ca0fc353dbef86de4ddfb47e5f0b901ba8c2635668be4542) · [前端对接](tasks.md#implementation-task-6ac0f97db9393ee150b96698c4c2afea24fd26edcc89a32d8c98e5548bd3147c) · [HTTP 验收](tasks.md#implementation-task-20fe39e7b8d19b1830fd50ac9a4e93f1ea34d93f9ac8cbf7972cbdddc5df7f8b)
- **成功结果** `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.id` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.started_at` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.expired_at` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.quantity` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku_id`

<a id="cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b--interaction-75e01b909aee7c978d5507ce1d00d45e7102922f87607d7dc4ca4db802e8a9bb--47f3e42829e3c1763b0edfe4b4947c59a896f52341213af647304fa7a5afa742"></a>

#### `read.context-procurement-negotiation-6d284460912e#get-2`

- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `listRfpInquiry` · `GET /inquiries`
- **场景前置** `order-from-quotation-procurement-negotiation#inquire`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b--interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e"></a>

### 商品询价书列表

- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **业务前置** `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [服务端](tasks.md#implementation-task-9c8d0a4ec99d5b29ca0fc353dbef86de4ddfb47e5f0b901ba8c2635668be4542) · [前端对接](tasks.md#implementation-task-6ac0f97db9393ee150b96698c4c2afea24fd26edcc89a32d8c98e5548bd3147c) · [HTTP 验收](tasks.md#implementation-task-20fe39e7b8d19b1830fd50ac9a4e93f1ea34d93f9ac8cbf7972cbdddc5df7f8b)
- **成功结果** `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.id` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.started_at` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.expired_at` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.quantity` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku_id`

<a id="cap-read-route-list-c63aa53d-78a7-5476-b9f8--fdd0af3927134462d17e2ed6627dafefbb9bac5acd67fb9d51be1ac69386554b--interaction-8dde78dfef074d0482a4348b1108a65a8bb580509078033f6f24dbe4f75c106e--bcbdaebb7103fd4fd8da009d9ae1654076b70164cdf202bd11f1ba2c83569b36"></a>

#### `read.context-procurement-negotiation-6d284460912e#get-1`

- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `listRfpInquiry` · `GET /inquiries`
- **场景前置** `order-from-quotation-procurement-negotiation#inquire`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f"></a>

## [读取资源详情](slices/cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f.json)

<a id="cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f--interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465"></a>

### 读取资源详情

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#bill`
- **关联任务** [服务端](tasks.md#implementation-task-42ec05b1701a32f6443f6ac50d960413fa63e1780f923eb03fb801b82d8894c6) · [前端对接](tasks.md#implementation-task-eedfdde9528935cd742fa2aaeafc5ddfebac231db74791c5e75f2c0cf1e4ab37) · [HTTP 验收](tasks.md#implementation-task-b81e4fc2daa2b4c9b9933e58777bd21ca12bd457088e38ec1f1505887fe1ec97)
- **成功结果** `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.id` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.started_at` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.expired_at`

<a id="cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f--interaction-3b486f02dbc248f8717ee0168c06780dbe40127b03124f9cdb686f09e5492465--308ec5d77b55bef4c605b554ada575c33d34a5523b3d5e6bd1f7c9167b280c7d"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-28`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}`
- **场景前置** `direct-order#bill`
- **资源绑定** `paymentRequestId` 来自 `direct-order_capture_3_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f--interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b"></a>

### 读取资源详情

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#bill`
- **关联任务** [服务端](tasks.md#implementation-task-42ec05b1701a32f6443f6ac50d960413fa63e1780f923eb03fb801b82d8894c6) · [前端对接](tasks.md#implementation-task-eedfdde9528935cd742fa2aaeafc5ddfebac231db74791c5e75f2c0cf1e4ab37) · [HTTP 验收](tasks.md#implementation-task-b81e4fc2daa2b4c9b9933e58777bd21ca12bd457088e38ec1f1505887fe1ec97)
- **成功结果** `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.id` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.started_at` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.expired_at`

<a id="cap-read-route-read-50acae6b-003e-5c2e-9fc6--1e439c9c2789066cd4e9be611ea389b8b54a79c41167ae6dd13f329067f1a07f--interaction-c45d45e2e57ac95463b410a1b3f76474853c0e96e4e20bf4cce553c7f036f72b--133e5993c867247152376d9ad9d9c6e8bf703719946a749654142cd2b001f990"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-27`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}`
- **场景前置** `direct-order#bill`
- **资源绑定** `paymentRequestId` 来自 `direct-order_capture_3_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be"></a>

## [读取资源详情](slices/cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be.json)

<a id="cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be--interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3"></a>

### 读取资源详情

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-36632e6fbdc5057e912e274f984f388b36f9bc9f993ba467748c45910ac6758e) · [前端对接](tasks.md#implementation-task-89c3c7c89180afe7b626614c23427952430191cfb9282bcc6d6d4ca265f858dc) · [HTTP 验收](tasks.md#implementation-task-f2d79e6070ad337b93595347a43266da6b2adc17980d16144c462cf76547bab9)
- **成功结果** `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor`

<a id="cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be--interaction-14c05f91e4491fb1dc06c7321325e17e2f806dddc8f2e9d48bc5d6d26d7a6ad3--f9657aca01f3b7fbcf5ba95cca238787a836ddf627965ded9862d498475c888f"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-22`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `readContractCommodityOrder` · `GET /commodity-orders/{contractId}`
- **场景前置** `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be--interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2"></a>

### 读取资源详情

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-36632e6fbdc5057e912e274f984f388b36f9bc9f993ba467748c45910ac6758e) · [前端对接](tasks.md#implementation-task-89c3c7c89180afe7b626614c23427952430191cfb9282bcc6d6d4ca265f858dc) · [HTTP 验收](tasks.md#implementation-task-f2d79e6070ad337b93595347a43266da6b2adc17980d16144c462cf76547bab9)
- **成功结果** `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor`

<a id="cap-read-route-read-58bdffd7-04fb-5037-9f60--824a5474a2ffdcfb22da5358beebdca3c2bf2e5b07c2bf57f2c79079a2ab96be--interaction-f606f4026721aee0b5cb3b442a1c38f6211601aee941dfee934529615251a4d2--9e6e71dc2a02b983f29cfc05bd0ade5bad6474a479ef3cc49cdb4016ed9099fa"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-21`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `readContractCommodityOrder` · `GET /commodity-orders/{contractId}`
- **场景前置** `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59"></a>

## [读取资源详情](slices/cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59.json)

<a id="cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59--interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96"></a>

### 读取资源详情

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#invoice`
- **关联任务** [服务端](tasks.md#implementation-task-35363dfbb8cf703e4e078b2d9b837d27bdffbf225a5b6d04947243fce3e2f4e6) · [前端对接](tasks.md#implementation-task-0affaad5603bf01222d08747daf146709bfe4105fdeb7cd491fdbacdbc548a5d) · [HTTP 验收](tasks.md#implementation-task-f37ad3692565c3fe8456cd003359887df75e3ca7dbf75dd2c7ce6b8b819c0e2c)
- **成功结果** `7396b080-fd2e-5593-b77e-e6100c2181da` · `7396b080-fd2e-5593-b77e-e6100c2181da.id` · `7396b080-fd2e-5593-b77e-e6100c2181da.started_at` · `7396b080-fd2e-5593-b77e-e6100c2181da.expired_at`

<a id="cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59--interaction-72a0eb1ee9af99a85d1372ff80b583c7278832c08410b715eedf588517bcba96--1836c7964adef449136a10560d51d7d707ada4d8e6c02550e5d2ff96ceeff8ce"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-25`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `readRequestInvoice` · `GET /invoice-requests/{invoiceRequestId}`
- **场景前置** `direct-order#invoice`
- **资源绑定** `invoiceRequestId` 来自 `read_9_invoiceRequestId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59--interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a"></a>

### 读取资源详情

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#invoice`
- **关联任务** [服务端](tasks.md#implementation-task-35363dfbb8cf703e4e078b2d9b837d27bdffbf225a5b6d04947243fce3e2f4e6) · [前端对接](tasks.md#implementation-task-0affaad5603bf01222d08747daf146709bfe4105fdeb7cd491fdbacdbc548a5d) · [HTTP 验收](tasks.md#implementation-task-f37ad3692565c3fe8456cd003359887df75e3ca7dbf75dd2c7ce6b8b819c0e2c)
- **成功结果** `7396b080-fd2e-5593-b77e-e6100c2181da` · `7396b080-fd2e-5593-b77e-e6100c2181da.id` · `7396b080-fd2e-5593-b77e-e6100c2181da.started_at` · `7396b080-fd2e-5593-b77e-e6100c2181da.expired_at`

<a id="cap-read-route-read-7396b080-fd2e-5593-b77e--d643aaa39b1abeccf66a78dd1d30760bbbe146688b3aacdc9314183b1141ad59--interaction-e5beed89b720b3ddd754b71333f857ac1ee11383f2a2009211bf560a31000c5a--b371276d2b2242bc2de86ccbac3be70568da7cefa95e09ea5e655ced5c7e8f3d"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-26`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `readRequestInvoice` · `GET /invoice-requests/{invoiceRequestId}`
- **场景前置** `direct-order#invoice`
- **资源绑定** `invoiceRequestId` 来自 `read_9_invoiceRequestId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf"></a>

## [读取资源详情](slices/cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf.json)

<a id="cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf--interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da"></a>

### 读取资源详情

- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **业务前置** `order-from-quotation-procurement-negotiation#quote`
- **关联任务** [服务端](tasks.md#implementation-task-096ce199ec65f2843deef489a5e875b87d5d468d84f72b06b67bde5d86f0ac8e) · [前端对接](tasks.md#implementation-task-af9d616a6bf9ce8a95cc45767cdb8cb2bb9e51c1aefe31c03a6d230b965923ea) · [HTTP 验收](tasks.md#implementation-task-9193ef00c9d511e27b3baf165cb68454de3664cdba46ef3a0c2b37b7448d5086)
- **成功结果** `96dffcf3-4679-57fa-b68e-fb7b80619f3d` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.id` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.started_at` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.expired_at` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.unit_price_minor` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.quoted_total_minor`

<a id="cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf--interaction-9939989a4b8d6d97fdfbcea5b4a839566d96995cd0fb1e0d6561cd84acc2d3da--eb195543be39d04d4d76cb69c0c01f1695928670960ff7aff847e5306cb677c0"></a>

#### `read.context-procurement-negotiation-6d284460912e#get-5`

- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `readProposalQuotation` · `GET /quotations/{quotationId}`
- **场景前置** `order-from-quotation-procurement-negotiation#quote`
- **资源绑定** `quotationId` 来自 `read_2_quotationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf--interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83"></a>

### 读取资源详情

- **角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **业务前置** `order-from-quotation-procurement-negotiation#quote`
- **关联任务** [服务端](tasks.md#implementation-task-096ce199ec65f2843deef489a5e875b87d5d468d84f72b06b67bde5d86f0ac8e) · [前端对接](tasks.md#implementation-task-af9d616a6bf9ce8a95cc45767cdb8cb2bb9e51c1aefe31c03a6d230b965923ea) · [HTTP 验收](tasks.md#implementation-task-9193ef00c9d511e27b3baf165cb68454de3664cdba46ef3a0c2b37b7448d5086)
- **成功结果** `96dffcf3-4679-57fa-b68e-fb7b80619f3d` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.id` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.started_at` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.expired_at` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.unit_price_minor` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.quoted_total_minor`

<a id="cap-read-route-read-96dffcf3-4679-57fa-b68e--95c74fc88eddc80d3ccb9c743397984bb7fe0537aa91774c06fc23d2d0ea55cf--interaction-bba92d7a88f3040ef12459b7b654b0c09d587ec799dc8a9f851f33c81027fb83--bc0c3dc371158cae959fd5e3f71269b7e8e32ff6320c6292af6a291c10d5899e"></a>

#### `read.context-procurement-negotiation-6d284460912e#get-6`

- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `readProposalQuotation` · `GET /quotations/{quotationId}`
- **场景前置** `order-from-quotation-procurement-negotiation#quote`
- **资源绑定** `quotationId` 来自 `read_2_quotationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136"></a>

## [读取资源详情](slices/cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136.json)

<a id="cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136--interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8"></a>

### 读取资源详情

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#pay`
- **关联任务** [服务端](tasks.md#implementation-task-d423a04041529f18b2406103ea316e0ee6e2c0742c24c5c493f7b4b65bc1530d) · [前端对接](tasks.md#implementation-task-a312dbddd9605f7eb979745deef20e7c9bf3bf3c89f907dd3d8b411ad7f1d8cb) · [HTTP 验收](tasks.md#implementation-task-8b9697585be2094a96466f9ae5278f3e410d53a430ef4619dcd76a3c09784475)
- **成功结果** `bbe6000e-09f7-5523-bd9c-5882059d572f` · `bbe6000e-09f7-5523-bd9c-5882059d572f.id` · `bbe6000e-09f7-5523-bd9c-5882059d572f.confirmed_at` · `bbe6000e-09f7-5523-bd9c-5882059d572f.paid_minor` · `bbe6000e-09f7-5523-bd9c-5882059d572f.payment_proof_id`

<a id="cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136--interaction-e294bce07c39fc82f0bbeae33e804eebe414a1bd5a1b6fc7846e6101aeedf8f8--934a71271a845ebe50349a309d49aa2de8a6755477e64259fc6df9a796c740fb"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-19`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}`
- **场景前置** `direct-order#pay`
- **资源绑定** `paymentConfirmationId` 来自 `read_4_paymentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136--interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4"></a>

### 读取资源详情

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#pay`
- **关联任务** [服务端](tasks.md#implementation-task-d423a04041529f18b2406103ea316e0ee6e2c0742c24c5c493f7b4b65bc1530d) · [前端对接](tasks.md#implementation-task-a312dbddd9605f7eb979745deef20e7c9bf3bf3c89f907dd3d8b411ad7f1d8cb) · [HTTP 验收](tasks.md#implementation-task-8b9697585be2094a96466f9ae5278f3e410d53a430ef4619dcd76a3c09784475)
- **成功结果** `bbe6000e-09f7-5523-bd9c-5882059d572f` · `bbe6000e-09f7-5523-bd9c-5882059d572f.id` · `bbe6000e-09f7-5523-bd9c-5882059d572f.confirmed_at` · `bbe6000e-09f7-5523-bd9c-5882059d572f.paid_minor` · `bbe6000e-09f7-5523-bd9c-5882059d572f.payment_proof_id`

<a id="cap-read-route-read-bbe6000e-09f7-5523-bd9c--30c282b65f24390e7f11c2d75313c3d96ddd82a7b013cd6f136ed7f89be0d136--interaction-ecbf57c9071cb9d22bb1beff1fdd5cf19d9230a069cdac898ef5edfd0f6db0a4--704d6e0a880ec0b1afc7b0726af75fbc9d83396464a15ae580bcd4f2112046bd"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-20`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}`
- **场景前置** `direct-order#pay`
- **资源绑定** `paymentConfirmationId` 来自 `read_4_paymentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d"></a>

## [读取资源详情](slices/cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d.json)

<a id="cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d--interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860"></a>

### 读取资源详情

- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **业务前置** `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [服务端](tasks.md#implementation-task-4d46245fb3cf1eca06d2809ef9309178ad2c150b1d20ac38673b556e28bd5585) · [前端对接](tasks.md#implementation-task-bd5c9da393e48ef020147fc7ec73ec352f91cd575e9679b6a38bd957d56e64f0) · [HTTP 验收](tasks.md#implementation-task-1ba219f8b2904ebd4dd8153ea0d239a192832a57b22af70db0550134dc03d34d)
- **成功结果** `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.id` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.started_at` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.expired_at` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.quantity` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku_id`

<a id="cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d--interaction-216222f62daf9468607f26c81ea78c5d56d2aa30a6492ca2437f43c4eb8ec860--2c5700e52aee4f8f295ce5e761bbac0e52d512f78ec86cafde0c2dfb5dca7dad"></a>

#### `read.context-procurement-negotiation-6d284460912e#get-7`

- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `readRfpInquiry` · `GET /inquiries/{inquiryId}`
- **场景前置** `order-from-quotation-procurement-negotiation#inquire`
- **资源绑定** `inquiryId` 来自 `order-from-quotation-procurement-negotiation_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d--interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d"></a>

### 读取资源详情

- **角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **业务前置** `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [服务端](tasks.md#implementation-task-4d46245fb3cf1eca06d2809ef9309178ad2c150b1d20ac38673b556e28bd5585) · [前端对接](tasks.md#implementation-task-bd5c9da393e48ef020147fc7ec73ec352f91cd575e9679b6a38bd957d56e64f0) · [HTTP 验收](tasks.md#implementation-task-1ba219f8b2904ebd4dd8153ea0d239a192832a57b22af70db0550134dc03d34d)
- **成功结果** `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.id` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.started_at` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.expired_at` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.quantity` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku_id`

<a id="cap-read-route-read-c63aa53d-78a7-5476-b9f8--c7169a740a39b300294ac102b54b3085bc5cdb1ce7de85f234505da807678d7d--interaction-ce37913dbb075c0c4c095f8453e92e61d5e86edec045a1335b99fe19313d3b3d--dd8ece9782efcf2b7800f00467f9bb90d7da3e0c6566c112196c7f0a9a33c8c2"></a>

#### `read.context-procurement-negotiation-6d284460912e#get-8`

- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `readRfpInquiry` · `GET /inquiries/{inquiryId}`
- **场景前置** `order-from-quotation-procurement-negotiation#inquire`
- **资源绑定** `inquiryId` 来自 `order-from-quotation-procurement-negotiation_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd"></a>

## [读取资源详情](slices/cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd.json)

<a id="cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd--interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80"></a>

### 读取资源详情

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#ship`
- **关联任务** [服务端](tasks.md#implementation-task-e46ff65a7c9dab176acae292e3df4856db0b068234a9180054fe0633a6e8b397) · [前端对接](tasks.md#implementation-task-b7e9e1fb13269ff60721e0d979ff0e9d6d619b8a6f2b2959cfa18c9e5a250456) · [HTTP 验收](tasks.md#implementation-task-04fd4a0e5464a25256344437cf7226e2a4036689d26430c5d26c2a732555911d)
- **成功结果** `ef856da5-0362-5997-ba39-b1a54a6fdb70` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.id` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.started_at` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.expired_at`

<a id="cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd--interaction-42b4cedf7b0b40fec7ebff5eb70fa4fd5787cf81413d25c33cd9122ee2263c80--f82d7d2999858b19e9d86623c977c5a31800e64921f3029d48a4bcab7aae36a6"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-23`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `readRequestDelivery` · `GET /delivery-requests/{deliveryRequestId}`
- **场景前置** `direct-order#ship`
- **资源绑定** `deliveryRequestId` 来自 `direct-order_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`

<a id="cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd--interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883"></a>

### 读取资源详情

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#ship`
- **关联任务** [服务端](tasks.md#implementation-task-e46ff65a7c9dab176acae292e3df4856db0b068234a9180054fe0633a6e8b397) · [前端对接](tasks.md#implementation-task-b7e9e1fb13269ff60721e0d979ff0e9d6d619b8a6f2b2959cfa18c9e5a250456) · [HTTP 验收](tasks.md#implementation-task-04fd4a0e5464a25256344437cf7226e2a4036689d26430c5d26c2a732555911d)
- **成功结果** `ef856da5-0362-5997-ba39-b1a54a6fdb70` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.id` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.started_at` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.expired_at`

<a id="cap-read-route-read-ef856da5-0362-5997-ba39--dc25e2f3ee8ce53cb4c9b71e11bca0003db70f14c1cc37f086db887a222cdddd--interaction-67c93ad568e9dbc91bd8cec7bcf97da2daec600361229ae11577b6e5afa4e883--6fb15edb1c892ece90a455acf620c684d22d6185795f1fd1db86d81090ae8a82"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-24`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `readRequestDelivery` · `GET /delivery-requests/{deliveryRequestId}`
- **场景前置** `direct-order#ship`
- **资源绑定** `deliveryRequestId` 来自 `direct-order_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`

<a id="cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73"></a>

## [读取资源详情](slices/cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73.json)

<a id="cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73--interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354"></a>

### 读取资源详情

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#deliver`
- **关联任务** [服务端](tasks.md#implementation-task-a398042d5f9ceb6d392124ee40b0abbac7f8bd8611c0d8e61976ddc45220e5b1) · [前端对接](tasks.md#implementation-task-1992c20c1d38955c1fa18a926eb9356fb91d64038a324442909579addab0ca73) · [HTTP 验收](tasks.md#implementation-task-dbd9d8a77ec5d114c03b37a2ecb605b1651f869c94a368015bdef032e0718fc9)
- **成功结果** `f99ee3f1-ece4-559c-b8f9-a484898c705e` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.id` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.confirmed_at` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.delivered_quantity` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.dispatch_note_id`

<a id="cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73--interaction-364306ff9448535acc1f3a06e4d878a48062373462d1be799a706f0d76458354--2bb570abeb408697eafde7efbb40749dab7ff6247a50fe3f504fe68cfa747ddc"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-16`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `readConfirmationDelivery` · `GET /delivery-confirmations/{deliveryConfirmationId}`
- **场景前置** `direct-order#deliver`
- **资源绑定** `deliveryConfirmationId` 来自 `read_7_deliveryConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73--interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef"></a>

### 读取资源详情

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#deliver`
- **关联任务** [服务端](tasks.md#implementation-task-a398042d5f9ceb6d392124ee40b0abbac7f8bd8611c0d8e61976ddc45220e5b1) · [前端对接](tasks.md#implementation-task-1992c20c1d38955c1fa18a926eb9356fb91d64038a324442909579addab0ca73) · [HTTP 验收](tasks.md#implementation-task-dbd9d8a77ec5d114c03b37a2ecb605b1651f869c94a368015bdef032e0718fc9)
- **成功结果** `f99ee3f1-ece4-559c-b8f9-a484898c705e` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.id` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.confirmed_at` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.delivered_quantity` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.dispatch_note_id`

<a id="cap-read-route-read-f99ee3f1-ece4-559c-b8f9--f9d7d2eb95812d1a6fc0a2c66bbd9d2bc24bad24ee0000e1906eae1184f39b73--interaction-7514f84001a347b0967468296761f1324783593c9487e9611325710f304f7aef--9ee27f5a0c286a639a917d9997dd83d21cbaab29543e7c1876a25b8121dcdd99"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-15`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `readConfirmationDelivery` · `GET /delivery-confirmations/{deliveryConfirmationId}`
- **场景前置** `direct-order#deliver`
- **资源绑定** `deliveryConfirmationId` 来自 `read_7_deliveryConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d"></a>

## [读取资源详情](slices/cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d.json)

<a id="cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d--interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4"></a>

### 读取资源详情

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#issued`
- **关联任务** [服务端](tasks.md#implementation-task-a92685b5b2768e6ef7837dbb8de7f4d44b826c2b68764e6640dba502470975fd) · [前端对接](tasks.md#implementation-task-5ea7885dbf75a88b78bf55ff8e9b98a4dc1b78b3fabd95ab1ed3181eb11ccd26) · [HTTP 验收](tasks.md#implementation-task-992186c37d34e5a96e8eff72f4c6aff9e02b2c71bcbbdab94323d1635ce246fb)
- **成功结果** `fb73d517-5b34-57b4-8cc2-2eae06bd8d31` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.id` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.confirmed_at` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoice_number` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoiced_minor` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.tax_minor`

<a id="cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d--interaction-d25e7f7241b7c227060e065760b606142e54726fbdfe0e766c951619786e76d4--35113cab981ea1d4c32b82060030e7c0dfcd3310f0cfc43865b00ddc1b626e13"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-18`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `readConfirmationInvoice` · `GET /invoice-confirmations/{invoiceConfirmationId}`
- **场景前置** `direct-order#issued`
- **资源绑定** `invoiceConfirmationId` 来自 `read_10_invoiceConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d--interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997"></a>

### 读取资源详情

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#issued`
- **关联任务** [服务端](tasks.md#implementation-task-a92685b5b2768e6ef7837dbb8de7f4d44b826c2b68764e6640dba502470975fd) · [前端对接](tasks.md#implementation-task-5ea7885dbf75a88b78bf55ff8e9b98a4dc1b78b3fabd95ab1ed3181eb11ccd26) · [HTTP 验收](tasks.md#implementation-task-992186c37d34e5a96e8eff72f4c6aff9e02b2c71bcbbdab94323d1635ce246fb)
- **成功结果** `fb73d517-5b34-57b4-8cc2-2eae06bd8d31` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.id` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.confirmed_at` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoice_number` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoiced_minor` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.tax_minor`

<a id="cap-read-route-read-fb73d517-5b34-57b4-8cc2--d0dcfa168a0fa9f06bcc0f73ebd18aab45afa3a833fc0f020cdb2c04f693861d--interaction-dcbac334316a17964dfde562d2d3316fb7d298f48eab9c69180a02518f349997--4af5210e8a95e08127ec01582e2f7652ce7ddb19280f4796921a0ecd570b3ddc"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-17`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `readConfirmationInvoice` · `GET /invoice-confirmations/{invoiceConfirmationId}`
- **场景前置** `direct-order#issued`
- **资源绑定** `invoiceConfirmationId` 来自 `read_10_invoiceConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200"></a>

## [读取资源详情](slices/cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200.json)

<a id="cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200--interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b"></a>

### 读取资源详情

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#pay` · `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-2696e35ae7e9a736ce11f7e75a0a2a3af94455f7333121287e4fc707bcaa4e80) · [前端对接](tasks.md#implementation-task-5a6b4fca85d794aee910d44b54bb1b181d60c582051d2e135324c3a63e2e6202) · [HTTP 验收](tasks.md#implementation-task-76703f2e682f64ea1bf67039c02ee96ce22baa9af8221cae547a258a2157c7a1)
- **成功结果** `bbe6000e-09f7-5523-bd9c-5882059d572f` · `bbe6000e-09f7-5523-bd9c-5882059d572f.id` · `bbe6000e-09f7-5523-bd9c-5882059d572f.confirmed_at` · `bbe6000e-09f7-5523-bd9c-5882059d572f.paid_minor` · `bbe6000e-09f7-5523-bd9c-5882059d572f.payment_proof_id`

<a id="cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200--interaction-89c269b3d135f4c17da7eda81819725792f2dd9df122c06613bb0e7d678d4f5b--960fe391bc745e7c4e276735dd80e5056da17df55259695ba7da5f42563b9eba"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-14`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `read-from-request.paymentConfirmationPayment` · `GET /commodity-orders/{contractId}/payment/confirmation`
- **场景前置** `direct-order#pay` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200--interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7"></a>

### 读取资源详情

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#pay` · `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-2696e35ae7e9a736ce11f7e75a0a2a3af94455f7333121287e4fc707bcaa4e80) · [前端对接](tasks.md#implementation-task-5a6b4fca85d794aee910d44b54bb1b181d60c582051d2e135324c3a63e2e6202) · [HTTP 验收](tasks.md#implementation-task-76703f2e682f64ea1bf67039c02ee96ce22baa9af8221cae547a258a2157c7a1)
- **成功结果** `bbe6000e-09f7-5523-bd9c-5882059d572f` · `bbe6000e-09f7-5523-bd9c-5882059d572f.id` · `bbe6000e-09f7-5523-bd9c-5882059d572f.confirmed_at` · `bbe6000e-09f7-5523-bd9c-5882059d572f.paid_minor` · `bbe6000e-09f7-5523-bd9c-5882059d572f.payment_proof_id`

<a id="cap-read-route-read-from-50acae6b-003e-5c2e--d70ba67250a7ad8702a2210cde06cc55ccfb58cb41a56241194c741ec711e200--interaction-ce775cd404be7d8ce4ab4c75d1a6e01d8f2087ecf23595e2409383cb43f903b7--f4c573faadd350698a4a412caee537eb3d354267c82385724c08a7f674cd837b"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-13`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `read-from-request.paymentConfirmationPayment` · `GET /commodity-orders/{contractId}/payment/confirmation`
- **场景前置** `direct-order#pay` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0"></a>

## [读取资源详情](slices/cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0.json)

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0--interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30"></a>

### 读取资源详情

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#bill` · `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-e5f9701525623d6d3a8fd0ecfbf5518768c93bfc91984a2a145b96dc1a03f08b) · [前端对接](tasks.md#implementation-task-40869f8f7bea968c555d92ed486c99d84c0cc9a27d586010ea824731ab4b6905) · [HTTP 验收](tasks.md#implementation-task-5ca85dbfaef96662049b72b7eb5aa75a816dfc1391605fac106eb337594a9c78)
- **成功结果** `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.id` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.started_at` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.expired_at`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0--interaction-01a77aa05627983f119358c079d799f74c6ef15c87bbf43c0ad9e511d9a45e30--d76688a567ff0cf04274a959709780646a54d13cfb2b3dcc4b008e84852952cd"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-8`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `read-from-contract.commodity-orderRequestPayment` · `GET /commodity-orders/{contractId}/payment`
- **场景前置** `direct-order#bill` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0--interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1"></a>

### 读取资源详情

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#bill` · `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-e5f9701525623d6d3a8fd0ecfbf5518768c93bfc91984a2a145b96dc1a03f08b) · [前端对接](tasks.md#implementation-task-40869f8f7bea968c555d92ed486c99d84c0cc9a27d586010ea824731ab4b6905) · [HTTP 验收](tasks.md#implementation-task-5ca85dbfaef96662049b72b7eb5aa75a816dfc1391605fac106eb337594a9c78)
- **成功结果** `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.id` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.started_at` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.expired_at`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--0fe035052a3622dcef2df32b4736d285fac65c5d0f95a260106e90972461b1a0--interaction-aa61c1d14697ea44d653a60bcf42feb6dacfa828486c5cd740e9b8f87008dfe1--d1d2745b3d389486b76df91f96b2b16aeb3235b4c82b21c0a5633c66b77909ab"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-7`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `read-from-contract.commodity-orderRequestPayment` · `GET /commodity-orders/{contractId}/payment`
- **场景前置** `direct-order#bill` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c"></a>

## [读取资源详情](slices/cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c.json)

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c--interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56"></a>

### 读取资源详情

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#ship` · `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-f9104f9c005bddc4c734b95ca5f14576c7bfe64fb64260ab976bfcbf2bff3f5e) · [前端对接](tasks.md#implementation-task-2863c36ae00d2b8fa22d7ae859a018db08eecb691bb5aaf9b7ddc6de5e954184) · [HTTP 验收](tasks.md#implementation-task-5e4b24c372d36883edc8efe02413327bc009d93fd6125e2f237a06335721ed01)
- **成功结果** `ef856da5-0362-5997-ba39-b1a54a6fdb70` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.id` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.started_at` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.expired_at`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c--interaction-05463c9dd27ccfd0c3ae622f763145073b42b1d3817c5451501b1fb0044c4e56--29c22f294cbb605626baf58bc567ce1ba86cff0132e82bf6ad1068df98fbdeec"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-3`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `read-from-contract.commodity-orderRequestDelivery` · `GET /commodity-orders/{contractId}/delivery`
- **场景前置** `direct-order#ship` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c--interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0"></a>

### 读取资源详情

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#ship` · `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-f9104f9c005bddc4c734b95ca5f14576c7bfe64fb64260ab976bfcbf2bff3f5e) · [前端对接](tasks.md#implementation-task-2863c36ae00d2b8fa22d7ae859a018db08eecb691bb5aaf9b7ddc6de5e954184) · [HTTP 验收](tasks.md#implementation-task-5e4b24c372d36883edc8efe02413327bc009d93fd6125e2f237a06335721ed01)
- **成功结果** `ef856da5-0362-5997-ba39-b1a54a6fdb70` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.id` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.started_at` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.expired_at`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--7c5abc53fab8c71199e94f4e88719bb7c555bd4928069511014313a7a269b08c--interaction-ffb9014e9812ef4a589c63f3e5eb1284fc9ee453a3d064714ade48738b65f3f0--d87f03036a3930c6fa16fadc5a2ca0b6fe8bd73331b50f53f361a8327e733d68"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-4`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `read-from-contract.commodity-orderRequestDelivery` · `GET /commodity-orders/{contractId}/delivery`
- **场景前置** `direct-order#ship` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1"></a>

## [读取资源详情](slices/cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1.json)

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1--interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0"></a>

### 读取资源详情

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#invoice` · `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-3858a3e7ac1da658f652df1f7d50f1ce5572487118d8a2fbda7c747dc6a6cefb) · [前端对接](tasks.md#implementation-task-28ad037671647717fc6fdb77ef3cbac0b421b900ac775cd8ae41da954fae5e68) · [HTTP 验收](tasks.md#implementation-task-8ca4837623d205a6b0b5fd3e6619f7fbc2db33c043b5e89de12a53a572881fcb)
- **成功结果** `7396b080-fd2e-5593-b77e-e6100c2181da` · `7396b080-fd2e-5593-b77e-e6100c2181da.id` · `7396b080-fd2e-5593-b77e-e6100c2181da.started_at` · `7396b080-fd2e-5593-b77e-e6100c2181da.expired_at`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1--interaction-2bd8b268aadcd20e897d534d7d1a8926b8221b3e712bf315d29badd30c8091b0--af326490e628a6ec171fc05a378e6d2b7e6168be72ceb5c5ff1ed0a345358c95"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-5`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `read-from-contract.commodity-orderRequestInvoice` · `GET /commodity-orders/{contractId}/invoice`
- **场景前置** `direct-order#invoice` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1--interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de"></a>

### 读取资源详情

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#invoice` · `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-3858a3e7ac1da658f652df1f7d50f1ce5572487118d8a2fbda7c747dc6a6cefb) · [前端对接](tasks.md#implementation-task-28ad037671647717fc6fdb77ef3cbac0b421b900ac775cd8ae41da954fae5e68) · [HTTP 验收](tasks.md#implementation-task-8ca4837623d205a6b0b5fd3e6619f7fbc2db33c043b5e89de12a53a572881fcb)
- **成功结果** `7396b080-fd2e-5593-b77e-e6100c2181da` · `7396b080-fd2e-5593-b77e-e6100c2181da.id` · `7396b080-fd2e-5593-b77e-e6100c2181da.started_at` · `7396b080-fd2e-5593-b77e-e6100c2181da.expired_at`

<a id="cap-read-route-read-from-58bdffd7-04fb-5037--9b68bbbee843fab03b54e4dce4e276c183a8053a25123f5946f5e4148f6a20d1--interaction-5250ea211962abfc50251c71f0a0dbedce95bc06e9461af68a0b95f5d41ef3de--6a35a14f62c2f53d9c91535731d98d1aa7217bb7ace11ec7a8e8de5a4da9d202"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-6`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `read-from-contract.commodity-orderRequestInvoice` · `GET /commodity-orders/{contractId}/invoice`
- **场景前置** `direct-order#invoice` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a"></a>

## [读取资源详情](slices/cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a.json)

<a id="cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a--interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82"></a>

### 读取资源详情

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#issued` · `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-7aae14dacaebf3ec623a9b8f53a2f73cfdb930c29719dcdac0befe313c43e553) · [前端对接](tasks.md#implementation-task-b708dd2788f5c8bd0dcba348c8b252ae845cf49786c6548898f298d148077705) · [HTTP 验收](tasks.md#implementation-task-60ed3dead8ef80db18dae9ec6a4e6f4b5712cf8f511d471db97a8f641d41cfa3)
- **成功结果** `fb73d517-5b34-57b4-8cc2-2eae06bd8d31` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.id` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.confirmed_at` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoice_number` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoiced_minor` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.tax_minor`

<a id="cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a--interaction-1e619d3bb9b31f1fa5d5b8e96de050c7dd54b27e70e9101921c3cb1511e37a82--2695ab4224b138732f5303071a07b16830cbd112bbbed1d62c77072d6831444d"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-12`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `read-from-request.invoiceConfirmationInvoice` · `GET /commodity-orders/{contractId}/invoice/confirmation`
- **场景前置** `direct-order#issued` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a--interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d"></a>

### 读取资源详情

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#issued` · `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-7aae14dacaebf3ec623a9b8f53a2f73cfdb930c29719dcdac0befe313c43e553) · [前端对接](tasks.md#implementation-task-b708dd2788f5c8bd0dcba348c8b252ae845cf49786c6548898f298d148077705) · [HTTP 验收](tasks.md#implementation-task-60ed3dead8ef80db18dae9ec6a4e6f4b5712cf8f511d471db97a8f641d41cfa3)
- **成功结果** `fb73d517-5b34-57b4-8cc2-2eae06bd8d31` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.id` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.confirmed_at` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoice_number` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoiced_minor` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.tax_minor`

<a id="cap-read-route-read-from-7396b080-fd2e-5593--93d88df96b023b3ca5e14e15533d63aae3524c8043ec24833cd33c2985f4e28a--interaction-4f438bc309a61e4488ae9c2036ffcc85f37560cf907a2bb59208639db9f9801d--d8d88b5d2b4d82cea620b1d3a6f589bac5121f840fc5c11118411d1bf261acd3"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-11`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `read-from-request.invoiceConfirmationInvoice` · `GET /commodity-orders/{contractId}/invoice/confirmation`
- **场景前置** `direct-order#issued` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484"></a>

## [读取资源详情](slices/cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484.json)

<a id="cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484--interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1"></a>

### 读取资源详情

- **角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **业务前置** `order-from-quotation#sign` · `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [服务端](tasks.md#implementation-task-79970d63e61c707a0368015d9d76892418ebe5296362102d71627c6846ee0698) · [前端对接](tasks.md#implementation-task-25121cf316942df0f32adfc4ee76f717d4d703bb465875411e0d65f4183d9cf8) · [HTTP 验收](tasks.md#implementation-task-910fd2dacace194c2fd3abc0d72fa6c4a0654dbcf6a95c62a2f12c305afad38f)
- **成功结果** `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor`

<a id="cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484--interaction-17586ce4ed0ae19b61f0aaaee22eb5f692e537f1e597a7f70882535d3ff2dde1--5e3fbb8a6940f4175c89163dda9b58a5154b8768b88724e46d2dcc7f810652d0"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c#get-2`

- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `read-from-proposal.quotationContractCommodityOrder` · `GET /inquiries/{inquiryId}/quotation/commodity-orders`
- **场景前置** `order-from-quotation#sign` · `order-from-quotation-procurement-negotiation#inquire`
- **资源绑定** `inquiryId` 来自 `order-from-quotation_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484--interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff"></a>

### 读取资源详情

- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **业务前置** `order-from-quotation#sign` · `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [服务端](tasks.md#implementation-task-79970d63e61c707a0368015d9d76892418ebe5296362102d71627c6846ee0698) · [前端对接](tasks.md#implementation-task-25121cf316942df0f32adfc4ee76f717d4d703bb465875411e0d65f4183d9cf8) · [HTTP 验收](tasks.md#implementation-task-910fd2dacace194c2fd3abc0d72fa6c4a0654dbcf6a95c62a2f12c305afad38f)
- **成功结果** `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor`

<a id="cap-read-route-read-from-96dffcf3-4679-57fa--ea3489a46475e2c5d64ce2fc9b179f29e1d80aeeda6683267a9c1e6e10791484--interaction-9d155f6b930a96fb373305a4b706d52b3e568b6cec468623c571b2105ba30cff--06570dc3d05cfb5107666b026ddddfc8a882596da53f19c2ea54ff5d4c8546b3"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c#get-1`

- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `read-from-proposal.quotationContractCommodityOrder` · `GET /inquiries/{inquiryId}/quotation/commodity-orders`
- **场景前置** `order-from-quotation#sign` · `order-from-quotation-procurement-negotiation#inquire`
- **资源绑定** `inquiryId` 来自 `order-from-quotation_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39"></a>

## [读取资源详情](slices/cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39.json)

<a id="cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39--interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028"></a>

### 读取资源详情

- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **业务前置** `order-from-quotation-procurement-negotiation#quote` · `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [服务端](tasks.md#implementation-task-3d30f970c8abb208237c9ac700792d417fadfc6177360d2cdbf48cdd1bcd54b8) · [前端对接](tasks.md#implementation-task-bf5fcfe01003fd03cb56d848578f6839bce9d4d836cf32fa6627d632b3298fa7) · [HTTP 验收](tasks.md#implementation-task-07b5c36b69f60dddafbbbf6c95e0c47aa45d99e3c82a0dd488d418ae84d44a81)
- **成功结果** `96dffcf3-4679-57fa-b68e-fb7b80619f3d` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.id` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.started_at` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.expired_at` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.unit_price_minor` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.quoted_total_minor`

<a id="cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39--interaction-610a5a9275570b509e814c3fe45f96e79cde8535f0ed71131de651e50258b028--0353bc880f1902c253a79668d4ad4cd6de242a2a88f279e49728827f7cc2d214"></a>

#### `read.context-procurement-negotiation-6d284460912e#get-3`

- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `read-from-rfp.inquiryProposalQuotation` · `GET /inquiries/{inquiryId}/quotation`
- **场景前置** `order-from-quotation-procurement-negotiation#quote` · `order-from-quotation-procurement-negotiation#inquire`
- **资源绑定** `inquiryId` 来自 `order-from-quotation-procurement-negotiation_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39--interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836"></a>

### 读取资源详情

- **角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **业务前置** `order-from-quotation-procurement-negotiation#quote` · `order-from-quotation-procurement-negotiation#inquire`
- **关联任务** [服务端](tasks.md#implementation-task-3d30f970c8abb208237c9ac700792d417fadfc6177360d2cdbf48cdd1bcd54b8) · [前端对接](tasks.md#implementation-task-bf5fcfe01003fd03cb56d848578f6839bce9d4d836cf32fa6627d632b3298fa7) · [HTTP 验收](tasks.md#implementation-task-07b5c36b69f60dddafbbbf6c95e0c47aa45d99e3c82a0dd488d418ae84d44a81)
- **成功结果** `96dffcf3-4679-57fa-b68e-fb7b80619f3d` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.id` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.started_at` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.expired_at` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.unit_price_minor` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.quoted_total_minor`

<a id="cap-read-route-read-from-c63aa53d-78a7-5476--d4051d22dbe315a85251718df65b26bdfe45218a2c1243c092bc8e6e05128d39--interaction-62f48c01e35013cd23c5c290a0cb041f5c6ca4e2e0c5cc3787d442d9a228f836--eac232803560f15ca1da000086ac184633874cba1213beaa2b6e09ab16f8c020"></a>

#### `read.context-procurement-negotiation-6d284460912e#get-4`

- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `read-from-rfp.inquiryProposalQuotation` · `GET /inquiries/{inquiryId}/quotation`
- **场景前置** `order-from-quotation-procurement-negotiation#quote` · `order-from-quotation-procurement-negotiation#inquire`
- **资源绑定** `inquiryId` 来自 `order-from-quotation-procurement-negotiation_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a"></a>

## [读取资源详情](slices/cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a.json)

<a id="cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a--interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3"></a>

### 读取资源详情

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#deliver` · `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-cee79bd2902cf2df1f3dd5d85025e55aab13d068d4f23605ddd589c04096bbe5) · [前端对接](tasks.md#implementation-task-1e47e7351d222224c48d2ed9970d249e4c8ee24933bf6f1dc93013d8000b044f) · [HTTP 验收](tasks.md#implementation-task-2dbf5642958e10ff7b800d0962c5191c8c38562a19a67be77c37d6a0075fd6d6)
- **成功结果** `f99ee3f1-ece4-559c-b8f9-a484898c705e` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.id` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.confirmed_at` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.delivered_quantity` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.dispatch_note_id`

<a id="cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a--interaction-0a24cd8972c0cdd16d78a5d9c442f321551c2e1d2ba1cc7bc023680882e2cbd3--1fa785903a17ee94729820440d06bbd312b68d560b31c5a88075c090f84a6880"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-10`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `read-from-request.deliveryConfirmationDelivery` · `GET /commodity-orders/{contractId}/delivery/confirmation`
- **场景前置** `direct-order#deliver` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a--interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c"></a>

### 读取资源详情

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#deliver` · `direct-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-cee79bd2902cf2df1f3dd5d85025e55aab13d068d4f23605ddd589c04096bbe5) · [前端对接](tasks.md#implementation-task-1e47e7351d222224c48d2ed9970d249e4c8ee24933bf6f1dc93013d8000b044f) · [HTTP 验收](tasks.md#implementation-task-2dbf5642958e10ff7b800d0962c5191c8c38562a19a67be77c37d6a0075fd6d6)
- **成功结果** `f99ee3f1-ece4-559c-b8f9-a484898c705e` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.id` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.confirmed_at` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.delivered_quantity` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.dispatch_note_id`

<a id="cap-read-route-read-from-ef856da5-0362-5997--8dc11419a9188edc1f4b26485e7ce65e680bef53c7fec46e6b12b15f857b3e2a--interaction-a91a813f793545f34bc1eaf4fe8d85326396866f14c8b8555f1ea7d26a3c270c--819ecac9e92efc6a917bf9adbd5c8b75d8a4470440dad866ea4ae386a0e2fcef"></a>

#### `read.context-commodity-order-6c9ecf5e9388#get-9`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `read-from-request.deliveryConfirmationDelivery` · `GET /commodity-orders/{contractId}/delivery/confirmation`
- **场景前置** `direct-order#deliver` · `direct-order#sign`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0"></a>

## [登记货款支付回执](slices/cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0.json)

<a id="cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0--interaction-288eebe09dfcbc3395940f1277e8d911ba0113b1ac1aac65b7cb6188f54483eb"></a>

### 采购方按《货款支付申请》通过快捷支付渠道付款，取得《支付凭证》后向供货方出具《货款支付回执》。回执记载实付150元及对应的支付流水。

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `order-from-quotation#bill` · `order-from-quotation#pay#discover`
- **关联任务** [服务端](tasks.md#implementation-task-762ea4ca5027aa39eb0356a77293f575580902963bcec33c939069da5aaa509b) · [前端对接](tasks.md#implementation-task-d04df64a0d41a8ea54bfcc09002aa1dc955fdec871b547563cb76c39beb283e2) · [HTTP 验收](tasks.md#implementation-task-5206e99c888204bfd89525129056573b9575576e54cc697ab7b961ea40231466)
- **输入责任** `payment_proof_id` · `user` · `id` · 必填
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `bbe6000e-09f7-5523-bd9c-5882059d572f` · `bbe6000e-09f7-5523-bd9c-5882059d572f.id` · `bbe6000e-09f7-5523-bd9c-5882059d572f.confirmed_at` · `bbe6000e-09f7-5523-bd9c-5882059d572f.paid_minor` · `bbe6000e-09f7-5523-bd9c-5882059d572f.payment_proof_id`

<a id="cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0--interaction-288eebe09dfcbc3395940f1277e8d911ba0113b1ac1aac65b7cb6188f54483eb--c1de850864774950a5ef38c5063e3784469290a9561524adbb40b3a367809559"></a>

#### `order-from-quotation#pay`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `confirmConfirmationPayment` · `POST /commodity-orders/{contractId}/payment/confirmation`
- **入口资格** 从 `order-from-quotation#pay#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `order-from-quotation#bill` · `order-from-quotation#pay#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **请求示例** `payment_proof_id` = `"order-from-quotation-payment-trace"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-delivery` · `ev:request-invoice`
- **详情读取** `GET /payment-confirmations/{paymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-02T14:00:00Z"` · `$["id"]` = `"order-from-quotation-pay"` · `$["paid_minor"]` = `15000` · `$["payment_proof_id"]` = `"order-from-quotation-payment-trace"`

<a id="cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0--interaction-288eebe09dfcbc3395940f1277e8d911ba0113b1ac1aac65b7cb6188f54483eb--a7001b5afe5965fe6b9d5b8e8638f5f4bf24919d3284542a6427b87a5b242b49"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation#pay`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `confirmConfirmationPayment` · `POST /commodity-orders/{contractId}/payment/confirmation`
- **入口资格** 从 `order-from-quotation#pay#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `order-from-quotation#bill` · `order-from-quotation#pay#discover`
- **资源绑定** `contractId` 来自 `order-from-quotation_capture_5_0`
- **请求示例** `payment_proof_id` = `"order-from-quotation-payment-trace"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-delivery` · `ev:request-invoice`
- **详情读取** `GET /payment-confirmations/{paymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-02T14:00:00Z"` · `$["id"]` = `"order-from-quotation-pay"` · `$["paid_minor"]` = `15000` · `$["payment_proof_id"]` = `"order-from-quotation-payment-trace"`

<a id="cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0--interaction-59f155e091f6740bf590d751ef4395d1238a6aa2a3124b36c8eed417571d3c28"></a>

### 采购方按《货款支付申请》通过快捷支付渠道付款，取得《支付凭证》后向供货方出具《货款支付回执》。回执记载实付45元及对应的支付流水。

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#bill` · `direct-order#pay#discover`
- **关联任务** [服务端](tasks.md#implementation-task-762ea4ca5027aa39eb0356a77293f575580902963bcec33c939069da5aaa509b) · [前端对接](tasks.md#implementation-task-d04df64a0d41a8ea54bfcc09002aa1dc955fdec871b547563cb76c39beb283e2) · [HTTP 验收](tasks.md#implementation-task-5206e99c888204bfd89525129056573b9575576e54cc697ab7b961ea40231466)
- **输入责任** `payment_proof_id` · `user` · `id` · 必填
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `bbe6000e-09f7-5523-bd9c-5882059d572f` · `bbe6000e-09f7-5523-bd9c-5882059d572f.id` · `bbe6000e-09f7-5523-bd9c-5882059d572f.confirmed_at` · `bbe6000e-09f7-5523-bd9c-5882059d572f.paid_minor` · `bbe6000e-09f7-5523-bd9c-5882059d572f.payment_proof_id`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/payment_proof_id` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0--interaction-59f155e091f6740bf590d751ef4395d1238a6aa2a3124b36c8eed417571d3c28--2b02ab66c60c69491f4a75f356365d3c87f3e37e892397e96bf0f668fc732d6e"></a>

#### `direct-order#pay`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `confirmConfirmationPayment` · `POST /commodity-orders/{contractId}/payment/confirmation`
- **入口资格** 从 `direct-order#pay#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `direct-order#bill` · `direct-order#pay#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **请求示例** `payment_proof_id` = `"direct-order-payment-trace"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-delivery` · `ev:request-invoice`
- **详情读取** `GET /payment-confirmations/{paymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-05T14:00:00Z"` · `$["id"]` = `"direct-order-pay"` · `$["paid_minor"]` = `4500` · `$["payment_proof_id"]` = `"direct-order-payment-trace"`
- **拒绝条件** `HTTP 404` `resource.missing` · `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/paid_minor` · `HTTP 422` `input.invalid` `/payment_proof_id` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-bbe6000e-09f7-5523-b-22cf59df1482fa9b87e2c5de6a95e06816aa42f3f524fa7420563533c51614b0--interaction-59f155e091f6740bf590d751ef4395d1238a6aa2a3124b36c8eed417571d3c28--f717c0a9239c216707c2a10a2c622d998ff1d125cdbed0cbf4837aff1d95e4a5"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `direct-order#pay`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `confirmConfirmationPayment` · `POST /commodity-orders/{contractId}/payment/confirmation`
- **入口资格** 从 `direct-order#pay#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `direct-order#bill` · `direct-order#pay#discover`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **请求示例** `payment_proof_id` = `"direct-order-payment-trace"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-delivery` · `ev:request-invoice`
- **详情读取** `GET /payment-confirmations/{paymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-05T14:00:00Z"` · `$["id"]` = `"direct-order-pay"` · `$["paid_minor"]` = `4500` · `$["payment_proof_id"]` = `"direct-order-payment-trace"`

<a id="cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3"></a>

## [登记商品交付回执](slices/cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3.json)

<a id="cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3--interaction-3dcce93253762b6852e1461e1f23ce3916e64a75d6ed8def45613c8f2a4a17e6"></a>

### 供货方根据《商品交付申请》，凭仓储履约服务出具的《发货单》完成12件商品交付，并向采购方出具《商品交付回执》。回执记载实际交付件数和发货单号。

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `order-from-quotation#ship` · `order-from-quotation#deliver#discover`
- **关联任务** [服务端](tasks.md#implementation-task-e42d57e4307e400ce0ff835a890587c7d3dc600177751d2a4ac67be486137ea7) · [前端对接](tasks.md#implementation-task-3f5b109c199966976e80cd87c61ee83ee55fa8bc0217ea18a7d167ec6e73f6ed) · [HTTP 验收](tasks.md#implementation-task-b2363802b665c64d4bace8f0ece61e1a123cc6087173d73366708329433b9962)
- **输入责任** `delivered_quantity` · `user` · `int` · 必填
- **输入责任** `dispatch_note_id` · `user` · `id` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f99ee3f1-ece4-559c-b8f9-a484898c705e` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.id` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.confirmed_at` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.delivered_quantity` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.dispatch_note_id`

<a id="cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3--interaction-3dcce93253762b6852e1461e1f23ce3916e64a75d6ed8def45613c8f2a4a17e6--8de2254209125484504ee5d008d757ecb68b82dfc9e0208b7b135a8f571e3a19"></a>

#### `order-from-quotation#deliver`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `confirmConfirmationDelivery` · `POST /commodity-orders/{contractId}/delivery/confirmation`
- **入口资格** 从 `order-from-quotation#deliver#discover` 提供的当前关系 `ev:confirm-delivery` 进入
- **场景前置** `order-from-quotation#ship` · `order-from-quotation#deliver#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **请求示例** `delivered_quantity` = `12` · `dispatch_note_id` = `"order-from-quotation-dispatch-note"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /delivery-confirmations/{deliveryConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-03T09:00:00Z"` · `$["delivered_quantity"]` = `12` · `$["dispatch_note_id"]` = `"order-from-quotation-dispatch-note"` · `$["id"]` = `"order-from-quotation-deliver"`

<a id="cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3--interaction-3dcce93253762b6852e1461e1f23ce3916e64a75d6ed8def45613c8f2a4a17e6--ff434a40d95b9c604aa862d37526038aae82ac3fa206a5a8d6c423ad4b1acee9"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation#deliver`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `confirmConfirmationDelivery` · `POST /commodity-orders/{contractId}/delivery/confirmation`
- **入口资格** 从 `order-from-quotation#deliver#discover` 提供的当前关系 `ev:confirm-delivery` 进入
- **场景前置** `order-from-quotation#ship` · `order-from-quotation#deliver#discover`
- **资源绑定** `contractId` 来自 `order-from-quotation_capture_5_0`
- **请求示例** `delivered_quantity` = `12` · `dispatch_note_id` = `"order-from-quotation-dispatch-note"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /delivery-confirmations/{deliveryConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-03T09:00:00Z"` · `$["delivered_quantity"]` = `12` · `$["dispatch_note_id"]` = `"order-from-quotation-dispatch-note"` · `$["id"]` = `"order-from-quotation-deliver"`

<a id="cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3--interaction-8a91b03f9f180e7aff2feec18d05e3abedac4b5e8873526688861aa5d0287aca"></a>

### 供货方根据《商品交付申请》，凭仓储履约服务出具的《发货单》完成3件商品交付，并向采购方出具《商品交付回执》。回执记载实际交付件数和发货单号。

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#ship` · `direct-order#deliver#discover`
- **关联任务** [服务端](tasks.md#implementation-task-e42d57e4307e400ce0ff835a890587c7d3dc600177751d2a4ac67be486137ea7) · [前端对接](tasks.md#implementation-task-3f5b109c199966976e80cd87c61ee83ee55fa8bc0217ea18a7d167ec6e73f6ed) · [HTTP 验收](tasks.md#implementation-task-b2363802b665c64d4bace8f0ece61e1a123cc6087173d73366708329433b9962)
- **输入责任** `delivered_quantity` · `user` · `int` · 必填
- **输入责任** `dispatch_note_id` · `user` · `id` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f99ee3f1-ece4-559c-b8f9-a484898c705e` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.id` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.confirmed_at` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.delivered_quantity` · `f99ee3f1-ece4-559c-b8f9-a484898c705e.dispatch_note_id`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/delivered_quantity` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3--interaction-8a91b03f9f180e7aff2feec18d05e3abedac4b5e8873526688861aa5d0287aca--111df4b4214aeefc6d4cdcdc8acdac1009caef93487f299b75264ab79ff5e6fe"></a>

#### `direct-order#deliver`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `confirmConfirmationDelivery` · `POST /commodity-orders/{contractId}/delivery/confirmation`
- **入口资格** 从 `direct-order#deliver#discover` 提供的当前关系 `ev:confirm-delivery` 进入
- **场景前置** `direct-order#ship` · `direct-order#deliver#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **请求示例** `delivered_quantity` = `3` · `dispatch_note_id` = `"direct-order-dispatch-note"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /delivery-confirmations/{deliveryConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-06T09:00:00Z"` · `$["delivered_quantity"]` = `3` · `$["dispatch_note_id"]` = `"direct-order-dispatch-note"` · `$["id"]` = `"direct-order-deliver"`
- **拒绝条件** `HTTP 404` `resource.missing` · `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 422` `input.invalid` `/delivered_quantity` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-f99ee3f1-ece4-559c-b-e98994363cb553caac9f575faefd523882e1ea7bc8523e0b6e97eab47edc2ed3--interaction-8a91b03f9f180e7aff2feec18d05e3abedac4b5e8873526688861aa5d0287aca--1ed4be47c360eb82d8412a9272ed0aa36936d1364feb2e056f8fd10de6535738"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `direct-order#deliver`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `confirmConfirmationDelivery` · `POST /commodity-orders/{contractId}/delivery/confirmation`
- **入口资格** 从 `direct-order#deliver#discover` 提供的当前关系 `ev:confirm-delivery` 进入
- **场景前置** `direct-order#ship` · `direct-order#deliver#discover`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **请求示例** `delivered_quantity` = `3` · `dispatch_note_id` = `"direct-order-dispatch-note"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /delivery-confirmations/{deliveryConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-06T09:00:00Z"` · `$["delivered_quantity"]` = `3` · `$["dispatch_note_id"]` = `"direct-order-dispatch-note"` · `$["id"]` = `"direct-order-deliver"`

<a id="cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a"></a>

## [登记发票开具确认](slices/cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a.json)

<a id="cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a--interaction-3fd77e099e0a62a681dcc291f59e39e05c0574194f59a837c2d499503d2d301e"></a>

### 税务开票服务响应《发票开具申请》，开具《电子发票》，并将《发票开具确认》回传给采购方。确认单载明电子发票号码和45元票面金额。

- **角色** `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77`
- **业务前置** `direct-order#invoice`
- **关联任务** [服务端](tasks.md#implementation-task-5da4aa14da9fa89bf0707b301a2265e777c8993c11f68f3137df603b2b8704cf) · [前端对接](tasks.md#implementation-task-82b2d0096e6216e935a0968df4194fc69bdca29d0782850d565e98ed59d4fd89) · [HTTP 验收](tasks.md#implementation-task-1e274a87568a77275663cd1bb13e1f9a44bd9cf03dca54c00bae336482b9b459)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `invoice_number` · `service` · `id` · 禁填 · service-value
- **输入责任** `invoiced_minor` · `service` · `int` · 禁填 · service-value
- **输入责任** `tax_minor` · `service` · `int` · 禁填 · service-value
- **成功结果** `fb73d517-5b34-57b4-8cc2-2eae06bd8d31` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.id` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.confirmed_at` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoice_number` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoiced_minor` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.tax_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** capability.error · 停止当前操作
- **失败与恢复** capability.error · 停止当前操作
- **失败与恢复** capability.error · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a--interaction-3fd77e099e0a62a681dcc291f59e39e05c0574194f59a837c2d499503d2d301e--cb1d6d0e53bea9b78deccbeeed5e354a7b4a1f913d0e50d15deef0083d979cfb"></a>

#### `direct-order#issued`

- **执行角色** `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77`
- **入口操作** `confirmConfirmationInvoice` · `POST /commodity-orders/{contractId}/invoice/confirmation`
- **场景前置** `direct-order#invoice`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /invoice-confirmations/{invoiceConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-06T11:00:00Z"` · `$["id"]` = `"direct-order-issued"` · `$["invoice_number"]` = `"direct-order-invoice"` · `$["invoiced_minor"]` = `4500`
- **拒绝条件** `HTTP 404` `resource.missing` · `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `capability.rejected` · `HTTP 503` `capability.rejected` · `HTTP 502` `capability.rejected` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a--interaction-3fd77e099e0a62a681dcc291f59e39e05c0574194f59a837c2d499503d2d301e--6230621797205e6c5535859f3756a64dde5652d6fcb7bd41c44bb7e672bd14c8"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `direct-order#issued`

- **执行角色** `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77`
- **入口操作** `confirmConfirmationInvoice` · `POST /commodity-orders/{contractId}/invoice/confirmation`
- **场景前置** `direct-order#invoice`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /invoice-confirmations/{invoiceConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-06T11:00:00Z"` · `$["id"]` = `"direct-order-issued"` · `$["invoice_number"]` = `"direct-order-invoice"` · `$["invoiced_minor"]` = `4500`

<a id="cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a--interaction-c36445f720a27208fe33f8adbd2410f7c13164aa8d7e4fbf954da1ee39fb2d90"></a>

### 税务开票服务响应《发票开具申请》，开具《电子发票》，并将《发票开具确认》回传给采购方。确认单载明电子发票号码和150元票面金额。

- **角色** `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77`
- **业务前置** `order-from-quotation#invoice`
- **关联任务** [服务端](tasks.md#implementation-task-5da4aa14da9fa89bf0707b301a2265e777c8993c11f68f3137df603b2b8704cf) · [前端对接](tasks.md#implementation-task-82b2d0096e6216e935a0968df4194fc69bdca29d0782850d565e98ed59d4fd89) · [HTTP 验收](tasks.md#implementation-task-1e274a87568a77275663cd1bb13e1f9a44bd9cf03dca54c00bae336482b9b459)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `invoice_number` · `service` · `id` · 禁填 · service-value
- **输入责任** `invoiced_minor` · `service` · `int` · 禁填 · service-value
- **输入责任** `tax_minor` · `service` · `int` · 禁填 · service-value
- **成功结果** `fb73d517-5b34-57b4-8cc2-2eae06bd8d31` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.id` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.confirmed_at` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoice_number` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.invoiced_minor` · `fb73d517-5b34-57b4-8cc2-2eae06bd8d31.tax_minor`

<a id="cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a--interaction-c36445f720a27208fe33f8adbd2410f7c13164aa8d7e4fbf954da1ee39fb2d90--71d05b36de3a7a4c2545f845488e4b1de0ad96a3307bdd14a400b007ccd944ec"></a>

#### `order-from-quotation#issued`

- **执行角色** `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77`
- **入口操作** `confirmConfirmationInvoice` · `POST /commodity-orders/{contractId}/invoice/confirmation`
- **场景前置** `order-from-quotation#invoice`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /invoice-confirmations/{invoiceConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-03T11:00:00Z"` · `$["id"]` = `"order-from-quotation-issued"` · `$["invoice_number"]` = `"order-from-quotation-invoice"` · `$["invoiced_minor"]` = `15000`

<a id="cap-write-route-confirm-fb73d517-5b34-57b4-8-109efdda0f6b9368e618507c421067cc395ef9b64ed7731597b8634c2fa3585a--interaction-c36445f720a27208fe33f8adbd2410f7c13164aa8d7e4fbf954da1ee39fb2d90--0701fbeaf9043e6d58325dc8e740739307cec8dabb19219e08838fcdcc6555b7"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation#issued`

- **执行角色** `942e3e12-91ff-5c99-8a5d-9e7ca9e33d77`
- **入口操作** `confirmConfirmationInvoice` · `POST /commodity-orders/{contractId}/invoice/confirmation`
- **场景前置** `order-from-quotation#invoice`
- **资源绑定** `contractId` 来自 `order-from-quotation_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /invoice-confirmations/{invoiceConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-07-03T11:00:00Z"` · `$["id"]` = `"order-from-quotation-issued"` · `$["invoice_number"]` = `"order-from-quotation-invoice"` · `$["invoiced_minor"]` = `15000`

<a id="cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2"></a>

## [发起商品询价书](slices/cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2.json)

<a id="cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2--interaction-ab9e07be22282b81a614dbbd8b97097b68a41d037e11d7b086d7b5bae8bf9ecb"></a>

### 询价方（采购企业）向报价方（供货企业）发出《商品询价书》，询问货号 cotton-01 的12件商品如何计价。询价截止时间为7月5日 09:00（UTC）。

- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **关联任务** [服务端](tasks.md#implementation-task-e812150b38459d6ec003fcf5a3fd3bc39fed6ecde3acb51defca3798c30da61c) · [前端对接](tasks.md#implementation-task-acd55bfebcb2bb59905341c0b9dd04eff7b8284dcd4dc4c3fb4582d0f7babce0) · [HTTP 验收](tasks.md#implementation-task-2974a1baf832a2d8a8ca3c786d8e5c335fe0451aa20381053705175fa757891f)
- **输入责任** `sku` · `user` · `id` · 必填
- **输入责任** `quantity` · `user` · `int` · 必填
- **输入责任** `sku_id` · `resource` · `id` · 选填 · 候选资源 `338acb15-acfe-5034-abe7-87c3693f26fc`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.id` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.started_at` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.expired_at` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.quantity` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku_id`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** idempotency.conflict · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/quantity` · 停止当前操作

<a id="cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2--interaction-ab9e07be22282b81a614dbbd8b97097b68a41d037e11d7b086d7b5bae8bf9ecb--6457512cc0b60f11c09d9a4bb011f64036d98a7a944eb32d9b2800d3f52edf20"></a>

#### `order-from-quotation-procurement-negotiation#inquire`

- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `openRfpInquiry` · `POST /inquiries`
- **请求示例** `quantity` = `12` · `sku` = `"cotton-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-quotation`
- **详情读取** `GET /inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T09:00:00Z"` · `$["id"]` = `"order-from-quotation-inquire"` · `$["quantity"]` = `12` · `$["sku"]` = `"cotton-01"` · `$["started_at"]` = `"2026-07-02T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 422` `idempotency.conflict` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/quantity`

<a id="cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2--interaction-ab9e07be22282b81a614dbbd8b97097b68a41d037e11d7b086d7b5bae8bf9ecb--cb3d2362345fec7aa50caa056d3e564708730c1c2da475d86d74c7ddf599542f"></a>

#### `read.context-procurement-negotiation-6d284460912e` / `order-from-quotation-procurement-negotiation#inquire`

- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `openRfpInquiry` · `POST /inquiries`
- **请求示例** `quantity` = `12` · `sku` = `"cotton-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-quotation`
- **详情读取** `GET /inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T09:00:00Z"` · `$["id"]` = `"order-from-quotation-inquire"` · `$["quantity"]` = `12` · `$["sku"]` = `"cotton-01"` · `$["started_at"]` = `"2026-07-02T09:00:00Z"`

<a id="cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2--interaction-cc506e985eb507b023718f93b97690f9576df80fdc8f7f19ac72267bd5103780"></a>

### 询价方（采购企业）向报价方（供货企业）发出《商品询价书》，询问货号 cotton-01 的12件商品如何计价。询价截止时间为7月5日 09:00（UTC）。

- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **关联任务** [服务端](tasks.md#implementation-task-e812150b38459d6ec003fcf5a3fd3bc39fed6ecde3acb51defca3798c30da61c) · [前端对接](tasks.md#implementation-task-acd55bfebcb2bb59905341c0b9dd04eff7b8284dcd4dc4c3fb4582d0f7babce0) · [HTTP 验收](tasks.md#implementation-task-2974a1baf832a2d8a8ca3c786d8e5c335fe0451aa20381053705175fa757891f)
- **输入责任** `sku` · `user` · `id` · 必填
- **输入责任** `quantity` · `user` · `int` · 必填
- **输入责任** `sku_id` · `resource` · `id` · 选填 · 候选资源 `338acb15-acfe-5034-abe7-87c3693f26fc`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.id` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.started_at` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.expired_at` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.quantity` · `c63aa53d-78a7-5476-b9f8-ea0ecdef5d46.sku_id`

<a id="cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2--interaction-cc506e985eb507b023718f93b97690f9576df80fdc8f7f19ac72267bd5103780--aff2b643708d2dc552d1241f0a6b4ce2ba12872c96efd769b13df930e6f0bd38"></a>

#### `order-from-quotation` / `order-from-quotation-procurement-negotiation#inquire`

- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `openRfpInquiry` · `POST /inquiries`
- **请求示例** `quantity` = `12` · `sku` = `"cotton-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-quotation`
- **详情读取** `GET /inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T09:00:00Z"` · `$["id"]` = `"order-from-quotation-inquire"` · `$["quantity"]` = `12` · `$["sku"]` = `"cotton-01"` · `$["started_at"]` = `"2026-07-02T09:00:00Z"`

<a id="cap-write-route-open-c63aa53d-78a7-5476-b9f8-1cb641bd75f53a5ad6486557756020524b235aeb0ac404ad5e97f883699a82b2--interaction-cc506e985eb507b023718f93b97690f9576df80fdc8f7f19ac72267bd5103780--b38aa96ffbee4fbbe28b74d347dde21a20f9c0951d9da179151aacca0e81a7cf"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation-procurement-negotiation#inquire`

- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `openRfpInquiry` · `POST /inquiries`
- **请求示例** `quantity` = `12` · `sku` = `"cotton-01"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection`
- **响应中不可用的关系** `ev:propose-quotation`
- **详情读取** `GET /inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T09:00:00Z"` · `$["id"]` = `"order-from-quotation-inquire"` · `$["quantity"]` = `12` · `$["sku"]` = `"cotton-01"` · `$["started_at"]` = `"2026-07-02T09:00:00Z"`

<a id="cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343"></a>

## [提交商品报价单，回应商品询价书](slices/cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343.json)

<a id="cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343--interaction-14f8051b471120b6af3859a37102b03d65e7165646fcdfde67d11cbedee6be74"></a>

### 报价方就《商品询价书》向询价方提交《商品报价单》，每件12.50元，12件共150元。报价有效至7月4日 11:00（UTC）。

- **角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **业务前置** `order-from-quotation-procurement-negotiation#inquire` · `order-from-quotation-procurement-negotiation#quote#discover`
- **关联任务** [服务端](tasks.md#implementation-task-03a66f20fcc8bba57b449d37d8ca6fb529c6ae3a1fd43bce7b0aa8ffcf56b880) · [前端对接](tasks.md#implementation-task-0e9164b62ef9941888cae7e048112e1d9ac7feed06872bb842321578cf7bd922) · [HTTP 验收](tasks.md#implementation-task-76cc46dc7ba8e90938f34e13b88366c7f82d9cb63280e59f190c0c11e5fc12b8)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `quoted_total_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `unit_price_minor` · `service` · `int` · 禁填 · service-value
- **成功结果** `96dffcf3-4679-57fa-b68e-fb7b80619f3d` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.id` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.started_at` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.expired_at` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.unit_price_minor` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.quoted_total_minor`

<a id="cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343--interaction-14f8051b471120b6af3859a37102b03d65e7165646fcdfde67d11cbedee6be74--97b95f5b69fd10005f6d508085a2bc0d8abd986671752b7b4a52be7da4989be8"></a>

#### `order-from-quotation` / `order-from-quotation-procurement-negotiation#quote`

- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `proposeProposalQuotation` · `POST /inquiries/{inquiryId}/quotation`
- **入口资格** 从 `order-from-quotation-procurement-negotiation#quote#discover` 提供的当前关系 `ev:propose-quotation` 进入
- **场景前置** `order-from-quotation-procurement-negotiation#inquire` · `order-from-quotation-procurement-negotiation#quote#discover`
- **资源绑定** `inquiryId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-commodity-order`
- **详情读取** `GET /quotations/{quotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-04T11:00:00Z"` · `$["id"]` = `"order-from-quotation-quote"` · `$["quoted_total_minor"]` = `15000` · `$["started_at"]` = `"2026-07-02T11:00:00Z"` · `$["unit_price_minor"]` = `1250`

<a id="cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343--interaction-14f8051b471120b6af3859a37102b03d65e7165646fcdfde67d11cbedee6be74--97fd228cc69f4f42f462ecfca3f7577f80b9a5461c465616f8c5cf79b8374403"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation-procurement-negotiation#quote`

- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `proposeProposalQuotation` · `POST /inquiries/{inquiryId}/quotation`
- **入口资格** 从 `order-from-quotation-procurement-negotiation#quote#discover` 提供的当前关系 `ev:propose-quotation` 进入
- **场景前置** `order-from-quotation-procurement-negotiation#inquire` · `order-from-quotation-procurement-negotiation#quote#discover`
- **资源绑定** `inquiryId` 来自 `order-from-quotation_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-commodity-order`
- **详情读取** `GET /quotations/{quotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-04T11:00:00Z"` · `$["id"]` = `"order-from-quotation-quote"` · `$["quoted_total_minor"]` = `15000` · `$["started_at"]` = `"2026-07-02T11:00:00Z"` · `$["unit_price_minor"]` = `1250`

<a id="cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343--interaction-ddb40bb316417387a5828c569db1619bd11e0b3a5bb32f5277a8097471cee23a"></a>

### 报价方就《商品询价书》向询价方提交《商品报价单》，每件12.50元，12件共150元。报价有效至7月4日 11:00（UTC）。

- **角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **业务前置** `order-from-quotation-procurement-negotiation#inquire` · `order-from-quotation-procurement-negotiation#quote#discover`
- **关联任务** [服务端](tasks.md#implementation-task-03a66f20fcc8bba57b449d37d8ca6fb529c6ae3a1fd43bce7b0aa8ffcf56b880) · [前端对接](tasks.md#implementation-task-0e9164b62ef9941888cae7e048112e1d9ac7feed06872bb842321578cf7bd922) · [HTTP 验收](tasks.md#implementation-task-76cc46dc7ba8e90938f34e13b88366c7f82d9cb63280e59f190c0c11e5fc12b8)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `quoted_total_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `unit_price_minor` · `service` · `int` · 禁填 · service-value
- **成功结果** `96dffcf3-4679-57fa-b68e-fb7b80619f3d` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.id` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.started_at` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.expired_at` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.unit_price_minor` · `96dffcf3-4679-57fa-b68e-fb7b80619f3d.quoted_total_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** capability.error · 停止当前操作

<a id="cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343--interaction-ddb40bb316417387a5828c569db1619bd11e0b3a5bb32f5277a8097471cee23a--722b2da75439a9a0e9b6e820cc1d08f08dd384a1a1645603bdc5f71cd1dcdcad"></a>

#### `order-from-quotation-procurement-negotiation#quote`

- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `proposeProposalQuotation` · `POST /inquiries/{inquiryId}/quotation`
- **入口资格** 从 `order-from-quotation-procurement-negotiation#quote#discover` 提供的当前关系 `ev:propose-quotation` 进入
- **场景前置** `order-from-quotation-procurement-negotiation#inquire` · `order-from-quotation-procurement-negotiation#quote#discover`
- **资源绑定** `inquiryId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-commodity-order`
- **详情读取** `GET /quotations/{quotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-04T11:00:00Z"` · `$["id"]` = `"order-from-quotation-quote"` · `$["quoted_total_minor"]` = `15000` · `$["started_at"]` = `"2026-07-02T11:00:00Z"` · `$["unit_price_minor"]` = `1250`
- **拒绝条件** `HTTP 404` `resource.missing` · `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 409` `capability.rejected` · `HTTP 422` `input.forbiddenField` `/expired_at`

<a id="cap-write-route-propose-96dffcf3-4679-57fa-b-16bd4b141c767e3c97e2d19bc943cb5b3fe79f720d98c394dc4e18558ea32343--interaction-ddb40bb316417387a5828c569db1619bd11e0b3a5bb32f5277a8097471cee23a--1ed3e8d11e019179f963402e6a3c28d64946020dea8486252511e99395e541ab"></a>

#### `read.context-procurement-negotiation-6d284460912e` / `order-from-quotation-procurement-negotiation#quote`

- **执行角色** `bcf7ec24-960e-5c7d-b93e-c00e2744e37b`
- **入口操作** `proposeProposalQuotation` · `POST /inquiries/{inquiryId}/quotation`
- **入口资格** 从 `order-from-quotation-procurement-negotiation#quote#discover` 提供的当前关系 `ev:propose-quotation` 进入
- **场景前置** `order-from-quotation-procurement-negotiation#inquire` · `order-from-quotation-procurement-negotiation#quote#discover`
- **资源绑定** `inquiryId` 来自 `order-from-quotation-procurement-negotiation_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-commodity-order`
- **详情读取** `GET /quotations/{quotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-04T11:00:00Z"` · `$["id"]` = `"order-from-quotation-quote"` · `$["quoted_total_minor"]` = `15000` · `$["started_at"]` = `"2026-07-02T11:00:00Z"` · `$["unit_price_minor"]` = `1250`

<a id="cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76"></a>

## [发起货款支付申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76.json)

<a id="cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76--interaction-247e6c8000684c848e2363c92c211adfa9416491bae114cbb2081f1826cc3178"></a>

### 供货方根据《商品订单合同》向采购方发出《货款支付申请》，请付货款150元。付款申请有效至7月3日 13:00（UTC）。

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `order-from-quotation#sign` · `order-from-quotation#bill#discover`
- **关联任务** [服务端](tasks.md#implementation-task-ac3e900a17b21d327491c6454f366c8dabde155145b3ea13131b21502aa7a2ed) · [前端对接](tasks.md#implementation-task-90d649068a6164b1d36496461dc15fd364a9b5ef5659e7b6557bc635eab5ce3a) · [HTTP 验收](tasks.md#implementation-task-e3f3b8a88dbb6d77cd849bc00a19d827f91335209730cee2f35dc504da7d3af4)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.id` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.started_at` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.expired_at`

<a id="cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76--interaction-247e6c8000684c848e2363c92c211adfa9416491bae114cbb2081f1826cc3178--3d20ee409bac985ca4bfd91037449f934fe9a809195c881176a8bc1919607401"></a>

#### `order-from-quotation#bill`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `requestRequestPayment` · `POST /commodity-orders/{contractId}/payment`
- **入口资格** 从 `order-from-quotation#bill#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `order-from-quotation#sign` · `order-from-quotation#bill#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `GET /payment-requests/{paymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-03T13:00:00Z"` · `$["id"]` = `"order-from-quotation-bill"` · `$["started_at"]` = `"2026-07-02T13:00:00Z"`

<a id="cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76--interaction-247e6c8000684c848e2363c92c211adfa9416491bae114cbb2081f1826cc3178--8d463e13eeccbede6b3e063936299498f4259f614ebf09f8c2e5e4237a7e8d85"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation#bill`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `requestRequestPayment` · `POST /commodity-orders/{contractId}/payment`
- **入口资格** 从 `order-from-quotation#bill#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `order-from-quotation#sign` · `order-from-quotation#bill#discover`
- **资源绑定** `contractId` 来自 `order-from-quotation_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `GET /payment-requests/{paymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-03T13:00:00Z"` · `$["id"]` = `"order-from-quotation-bill"` · `$["started_at"]` = `"2026-07-02T13:00:00Z"`

<a id="cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76--interaction-c359b2a07d5516d40d86427cbf4bcd95ec555543e5a46b75e2efc9206b87a850"></a>

### 供货方根据《商品订单合同》向采购方发出《货款支付申请》，请付货款45元。付款申请有效至7月6日 13:00（UTC）。

- **角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **业务前置** `direct-order#sign` · `direct-order#bill#discover`
- **关联任务** [服务端](tasks.md#implementation-task-ac3e900a17b21d327491c6454f366c8dabde155145b3ea13131b21502aa7a2ed) · [前端对接](tasks.md#implementation-task-90d649068a6164b1d36496461dc15fd364a9b5ef5659e7b6557bc635eab5ce3a) · [HTTP 验收](tasks.md#implementation-task-e3f3b8a88dbb6d77cd849bc00a19d827f91335209730cee2f35dc504da7d3af4)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.id` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.started_at` · `50acae6b-003e-5c2e-9fc6-e2c8e62e6e84.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76--interaction-c359b2a07d5516d40d86427cbf4bcd95ec555543e5a46b75e2efc9206b87a850--cec6768d5bb01a49b0ac934fd280262651388fc384eaec23ff98cddea3b6763c"></a>

#### `direct-order#bill`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `requestRequestPayment` · `POST /commodity-orders/{contractId}/payment`
- **入口资格** 从 `direct-order#bill#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `direct-order#sign` · `direct-order#bill#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `GET /payment-requests/{paymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-06T13:00:00Z"` · `$["id"]` = `"direct-order-bill"` · `$["started_at"]` = `"2026-07-05T13:00:00Z"`
- **拒绝条件** `HTTP 404` `resource.missing` · `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-50acae6b-003e-5c2e-9-eacd3fd5196461cfb446f8e6c888881f1e10d4fd9eede18baa90c79065f50f76--interaction-c359b2a07d5516d40d86427cbf4bcd95ec555543e5a46b75e2efc9206b87a850--d34b8f82a5e610c5b5a0dbd5ed6102b9173e3ed65a8c3fb2fc04b35aeae59987"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `direct-order#bill`

- **执行角色** `156330a3-78e1-56eb-a7d0-f5a95e2247e2`
- **入口操作** `requestRequestPayment` · `POST /commodity-orders/{contractId}/payment`
- **入口资格** 从 `direct-order#bill#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `direct-order#sign` · `direct-order#bill#discover`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `GET /payment-requests/{paymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-06T13:00:00Z"` · `$["id"]` = `"direct-order-bill"` · `$["started_at"]` = `"2026-07-05T13:00:00Z"`

<a id="cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183"></a>

## [发起发票开具申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183.json)

<a id="cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183--interaction-20634552bce28c671abc42f6ef72806116453b4a00ad88b42e0b464f0d3abcea"></a>

### 采购方凭《货款支付回执》和《商品交付回执》向供货方提交《发票开具申请》，请求按实付的150元开票。申请有效至7月5日 10:00（UTC）。

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `order-from-quotation#pay` · `order-from-quotation#deliver`
- **关联任务** [服务端](tasks.md#implementation-task-52336e5934e09a3e1b421a576675ee7f7df95aa41393ce7b1ed6238db125346e) · [前端对接](tasks.md#implementation-task-059c6e4348480e53ccd23ea0fcd01f67862cc85455c62ed35c9f2a6c516473f5) · [HTTP 验收](tasks.md#implementation-task-c8faeaa2ff70c763fc48032e3b978229734d05f69c39b0f8e8dcf3cb7c7f514a)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `7396b080-fd2e-5593-b77e-e6100c2181da` · `7396b080-fd2e-5593-b77e-e6100c2181da.id` · `7396b080-fd2e-5593-b77e-e6100c2181da.started_at` · `7396b080-fd2e-5593-b77e-e6100c2181da.expired_at`

<a id="cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183--interaction-20634552bce28c671abc42f6ef72806116453b4a00ad88b42e0b464f0d3abcea--a8091d6a26d232b3d063eeaf384e3e6ca0dd3e482c3195c211acfb691e72d66d"></a>

#### `order-from-quotation#invoice`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestInvoice` · `POST /commodity-orders/{contractId}/invoice`
- **入口资格** 从 `order-from-quotation#pay` 提供的当前关系 `ev:request-invoice` 进入
- **场景前置** `order-from-quotation#pay` · `order-from-quotation#deliver`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-invoice`
- **详情读取** `GET /invoice-requests/{invoiceRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T10:00:00Z"` · `$["id"]` = `"order-from-quotation-invoice"` · `$["started_at"]` = `"2026-07-03T10:00:00Z"`

<a id="cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183--interaction-20634552bce28c671abc42f6ef72806116453b4a00ad88b42e0b464f0d3abcea--3745fda3795f9397bda569ba390bad59c64b8a337101a1f677841342754a578d"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation#invoice`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestInvoice` · `POST /commodity-orders/{contractId}/invoice`
- **入口资格** 从 `order-from-quotation#pay` 提供的当前关系 `ev:request-invoice` 进入
- **场景前置** `order-from-quotation#pay` · `order-from-quotation#deliver`
- **资源绑定** `contractId` 来自 `order-from-quotation_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-invoice`
- **详情读取** `GET /invoice-requests/{invoiceRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T10:00:00Z"` · `$["id"]` = `"order-from-quotation-invoice"` · `$["started_at"]` = `"2026-07-03T10:00:00Z"`

<a id="cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183--interaction-f22727cb20b39b481b4346371a1653d0052b63e58cc998eeb67cd330da1b085c"></a>

### 采购方凭《货款支付回执》和《商品交付回执》向供货方提交《发票开具申请》，请求按实付的45元开票。申请有效至7月8日 10:00（UTC）。

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#pay` · `direct-order#deliver`
- **关联任务** [服务端](tasks.md#implementation-task-52336e5934e09a3e1b421a576675ee7f7df95aa41393ce7b1ed6238db125346e) · [前端对接](tasks.md#implementation-task-059c6e4348480e53ccd23ea0fcd01f67862cc85455c62ed35c9f2a6c516473f5) · [HTTP 验收](tasks.md#implementation-task-c8faeaa2ff70c763fc48032e3b978229734d05f69c39b0f8e8dcf3cb7c7f514a)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `7396b080-fd2e-5593-b77e-e6100c2181da` · `7396b080-fd2e-5593-b77e-e6100c2181da.id` · `7396b080-fd2e-5593-b77e-e6100c2181da.started_at` · `7396b080-fd2e-5593-b77e-e6100c2181da.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183--interaction-f22727cb20b39b481b4346371a1653d0052b63e58cc998eeb67cd330da1b085c--861af879b310c509fd72e82c69f777163b862cd6e86851989e9b2abe6ff1c223"></a>

#### `direct-order#invoice`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestInvoice` · `POST /commodity-orders/{contractId}/invoice`
- **入口资格** 从 `direct-order#pay` 提供的当前关系 `ev:request-invoice` 进入
- **场景前置** `direct-order#pay` · `direct-order#deliver`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-invoice`
- **详情读取** `GET /invoice-requests/{invoiceRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-08T10:00:00Z"` · `$["id"]` = `"direct-order-invoice"` · `$["started_at"]` = `"2026-07-06T10:00:00Z"`
- **拒绝条件** `HTTP 404` `resource.missing` · `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-7396b080-fd2e-5593-b-cd2138dfb5f67ef43955a6a1964787248b521be7d5c63d465bb7c14afb011183--interaction-f22727cb20b39b481b4346371a1653d0052b63e58cc998eeb67cd330da1b085c--aac876bbc3129249da10531af6032699fb67a9887fc23d10cdc64733b5ff987f"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `direct-order#invoice`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestInvoice` · `POST /commodity-orders/{contractId}/invoice`
- **入口资格** 从 `direct-order#pay` 提供的当前关系 `ev:request-invoice` 进入
- **场景前置** `direct-order#pay` · `direct-order#deliver`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-invoice`
- **详情读取** `GET /invoice-requests/{invoiceRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-08T10:00:00Z"` · `$["id"]` = `"direct-order-invoice"` · `$["started_at"]` = `"2026-07-06T10:00:00Z"`

<a id="cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c"></a>

## [发起商品交付申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c.json)

<a id="cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c--interaction-4d77b804c5d27153af0e3389321bc322fc5270d61e99ca1c10afe4c2656d22b7"></a>

### 采购方凭《货款支付回执》向供货方提交《商品交付申请》，请求交付已付款的商品。申请截止时间为7月5日 15:00（UTC）。

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `order-from-quotation#pay`
- **关联任务** [服务端](tasks.md#implementation-task-ed938eb17f61ec6812405059740f89e0f0c65bcd9307cd752185138b6252312c) · [前端对接](tasks.md#implementation-task-25dcac7c2b50676500f83f2684510d0ec32d180e5e62112ba2b282987b22138c) · [HTTP 验收](tasks.md#implementation-task-7ff48fc691874a24cd6019c11a4c29a0ce227784133c2f30f4339152193b1ee5)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `ef856da5-0362-5997-ba39-b1a54a6fdb70` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.id` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.started_at` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.expired_at`

<a id="cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c--interaction-4d77b804c5d27153af0e3389321bc322fc5270d61e99ca1c10afe4c2656d22b7--6ea8146b02e58d7ce4ac03e0747eb1a2abdde3a0dc5a8401050c8f5771816e91"></a>

#### `order-from-quotation#ship`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestDelivery` · `POST /commodity-orders/{contractId}/delivery`
- **入口资格** 从 `order-from-quotation#pay` 提供的当前关系 `ev:request-delivery` 进入
- **场景前置** `order-from-quotation#pay`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-delivery`
- **详情读取** `GET /delivery-requests/{deliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T15:00:00Z"` · `$["id"]` = `"order-from-quotation-ship"` · `$["started_at"]` = `"2026-07-02T15:00:00Z"`

<a id="cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c--interaction-4d77b804c5d27153af0e3389321bc322fc5270d61e99ca1c10afe4c2656d22b7--86d859f1ffc076f5410e2452560c97ffffd0b4f8be64fa4594429022bf666250"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation#ship`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestDelivery` · `POST /commodity-orders/{contractId}/delivery`
- **入口资格** 从 `order-from-quotation#pay` 提供的当前关系 `ev:request-delivery` 进入
- **场景前置** `order-from-quotation#pay`
- **资源绑定** `contractId` 来自 `order-from-quotation_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-delivery`
- **详情读取** `GET /delivery-requests/{deliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-05T15:00:00Z"` · `$["id"]` = `"order-from-quotation-ship"` · `$["started_at"]` = `"2026-07-02T15:00:00Z"`

<a id="cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c--interaction-9638e56fd3af1c67e069048ec63f58d8171ac32e723118b5561d4403edc06d98"></a>

### 采购方凭《货款支付回执》向供货方提交《商品交付申请》，请求交付已付款的商品。申请截止时间为7月8日 15:00（UTC）。

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **业务前置** `direct-order#pay`
- **关联任务** [服务端](tasks.md#implementation-task-ed938eb17f61ec6812405059740f89e0f0c65bcd9307cd752185138b6252312c) · [前端对接](tasks.md#implementation-task-25dcac7c2b50676500f83f2684510d0ec32d180e5e62112ba2b282987b22138c) · [HTTP 验收](tasks.md#implementation-task-7ff48fc691874a24cd6019c11a4c29a0ce227784133c2f30f4339152193b1ee5)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `ef856da5-0362-5997-ba39-b1a54a6fdb70` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.id` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.started_at` · `ef856da5-0362-5997-ba39-b1a54a6fdb70.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c--interaction-9638e56fd3af1c67e069048ec63f58d8171ac32e723118b5561d4403edc06d98--72f9878da9eb77aae7106b3fe2ac1cedeea5b3cbee418bfeb2d03d15ce3586ff"></a>

#### `direct-order#ship`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestDelivery` · `POST /commodity-orders/{contractId}/delivery`
- **入口资格** 从 `direct-order#pay` 提供的当前关系 `ev:request-delivery` 进入
- **场景前置** `direct-order#pay`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-delivery`
- **详情读取** `GET /delivery-requests/{deliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-08T15:00:00Z"` · `$["id"]` = `"direct-order-ship"` · `$["started_at"]` = `"2026-07-05T15:00:00Z"`
- **拒绝条件** `HTTP 404` `resource.missing` · `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-ef856da5-0362-5997-b-327922970a862565acfd5a36921846547643fb7e6423bca1b005ebf24819f13c--interaction-9638e56fd3af1c67e069048ec63f58d8171ac32e723118b5561d4403edc06d98--69c441fd58bc1e529570367491ae1caf366cfba728c46122098a0fe50ae754b9"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `direct-order#ship`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `requestRequestDelivery` · `POST /commodity-orders/{contractId}/delivery`
- **入口资格** 从 `direct-order#pay` 提供的当前关系 `ev:request-delivery` 进入
- **场景前置** `direct-order#pay`
- **资源绑定** `contractId` 来自 `direct-order_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-delivery`
- **详情读取** `GET /delivery-requests/{deliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.delivery-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-07-08T15:00:00Z"` · `$["id"]` = `"direct-order-ship"` · `$["started_at"]` = `"2026-07-05T15:00:00Z"`

<a id="cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d"></a>

## [签署商品订单合同，双方权责自此成立](slices/cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d.json)

<a id="cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d--interaction-c3793baa8b8b4ad5ba485264e3da4bc8f9bcc53e08f17502ae4daaac74a8bc33"></a>

### 询价方在采购磋商渠道接受报价方的《商品报价单》，签署《商品订单合同》，订购12件货号为 cotton-01 的商品。合同单价为12.50元，合计150元。

- **角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **业务前置** `order-from-quotation-procurement-negotiation#quote` · `order-from-quotation#sign#discover`
- **关联任务** [服务端](tasks.md#implementation-task-22479d540b49dc140934e82034c469f50176489772baeba41efc2db3e320d6c5) · [前端对接](tasks.md#implementation-task-b89a82d06543c6a96d01afc7c86a08ab75254b45937c04e4d2fb0d747796ba8e) · [HTTP 验收](tasks.md#implementation-task-f433ea4b47b5225fdd47d698fa1aa59e9a4cfcda706fe4e4d938cec3b201c5ab)
- **输入责任** `sku` · `user` · `id` · 必填
- **输入责任** `quantity` · `user` · `int` · 必填
- **输入责任** `unit_price_minor` · `user` · `int` · 必填
- **输入责任** `total_amount_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/quantity` · 停止当前操作

<a id="cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d--interaction-c3793baa8b8b4ad5ba485264e3da4bc8f9bcc53e08f17502ae4daaac74a8bc33--24adfa4fdda45e8047f74336f73619cec64c540aabab9d45c37a6ba98977319c"></a>

#### `order-from-quotation#sign`

- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `sign-from-proposal.quotationContractCommodityOrder` · `POST /inquiries/{inquiryId}/quotation/commodity-orders`
- **入口资格** 从 `order-from-quotation#sign#discover` 提供的当前关系 `ev:sign-commodity-order` 进入
- **场景前置** `order-from-quotation-procurement-negotiation#quote` · `order-from-quotation#sign#discover`
- **资源绑定** `inquiryId` 来自 `capture_1_0`
- **请求示例** `quantity` = `12` · `sku` = `"cotton-01"` · `unit_price_minor` = `1250`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposal`
- **响应中不可用的关系** `ev:request-delivery` · `ev:request-invoice` · `ev:request-payment`
- **详情读取** `GET /commodity-orders/{contractId}`
- **可读取的响应事实** `$["id"]` = `"order-from-quotation-sign"` · `$["quantity"]` = `12` · `$["signed_at"]` = `"2026-07-02T12:00:00Z"` · `$["sku"]` = `"cotton-01"` · `$["total_amount_minor"]` = `15000` · `$["unit_price_minor"]` = `1250`
- **服务端计算** `total_amount_minor` 订单总价 = 12 × 1250 = 15000（`rule.order-total`）
- **拒绝条件** `HTTP 404` `resource.missing` · `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/total_amount_minor` · `HTTP 422` `input.invalid` `/quantity`

<a id="cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d--interaction-c3793baa8b8b4ad5ba485264e3da4bc8f9bcc53e08f17502ae4daaac74a8bc33--5bd79487a1be047a6c97fc75cf1dbd5d4b348236073474b5ac1defe5dfe7f9c3"></a>

#### `read.context-procurement-negotiation-459f1e9bae1c` / `order-from-quotation#sign`

- **执行角色** `afcb98fa-15d1-5ab4-9b33-78b41085755d`
- **入口操作** `sign-from-proposal.quotationContractCommodityOrder` · `POST /inquiries/{inquiryId}/quotation/commodity-orders`
- **入口资格** 从 `order-from-quotation#sign#discover` 提供的当前关系 `ev:sign-commodity-order` 进入
- **场景前置** `order-from-quotation-procurement-negotiation#quote` · `order-from-quotation#sign#discover`
- **资源绑定** `inquiryId` 来自 `order-from-quotation_capture_1_0`
- **请求示例** `quantity` = `12` · `sku` = `"cotton-01"` · `unit_price_minor` = `1250`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposal`
- **响应中不可用的关系** `ev:request-delivery` · `ev:request-invoice` · `ev:request-payment`
- **详情读取** `GET /commodity-orders/{contractId}`
- **可读取的响应事实** `$["id"]` = `"order-from-quotation-sign"` · `$["quantity"]` = `12` · `$["signed_at"]` = `"2026-07-02T12:00:00Z"` · `$["sku"]` = `"cotton-01"` · `$["total_amount_minor"]` = `15000` · `$["unit_price_minor"]` = `1250`
- **服务端计算** `total_amount_minor` 订单总价 = 12 × 1250 = 15000（`rule.order-total`）

<a id="cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d--interaction-d8166b50035114da9bda9203bc22b159cf8f1cb4a6bcb30c9ab8bac4f0f81675"></a>

### 采购方与供货方签署《商品订单合同》，直接订购3件货号为 cotton-01 的商品。合同单价为15元，合计45元。

- **角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **关联任务** [服务端](tasks.md#implementation-task-22479d540b49dc140934e82034c469f50176489772baeba41efc2db3e320d6c5) · [前端对接](tasks.md#implementation-task-b89a82d06543c6a96d01afc7c86a08ab75254b45937c04e4d2fb0d747796ba8e) · [HTTP 验收](tasks.md#implementation-task-f433ea4b47b5225fdd47d698fa1aa59e9a4cfcda706fe4e4d938cec3b201c5ab)
- **输入责任** `sku` · `user` · `id` · 必填
- **输入责任** `quantity` · `user` · `int` · 必填
- **输入责任** `unit_price_minor` · `user` · `int` · 必填
- **输入责任** `total_amount_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.id` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.signed_at` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.sku` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.quantity` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.unit_price_minor` · `58bdffd7-04fb-5037-9f60-d1ae62f1a4d5.total_amount_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** idempotency.conflict · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/quantity` · 停止当前操作

<a id="cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d--interaction-d8166b50035114da9bda9203bc22b159cf8f1cb4a6bcb30c9ab8bac4f0f81675--88e09fe8279bc0a85d2cde9aa71a76165d0067b4cc0446ef3992b3f77266679a"></a>

#### `direct-order#sign`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `signContractCommodityOrder` · `POST /commodity-orders`
- **请求示例** `quantity` = `3` · `sku` = `"cotton-01"` · `unit_price_minor` = `1500`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:request-delivery` · `ev:request-invoice`
- **响应中不可用的关系** `ev:request-payment`
- **详情读取** `GET /commodity-orders/{contractId}`
- **可读取的响应事实** `$["id"]` = `"direct-order-sign"` · `$["quantity"]` = `3` · `$["signed_at"]` = `"2026-07-05T12:00:00Z"` · `$["sku"]` = `"cotton-01"` · `$["total_amount_minor"]` = `4500` · `$["unit_price_minor"]` = `1500`
- **服务端计算** `total_amount_minor` 订单总价 = 3 × 1500 = 4500（`rule.order-total`）
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 422` `idempotency.conflict` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/total_amount_minor` · `HTTP 422` `input.invalid` `/quantity`

<a id="cap-write-sign-58bdffd7-04fb-5037-9f60-d1ae6-282753dee90865e7e95f8cb05200797fe0962e41131cedc71e5cbeecf94ad88d--interaction-d8166b50035114da9bda9203bc22b159cf8f1cb4a6bcb30c9ab8bac4f0f81675--58ca33f798b98d918195ff6364e2bb35364d0e5174c6a9d1654f5a16117c462c"></a>

#### `read.context-commodity-order-6c9ecf5e9388` / `direct-order#sign`

- **执行角色** `7e478f09-9208-5ddf-92c7-d48551a25827`
- **入口操作** `signContractCommodityOrder` · `POST /commodity-orders`
- **请求示例** `quantity` = `3` · `sku` = `"cotton-01"` · `unit_price_minor` = `1500`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:request-delivery` · `ev:request-invoice`
- **响应中不可用的关系** `ev:request-payment`
- **详情读取** `GET /commodity-orders/{contractId}`
- **可读取的响应事实** `$["id"]` = `"direct-order-sign"` · `$["quantity"]` = `3` · `$["signed_at"]` = `"2026-07-05T12:00:00Z"` · `$["sku"]` = `"cotton-01"` · `$["total_amount_minor"]` = `4500` · `$["unit_price_minor"]` = `1500`
- **服务端计算** `total_amount_minor` 订单总价 = 3 × 1500 = 4500（`rule.order-total`）

## 计划缺口

- Service discovery has no separate domain implementation.
