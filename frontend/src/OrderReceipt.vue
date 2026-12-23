<script setup lang="ts">
import type { Order } from './api'
import { dateTime, money } from './format'

defineProps<{ order: Order }>()
</script>

<template>
  <div class="receipt">
    <div class="heading"><h3>{{ order.sku }}</h3><span class="badge">已签署</span></div>
    <dl>
      <dt id="order-id-label">凭证编号</dt><dd aria-labelledby="order-id-label">{{ order.id }}</dd>
      <dt>签订时间</dt><dd><time :datetime="order.signed_at">{{ dateTime(order.signed_at) }}</time></dd>
      <dt>订购数量</dt><dd>{{ order.quantity }} 件</dd>
      <dt>每件单价</dt><dd>{{ money(order.unit_price_minor) }}</dd>
    </dl>
    <div class="estimate"><span>订单总价</span><strong>{{ money(order.total_amount_minor) }}</strong></div>
  </div>
</template>
