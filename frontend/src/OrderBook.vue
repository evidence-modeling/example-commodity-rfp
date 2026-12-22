<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ArrowLeft, ChevronLeft, ChevronRight, CircleCheck, ClipboardList, Package, RefreshCw } from '@lucide/vue'
import { type Order, type Orders, type Role } from './api'
import { dateTime, money } from './format'
import { useResource } from './useResource'

const props = defineProps<{ role: Role; href: string; signed?: Order }>()
const heading = ref<HTMLElement>()
const pages = ref([props.href])
const selected = ref(props.signed?._links.self.href)
const justSigned = ref(!!props.signed)
const { data, error, reload } = useResource<Orders | Order>(
  () => props.role,
  () => selected.value ?? pages.value[pages.value.length - 1],
)
const collection = computed(() => data.value && '_embedded' in data.value ? data.value : undefined)
const order = computed(() => data.value && 'id' in data.value ? data.value : undefined)

function open(href?: string) {
  justSigned.value = false
  selected.value = href
  heading.value?.focus()
}

onMounted(() => {
  if (justSigned.value) heading.value?.focus()
})
</script>

<template>
  <section class="panel book" aria-labelledby="book-title">
    <div class="heading">
      <h2 id="book-title" ref="heading" tabindex="-1">
        <ClipboardList aria-hidden="true" />{{ selected ? '订单详情' : '订单列表' }}
      </h2>
      <button v-if="selected" type="button" class="text-action" @click="open()">
        <ArrowLeft aria-hidden="true" />返回列表
      </button>
      <button v-else type="button" class="text-action" @click="pages = [href]; reload()">
        <RefreshCw aria-hidden="true" />刷新
      </button>
    </div>
    <div v-if="justSigned" class="success" role="status">
      <CircleCheck aria-hidden="true" />订单合同签署成功
    </div>
    <div v-if="error" role="alert" class="feedback">
      {{ error }}<button type="button" class="text-action" @click="reload">重试</button>
    </div>
    <div v-else-if="order" class="receipt">
      <div class="heading"><h3>{{ order.sku }}</h3><span class="badge">已签署</span></div>
      <dl>
        <dt id="order-id-label">凭证编号</dt><dd aria-labelledby="order-id-label">{{ order.id }}</dd>
        <dt>签订时间</dt><dd><time :datetime="order.signed_at">{{ dateTime(order.signed_at) }}</time></dd>
        <dt>订购数量</dt><dd>{{ order.quantity }} 件</dd>
        <dt>每件单价</dt><dd>{{ money(order.unit_price_minor) }}</dd>
      </dl>
      <div class="estimate"><span>订单总价</span><strong>{{ money(order.total_amount_minor) }}</strong></div>
    </div>
    <template v-else-if="collection">
      <ul v-if="collection._embedded['ev:commodity-orders'].length" aria-label="已签署的订单">
        <li v-for="item in collection._embedded['ev:commodity-orders']" :key="item.id">
          <button class="row" type="button" @click="open(item._links.self.href)">
            <span class="item-icon"><Package aria-hidden="true" /></span>
            <span class="identity"><strong>{{ item.sku }}</strong><span>{{ item.id }}</span></span>
            <span class="amount">
              <strong>{{ item.total_amount_minor == null ? '查看详情' : money(item.total_amount_minor) }}</strong>
              <time v-if="item.signed_at" :datetime="item.signed_at">{{ dateTime(item.signed_at) }}</time>
            </span>
            <ChevronRight aria-hidden="true" />
          </button>
        </li>
      </ul>
      <div v-else class="feedback empty">
        <img src="/orders.svg" alt="" width="156" height="116" />
        <h3>还没有已签署的订单</h3>
        <p class="muted">签署后，可在这里查看合同金额和签订时间。</p>
      </div>
      <nav v-if="pages.length > 1 || collection._links.next" aria-label="订单翻页">
        <button type="button" class="text-action" :disabled="pages.length === 1" @click="pages.pop()">
          <ChevronLeft aria-hidden="true" />上一页
        </button>
        第 {{ pages.length }} 页
        <button type="button" class="text-action" :disabled="!collection._links.next"
          @click="collection._links.next && pages.push(collection._links.next.href)">
          下一页<ChevronRight aria-hidden="true" />
        </button>
      </nav>
    </template>
    <p v-else class="feedback" aria-live="polite">正在读取订单…</p>
  </section>
</template>
