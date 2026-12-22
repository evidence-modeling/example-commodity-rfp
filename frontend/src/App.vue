<script setup lang="ts">
import { ref, shallowRef } from 'vue'
import { RefreshCw, ShoppingBag, Store } from '@lucide/vue'
import { roles, type Order, type Role, type Root } from './api'
import { useResource } from './useResource'
import DirectOrder from './DirectOrder.vue'
import OrderBook from './OrderBook.vue'

const role = shallowRef<Role>(roles[0])
const busy = ref(false)
const signed = shallowRef<Order>()
const { data: root, error, reload } = useResource<Root>(() => role.value, () => '/')

function changeRole(next: Role) {
  if (role.value === next) return
  signed.value = undefined
  role.value = next
}
</script>

<template>
  <header class="topbar">
    <div class="shell">
      <div class="brand"><img src="/mark.svg" alt="" width="36" height="36" />采供台</div>
      <div class="switcher" role="group" aria-label="切换角色">
        <button v-for="item in roles" :key="item.id" type="button" :aria-pressed="item === role"
          :disabled="busy" @click="changeRole(item)">
          <component :is="item === roles[0] ? ShoppingBag : Store" aria-hidden="true" />{{ item.name }}
        </button>
      </div>
    </div>
  </header>
  <main class="shell">
    <h1>商品订单</h1>
    <div v-if="error" class="panel feedback" role="alert">
      {{ error }}<button type="button" class="text-action" @click="reload"><RefreshCw />重新连接</button>
    </div>
    <p v-else-if="!root" role="status">正在读取{{ role.name }}的订单权限…</p>
    <div v-else class="workspace" :class="{ split: root._links['ev:sign-commodity-order'] }">
      <DirectOrder v-if="root._links['ev:sign-commodity-order']" :key="role.id"
        v-model:busy="busy" :role="role" :href="root._links['ev:sign-commodity-order'].href"
        @signed="signed = $event" />
      <OrderBook v-if="root._links['ev:commodity-orders']" :key="signed?.id ?? role.id"
        :role="role" :href="root._links['ev:commodity-orders'].href" :signed="signed" />
      <p v-else class="panel feedback">当前角色暂无订单查看权限。</p>
    </div>
  </main>
</template>
