<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ArrowUpRight, ChevronRight, ClipboardList, FilePenLine, RefreshCw } from '@lucide/vue'
import { inquiryRoles, roles, type Root } from './api'
import { dateTime } from './format'
import { useResource } from './useResource'

const actions = {
  'ev:propose-quotation': '提交报价',
  'ev:sign-commodity-order': '按报价签约',
  'ev:proposals': '查看报价',
  'ev:request-payment': '申请付款',
  'ev:request-delivery': '申请交付',
  'ev:request-invoice': '申请开票',
  'ev:confirm-payment': '确认付款',
  'ev:confirm-delivery': '确认交付',
  'ev:confirm-invoice': '确认开票',
}
type Task = { id: string; sku: string; rel: keyof typeof actions; href: string; at: string; deadline: string | null }
const props = defineProps<{ actor: number }>()
const orders = ref(false)
const quoted = ref(false)
const buyer = computed(() => props.actor === 0)
const role = computed(() => (orders.value ? roles : inquiryRoles)[props.actor])
watch(role, () => { quoted.value = false })
const showOffers = computed(() => buyer.value && !orders.value && quoted.value)
const title = computed(() => orders.value ? '履约待办' : showOffers.value ? '已获报价' : buyer.value ? '可签约报价' : '可报价询价')
const list = computed(() => orders.value ? '/' : '/?view=inquiries')
const { data: root, error: rootError, reload: reloadRoot } = useResource<Root>(() => role.value, () => '/')
const { data, error, reload } = useResource<{ total: number; items: Task[] }>(
  () => role.value,
  () => showOffers.value ? '/app/workspace?filter=quoted' : '/app/workspace',
)

function detail(href: string) {
  const url = new URL(list.value, location.origin)
  url.searchParams.set('item', href)
  return url.pathname + url.search
}
</script>

<template>
  <div class="desk">
    <div class="scope" role="group" aria-label="待办范围">
      <button type="button" :aria-pressed="!orders" @click="orders = false">询价待办</button>
      <button type="button" :aria-pressed="orders" @click="orders = true">订单待办</button>
    </div>
    <div class="workspace desk-layout">
      <section class="panel book" aria-label="工作台清单">
        <div class="heading">
          <h2><ClipboardList aria-hidden="true" />{{ title }}</h2>
          <button class="text-action" type="button" @click="reload"><RefreshCw aria-hidden="true" />刷新</button>
        </div>
        <div v-if="buyer && !orders" class="filters" role="group" aria-label="报价筛选">
          <button type="button" :aria-pressed="!quoted" @click="quoted = false">可签约</button>
          <button type="button" :aria-pressed="quoted" @click="quoted = true">已获报价</button>
        </div>
        <p v-if="showOffers" class="muted note">包含已签约或已过期的报价。打开原单据查看当前可用操作。</p>
        <div v-if="error" class="feedback">
          <p role="alert">清单读取失败。{{ error }}</p>
          <button type="button" class="text-action" @click="reload">重试</button>
        </div>
        <template v-else-if="data">
          <p class="muted note" role="status">共 {{ data.total }} 项<span v-if="data.total > data.items.length">，仅显示前 {{ data.items.length }} 项</span></p>
          <ul v-if="data.items.length" role="list">
            <li v-for="item in data.items" :key="item.id + item.rel">
              <a class="row" :href="detail(item.href)">
                <span class="item-icon"><FilePenLine aria-hidden="true" /></span>
                <span class="identity"><strong>{{ item.sku }}</strong><span>{{ item.id }}</span></span>
                <span class="amount">
                  <strong>{{ actions[item.rel] }}</strong>
                  <time :datetime="item.deadline ?? item.at">{{ item.deadline ? '截止' : '关联时间' }} {{ dateTime(item.deadline ?? item.at) }}</time>
                </span>
                <ChevronRight aria-hidden="true" />
              </a>
            </li>
          </ul>
          <div v-else class="feedback empty">
            <img src="/orders.svg" alt="" width="156" height="116" />
            <h3>{{ showOffers ? '暂未收到报价' : '当前没有待办' }}</h3>
            <p>仍可从{{ orders ? '订单' : '询价' }}列表查看历史单据。</p>
          </div>
        </template>
        <p v-else class="feedback" role="status">正在读取{{ title }}…</p>
      </section>
      <aside class="panel shortcuts" aria-label="业务入口">
        <h2>业务入口</h2>
        <p class="muted">{{ orders ? '仅显示当前订单身份下的履约事项。' : buyer ? '从报价进入询价详情，核对条款后签约。' : '仅显示当前身份可报价的询价。' }}</p>
        <div v-if="rootError" role="alert">{{ rootError }} <button type="button" class="text-action" @click="reloadRoot">重读入口</button></div>
        <template v-else-if="root">
          <a v-if="root._links['ev:open-inquiry']" href="/?view=inquiries#sign-title">发起询价<ArrowUpRight aria-hidden="true" /></a>
          <a v-if="buyer && root._links['ev:sign-commodity-order']" href="/#sign-title">直接签约<ArrowUpRight aria-hidden="true" /></a>
          <a v-if="root._links['ev:inquiries'] || root._links['ev:commodity-orders']" :href="list">
            {{ orders ? '订单列表' : '询价列表' }}<ChevronRight aria-hidden="true" />
          </a>
        </template>
        <p v-else class="muted">正在读取入口…</p>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.scope, .filters { display: flex; align-items: center; gap: .5rem; }
.scope { margin-block-end: 1.25rem; border-bottom: 1px solid var(--line); }
.scope button { padding-inline: 1rem; border-bottom: 3px solid transparent; border-radius: 0; }
.scope [aria-pressed=true] { border-color: currentColor; color: var(--accent); font-weight: 650; }
.filters { margin-block-start: .75rem; }
.filters button { padding-inline: 1rem; border-radius: 2rem; min-block-size: 2.75rem; font-size: .9rem; }
.filters [aria-pressed=true] { background: #fcece6; color: #943411; font-weight: 650; }
a { color: inherit; text-decoration: none; }
.note { margin-block-start: .875rem; }
.amount strong { color: var(--accent); }
.shortcuts { display: grid; gap: 1rem; }
.shortcuts a { display: flex; justify-content: space-between; align-items: center; min-block-size: 3rem; border-top: 1px solid var(--line); padding-block-start: .75rem; font-weight: 600; }
.shortcuts a:hover, .row:hover .identity strong { color: var(--accent); text-decoration: underline; }
@media (min-width: 54rem) {
  .desk-layout { grid-template-columns: minmax(0, 1fr) 18rem; }
}
</style>
