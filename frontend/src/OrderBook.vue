<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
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

type Source = typeof sources[number]['value']
const source = ref<Source>('all')
const heading = ref<HTMLElement>()
const selected = ref(props.signed?._links.self.href)
const justSigned = ref(!!props.signed)
const pages = ref(props.signed ? [] : [firstPage()])
let returnRowId: string | undefined

const { data: collection, error: listError, reload: reloadList } = useResource<Orders>(
  () => props.role,
  () => pages.value.at(-1) ?? '',
)
const { data: order, error: detailError, reload: reloadDetail } = useResource<Order>(
  () => props.role,
  () => selected.value ?? '',
)
const rows = computed(() => collection.value?._embedded['ev:commodity-orders'])
const next = computed(() => collection.value?._links.next?.href)
const error = computed(() => selected.value ? detailError.value : listError.value)

function firstPage() {
  const url = new URL(props.href, window.location.origin)
  url.searchParams.set('source', source.value)
  return url.href
}

function selectSource(value: Source) {
  source.value = value
  pages.value = [firstPage()]
}

function refresh() {
  if (pages.value.length === 1) reloadList()
  else pages.value = [firstPage()]
}

function retry() {
  if (selected.value) reloadDetail()
  else reloadList()
  heading.value?.focus()
}

function turnPage(direction: 'prev' | 'next') {
  if (direction === 'prev' && pages.value.length > 1) pages.value.pop()
  else if (direction === 'next' && next.value) pages.value.push(next.value)
  else return
  heading.value?.focus()
}

function rowId(id: string) {
  return 'order-row-' + id
}

async function open(id: string, href: string) {
  returnRowId = rowId(id)
  selected.value = href
  await nextTick()
  heading.value?.focus()
}

async function back() {
  selected.value = undefined
  justSigned.value = false
  if (!pages.value.length) pages.value = [firstPage()]
  await nextTick()
  if (!heading.value) return
  const target = (returnRowId ? document.getElementById(returnRowId) : null) ?? heading.value
  target.focus()
  returnRowId = undefined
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
      <button v-if="selected" type="button" class="text-action" @click="back">
        <ArrowLeft aria-hidden="true" />返回列表
      </button>
      <button v-else type="button" class="text-action" @click="refresh">
        <RefreshCw aria-hidden="true" />刷新
      </button>
    </div>
    <fieldset v-if="!selected" class="order-sources">
      <legend>签约来源</legend>
      <div class="source-options">
        <label v-for="option in sources" :key="option.value" class="source-option">
          <input type="radio" name="order-source" :value="option.value" :checked="source === option.value"
            @change="selectSource(option.value)" />{{ option.label }}
        </label>
      </div>
    </fieldset>
    <div v-if="justSigned" class="success" role="status">
      <CircleCheck aria-hidden="true" />订单合同签署成功
    </div>
    <div :role="justSigned ? undefined : 'status'">
      <p v-if="!error && !(selected ? order : collection)" class="feedback">正在读取订单…</p>
      <div v-else-if="!selected && rows?.length === 0" class="feedback empty">
        <img src="/orders.svg" alt="" width="156" height="116" />
        <h3>{{ source === 'all' ? '还没有已签署的订单' : '没有符合该签约来源的订单' }}</h3>
        <p v-if="source === 'all'" class="muted">签署后，可在这里查看合同金额和签订时间。</p>
        <p v-else class="muted">可更改签约来源继续查找。</p>
      </div>
      <span v-else-if="selected && order && !justSigned" class="visually-hidden">订单详情已加载</span>
      <span v-else-if="!selected && rows?.length" class="visually-hidden">
        第 {{ pages.length }} 页，本页 {{ rows.length }} 笔订单
      </span>
    </div>
    <div v-if="error" class="feedback">
      <p role="alert">订单读取失败：{{ error }}</p>
      <button type="button" class="text-action" @click="retry">重试</button>
    </div>
    <OrderReceipt v-else-if="selected && order" :order="order" />
    <template v-else-if="!selected && rows">
      <ul v-if="rows.length" aria-label="已签署的订单">
        <li v-for="item in rows" :key="item.id">
          <button :id="rowId(item.id)" class="row" type="button" @click="open(item.id, item._links.self.href)">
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
      <nav v-if="pages.length > 1 || next" aria-label="订单翻页">
        <button type="button" class="text-action" :disabled="pages.length === 1" @click="turnPage('prev')">
          <ChevronLeft aria-hidden="true" />上一页
        </button>
        第 {{ pages.length }} 页
        <button type="button" class="text-action" :disabled="!next" @click="turnPage('next')">
          下一页<ChevronRight aria-hidden="true" />
        </button>
      </nav>
    </template>
  </section>
</template>
