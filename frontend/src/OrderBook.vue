<script setup lang="ts">
import { computed, nextTick, onMounted, ref, shallowRef } from 'vue'
import { ArrowLeft, ChevronLeft, ChevronRight, CircleCheck, ClipboardList, Package, RefreshCw } from '@lucide/vue'
import { type Order, type Orders, type Role } from './api'
import { dateTime, money } from './format'
import { useResource } from './useResource'
import OrderReceipt from './OrderReceipt.vue'

const props = defineProps<{ role: Role; href: string; signed?: Order }>()
const sources = [
  { value: 'all', label: '全部' },
  { value: 'direct', label: '直接签约' },
  { value: 'quotation', label: '按报价签约' },
] as const
type Source = (typeof sources)[number]['value']

const heading = ref<HTMLElement>()
const page = shallowRef<{ source: Source; trail: string[] }>({ source: 'all', trail: [] })
const selected = shallowRef<{ href: string; orderId?: string } | undefined>(
  props.signed && { href: props.signed._links.self.href },
)
const rowId = (orderId: string) => `order-row-${orderId}`
const justSigned = ref(!!props.signed)
const source = computed({
  get: () => page.value.source,
  set: (value: Source) => { if (value !== page.value.source) page.value = { source: value, trail: [] } },
})
const pageNumber = computed(() => page.value.trail.length + 1)
const listHref = computed(() => {
  const { source, trail } = page.value
  if (trail.length) return trail[trail.length - 1]
  const url = new URL(props.href, window.location.origin)
  url.searchParams.delete('cursor')
  url.searchParams.set('source', source)
  return url.href
})
const { data: collection, error: listError, reload: reloadList } = useResource<Orders>(
  () => props.role, () => justSigned.value ? '' : listHref.value,
)
const { data: order, error: detailError, reload: reloadDetail } = useResource<Order>(
  () => props.role, () => selected.value?.href ?? '',
)
const items = computed(() => collection.value?._embedded['ev:commodity-orders'])
const nextHref = computed(() => collection.value?._links.next?.href)
const emptyText = '没有符合当前条件的订单'
const listStatus = computed(() => {
  if (listError.value) return ''
  if (!items.value) return '正在读取订单…'
  return items.value.length ? `第 ${pageNumber.value} 页，${items.value.length} 笔订单` : emptyText
})

async function focusHeading() {
  await nextTick()
  heading.value?.focus()
}

function openOrder(href: string, orderId: string) {
  selected.value = { href, orderId }
  void focusHeading()
}

async function backToList() {
  const orderId = selected.value?.orderId
  selected.value = undefined
  justSigned.value = false
  await nextTick()
  const trigger = orderId ? document.getElementById(rowId(orderId)) : null
  if (trigger) trigger.focus()
  else heading.value?.focus()
}

function refreshList() {
  if (page.value.trail.length) page.value = { source: source.value, trail: [] }
  else reloadList()
}

function turnPage(direction: 'previous' | 'next') {
  const { source, trail } = page.value
  const next = nextHref.value
  if (direction === 'next' && next) page.value = { source, trail: [...trail, next] }
  else if (direction === 'previous' && trail.length) page.value = { source, trail: trail.slice(0, -1) }
  else return
  void focusHeading()
}

function retry(readAgain: () => void) {
  readAgain()
  void focusHeading()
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
      <button v-if="selected" type="button" class="text-action" @click="backToList">
        <ArrowLeft aria-hidden="true" />返回列表
      </button>
      <button v-else type="button" class="text-action" @click="refreshList">
        <RefreshCw aria-hidden="true" />刷新
      </button>
    </div>
    <template v-if="selected">
      <div v-if="justSigned" class="success" role="status">
        <CircleCheck aria-hidden="true" />订单合同签署成功
      </div>
      <div v-if="detailError" class="feedback" role="alert">
        <p>订单详情读取失败。{{ detailError }}</p>
        <button type="button" class="text-action" @click="retry(reloadDetail)">重试</button>
      </div>
      <OrderReceipt v-else-if="order" :order="order" />
      <p v-else class="feedback" :role="justSigned ? undefined : 'status'">正在读取订单详情…</p>
    </template>
    <div v-else>
      <fieldset class="order-source">
        <legend>签约来源</legend>
        <div class="order-source-options">
          <label v-for="option in sources" :key="option.value">
            <input v-model="source" type="radio" name="order-source" :value="option.value" />{{ option.label }}
          </label>
        </div>
      </fieldset>
      <p role="status" class="order-list-status" :class="{ feedback: !collection && !listError }">{{ listStatus }}</p>
      <div v-if="listError" class="feedback" role="alert">
        <p>订单读取失败。{{ listError }}</p>
        <button type="button" class="text-action" @click="retry(reloadList)">重试</button>
      </div>
      <template v-else-if="items">
        <ul v-if="items.length" aria-label="已签署的订单">
          <li v-for="item in items" :key="item.id">
            <button :id="rowId(item.id)" class="row" type="button" @click="openOrder(item._links.self.href, item.id)">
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
          <h3>{{ emptyText }}</h3>
          <p class="muted">可切换签约来源查看其他订单。</p>
        </div>
        <nav v-if="pageNumber > 1 || nextHref" aria-label="订单翻页">
          <button type="button" class="text-action" :disabled="pageNumber === 1" @click="turnPage('previous')">
            <ChevronLeft aria-hidden="true" />上一页
          </button>
          第 {{ pageNumber }} 页
          <button v-if="nextHref" type="button" class="text-action" @click="turnPage('next')">
            下一页<ChevronRight aria-hidden="true" />
          </button>
        </nav>
      </template>
    </div>
  </section>
</template>
