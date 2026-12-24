<script setup lang="ts">
import { computed, ref, shallowRef } from 'vue'
import { RefreshCw, ShoppingBag, Store } from '@lucide/vue'
import { inquiryRoles, roles, type Order, type Root } from './api'
import InquiryDesk from './InquiryDesk.vue'
import { useResource } from './useResource'
import PurchaseForm from './PurchaseForm.vue'
import OrderBook from './OrderBook.vue'

const inquiries = new URLSearchParams(location.search).get('view') === 'inquiries'
const title = inquiries ? '询价与报价' : '商品订单'
document.title = title + ' · 采供台'
const actor = ref(sessionStorage.getItem('actor') === 'supplier' ? 1 : 0)
const role = computed(() => (inquiries ? inquiryRoles : roles)[actor.value])
const busy = ref(false)
const signed = shallowRef<Order>()
const { data: root, error, reload } = useResource<Root>(() => role.value, () => '/')

function changeRole(index: number) {
  if (actor.value === index) return
  signed.value = undefined
  actor.value = index
  sessionStorage.setItem('actor', index === 1 ? 'supplier' : 'buyer')
}
</script>

<template>
  <header class="topbar">
    <div class="shell">
      <div class="brand"><img src="/mark.svg" alt="" width="36" height="36" />采供台</div>
      <nav class="sections" aria-label="业务导航">
        <a href="/" :aria-current="!inquiries ? 'page' : undefined">商品订单</a>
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
    <div v-if="error" class="panel feedback" role="alert">
      {{ error }}<button type="button" class="text-action" @click="reload"><RefreshCw />重新连接</button>
    </div>
    <p v-else-if="!root" role="status">正在读取{{ role.name }}的操作权限…</p>
    <InquiryDesk v-else-if="inquiries" :key="role.id" v-model:busy="busy" :role="role"
      :order-role="roles[actor]" :root="root" />
    <div v-else class="workspace" :class="{ split: root._links['ev:sign-commodity-order'] }">
      <PurchaseForm v-if="root._links['ev:sign-commodity-order']" :key="role.id"
        v-model:busy="busy" :role="role" :href="root._links['ev:sign-commodity-order'].href"
        @signed="signed = $event" />
      <OrderBook v-if="root._links['ev:commodity-orders']" :key="role.id + ':' + (signed?.id ?? '')"
        :role="role" :href="root._links['ev:commodity-orders'].href" :signed="signed" />
      <p v-else class="panel feedback">当前角色暂无订单查看权限。</p>
    </div>
  </main>
</template>
