<script setup lang="ts">
import { computed, ref, shallowRef, watchEffect } from 'vue'
import { RefreshCw, ShoppingBag, Store } from '@lucide/vue'
import { inquiryRoles, roles, type Order, type Root } from './api'
import InquiryDesk from './InquiryDesk.vue'
import { useResource } from './useResource'
import PurchaseForm from './PurchaseForm.vue'
import OrderBook from './OrderBook.vue'
import TaskDesk from './TaskDesk.vue'

const view = new URLSearchParams(location.search).get('view')
const inquiries = view === 'inquiries'
const workspace = view === 'workspace'
const actor = ref(sessionStorage.getItem('actor') === 'supplier' ? 1 : 0)
const title = computed(() => workspace ? (actor.value ? '供货工作台' : '采购工作台') : inquiries ? '询价与报价' : '商品订单')
watchEffect(() => { document.title = title.value + ' · 采供台' })
const role = computed(() => (inquiries ? inquiryRoles : roles)[actor.value])
const busy = ref(false)
const signed = shallowRef<Order>()
const { data: root, error, reload } = useResource<Root>(() => role.value, () => workspace ? '' : '/')

function changeRole(index: number) {
  if (actor.value === index) return
  signed.value = undefined
  if (!workspace && !inquiries) history.replaceState(null, '', '/')
  actor.value = index
  sessionStorage.setItem('actor', index === 1 ? 'supplier' : 'buyer')
}
</script>

<template>
  <header class="topbar">
    <div class="shell">
      <div class="brand"><img src="/mark.svg" alt="" width="36" height="36" />采供台</div>
      <nav class="sections" aria-label="业务导航">
        <a href="/?view=workspace" :aria-current="workspace ? 'page' : undefined">工作台</a>
        <a href="/" :aria-current="!workspace && !inquiries ? 'page' : undefined">商品订单</a>
        <a href="/?view=inquiries" :aria-current="inquiries ? 'page' : undefined">询价与报价</a>
      </nav>
      <div class="switcher" role="group" aria-label="切换角色">
        <button v-for="(item, index) in roles" :key="item.id" type="button" :aria-pressed="index === actor"
          :disabled="busy" @click="changeRole(index)">
          <component :is="item === roles[0] ? ShoppingBag : Store" aria-hidden="true" />{{ item.name }}
        </button>
      </div>
    </div>
  </header>
  <main class="shell">
    <h1>{{ title }}</h1>
    <TaskDesk v-if="workspace" :actor="actor" />
    <div v-else-if="error" class="panel feedback" role="alert">
      {{ error }}<button type="button" class="text-action" @click="reload"><RefreshCw />重新连接</button>
    </div>
    <p v-else-if="!root" role="status">正在读取{{ role.name }}的操作权限…</p>
    <InquiryDesk v-else-if="inquiries" :key="role.id" v-model:busy="busy" :role="role"
      :order-role="roles[actor]" :root="root" />
    <div v-else class="workspace" :class="{ split: root._links['ev:sign-commodity-order'] }">
      <PurchaseForm v-if="root._links['ev:sign-commodity-order']" :key="role.id"
        v-model:busy="busy" :role="role" :href="root._links['ev:sign-commodity-order'].href"
        @signed="signed = $event" />
      <OrderBook v-if="root._links['ev:commodity-orders']" :key="role.id" v-model:busy="busy" :role="role" :signed="signed" />
      <p v-else class="panel feedback">当前角色暂无订单查看权限。</p>
    </div>
  </main>
</template>
