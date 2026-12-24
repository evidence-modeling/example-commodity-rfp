<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { ArrowLeft, ChevronLeft, ChevronRight, CircleCheck, ClipboardList, Package, RefreshCw } from '@lucide/vue'
import { apiPath, type Order, type Orders, type Role } from './api'
import { dateTime, money } from './format'
import { useResource } from './useResource'
import { useDocumentLink } from './useDocumentLink'
import OrderReceipt from './OrderReceipt.vue'
import FulfillmentTimeline from './FulfillmentTimeline.vue'

const props = defineProps<{ role: Role; signed?: string | null }>()
const busy = defineModel<boolean>('busy', { required: true })
const ordersPath = '/app/orders'
const heading = ref<HTMLElement>()
const rowButtons = ref<HTMLButtonElement[]>([])
let returnTo: string | undefined
const draft = ref('')
const activeSku = ref('')
const pages = ref([ordersPath])
const selected = useDocumentLink('/commodity-orders')
if (props.signed) selected.value = props.signed
const justSigned = ref(props.signed !== undefined)
const { data, error, reload } = useResource<Orders | Order>(
  () => props.role,
  () => selected.value || pages.value[pages.value.length - 1],
)
const collection = computed(() => data.value && '_embedded' in data.value ? data.value : undefined)
const order = computed(() => data.value && 'id' in data.value ? data.value : undefined)
const rows = computed(() => collection.value?._embedded['ev:commodity-orders'])
const next = computed(() => collection.value?._links.next?.href)

function firstPage(sku = activeSku.value) {
  activeSku.value = sku
  pages.value = [sku ? `${ordersPath}?${new URLSearchParams({ sku })}` : ordersPath]
  reload()
}

function applySearch(value: string) {
  draft.value = value.trim()
  firstPage(draft.value)
}

async function focusHeading() {
  await nextTick()
  heading.value?.focus()
}

function turnPage(href?: string) {
  if (href) pages.value.push(href)
  else pages.value.pop()
  void focusHeading()
}

function open(href?: string, signed = false) {
  if (href) returnTo = signed ? undefined : href
  else draft.value = activeSku.value
  justSigned.value = signed
  selected.value = href ?? ''
  if (signed) reload()
  void focusHeading()
}

watch(collection, page => {
  if (!page || !returnTo) return
  if (document.activeElement === heading.value) {
    rowButtons.value.find(button => button.dataset.href === returnTo)?.focus()
  }
  returnTo = undefined
}, { flush: 'post' })

function retry() {
  reload()
  void focusHeading()
}

watch(() => props.signed, signed => {
  if (signed !== undefined) open(signed ?? undefined, true)
})
onMounted(() => {
  if (selected.value) heading.value?.focus()
})
</script>

<template>
  <section class="panel book" aria-labelledby="book-title">
    <div class="heading">
      <h2 id="book-title" ref="heading" tabindex="-1">
        <ClipboardList aria-hidden="true" />{{ selected ? '订单详情' : '订单列表' }}
      </h2>
      <button v-if="selected" type="button" class="text-action" :disabled="busy" @click="open()">
        <ArrowLeft aria-hidden="true" />返回列表
      </button>
      <button v-else type="button" class="text-action" @click="firstPage()">
        <RefreshCw aria-hidden="true" />刷新
      </button>
    </div>
    <template v-if="!selected">
      <form class="order-search" role="search" aria-label="订单筛选" method="get" :action="apiPath(ordersPath)"
        @submit.prevent="applySearch(draft)">
        <div class="order-search-field">
          <label for="order-sku">货号</label>
          <input id="order-sku" v-model="draft" name="sku" type="text" autocomplete="off" autocapitalize="none"
            autocorrect="off" spellcheck="false" enterkeyhint="search" />
        </div>
        <div class="order-search-actions">
          <button type="submit" class="primary">查询</button>
          <button type="button" class="text-action" @click="applySearch('')">清空</button>
        </div>
      </form>
      <p class="muted order-count" role="status">{{ collection ? `共 ${collection.total} 笔` : '' }}</p>
    </template>
    <div v-if="justSigned" class="success" role="status">
      <CircleCheck aria-hidden="true" />订单合同签署成功
    </div>
    <div v-if="error" class="feedback">
      <p role="alert">{{ error }}</p>
      <button type="button" class="text-action" @click="retry">重试</button>
      <button v-if="!selected && pages.length > 1" type="button" class="text-action"
        @click="applySearch(activeSku); focusHeading()">返回第一页</button>
    </div>
    <template v-else-if="order">
      <OrderReceipt :order="order" />
      <FulfillmentTimeline :key="order.id" v-model:busy="busy" :order="order" :role="role" />
    </template>
    <template v-else-if="collection">
      <ul v-if="rows?.length" role="list" aria-label="已签署的订单">
        <li v-for="item in rows" :key="item.id">
          <button ref="rowButtons" class="row" type="button" :data-href="item._links.self.href" @click="open(item._links.self.href)">
            <span class="item-icon"><Package aria-hidden="true" /></span>
            <span class="identity"><strong>{{ item.sku }}</strong><span>{{ item.id }}</span></span>
            <span class="amount">
              <strong>{{ money(item.total_amount_minor) }}</strong>
              <span class="order-meta">
                <span>{{ item.quantity }} 件</span>
                <time :datetime="item.signed_at">{{ dateTime(item.signed_at) }}</time>
              </span>
            </span>
            <ChevronRight aria-hidden="true" />
          </button>
        </li>
      </ul>
      <div v-else class="feedback empty">
        <img src="/orders.svg" alt="" width="156" height="116" />
        <h3>{{ pages.length > 1 ? '此页没有订单' : activeSku ? '没有匹配的订单' : '还没有订单' }}</h3>
        <p v-if="pages.length === 1 && !activeSku" class="muted">签署后，可在这里查看合同金额和签订时间。</p>
      </div>
    </template>
    <p v-else class="feedback">正在读取订单…</p>
    <nav v-if="!selected && (pages.length > 1 || next)" aria-label="订单翻页">
      <button type="button" class="text-action" :disabled="pages.length === 1" @click="turnPage()">
        <ChevronLeft aria-hidden="true" />上一页
      </button>
      <span>第 {{ pages.length }} 页</span>
      <button type="button" class="text-action" :disabled="!next" @click="turnPage(next)">
        下一页<ChevronRight aria-hidden="true" />
      </button>
    </nav>
  </section>
</template>
