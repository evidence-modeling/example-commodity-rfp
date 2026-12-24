<script setup lang="ts">
import { computed, nextTick, ref, shallowRef } from 'vue'
import { ArrowRight, FileCheck } from '@lucide/vue'
import { inquiryRoles, links, message, request, signOrder, type ContractEntry, type Inquiry, type Order, type Quotation, type Role } from './api'
import { problemMessage } from './fulfillment'
import { dateTime, money } from './format'
import { useResource } from './useResource'
import OrderReceipt from './OrderReceipt.vue'
import FulfillmentTimeline from './FulfillmentTimeline.vue'

const props = defineProps<{ role: Role; orderRole: Role; inquiry: Inquiry; href: string }>()
const busy = defineModel<boolean>('busy', { required: true })
const { data: quote, error, reload } = useResource<Quotation>(() => props.role, () => props.href)
const contracts = computed(() => quote.value ? links(quote.value, 'ev:contracts') : [])
const signLink = computed(() => quote.value && links(quote.value, 'ev:sign-commodity-order')[0])
const receipt = shallowRef<Order>()
const receiptHeading = ref<HTMLElement>()
const failure = ref('')
const orderFailure = ref('')
const signed = ref<string | null>()

async function sign() {
  if (!quote.value || !signLink.value || busy.value || signed.value !== undefined) return
  busy.value = true
  try {
    const { sku, quantity } = props.inquiry
    signed.value = await signOrder(props.role, signLink.value.href, { sku, quantity, unit_price_minor: quote.value.unit_price_minor })
    reload()
  } catch (cause) {
    failure.value = message(cause)
  } finally {
    busy.value = false
  }
}

async function openOrder(href: string, contextual = false) {
  if (busy.value) return
  busy.value = true
  orderFailure.value = ''
  try {
    // A historical entry uses the negotiation identity; both paths reread the canonical order as an order party.
    const location = contextual
      ? (await request<ContractEntry>(props.role, href, { signal: AbortSignal.timeout(15000) }))._links.self.href
      : href
    receipt.value = await request<Order>(props.orderRole, location, { signal: AbortSignal.timeout(15000) })
    await nextTick()
    receiptHeading.value?.focus()
  } catch (cause) {
    orderFailure.value = problemMessage(cause)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="quotation">
    <div v-if="signed !== undefined" class="success" role="status"><FileCheck aria-hidden="true" />订单合同签署成功</div>
    <div v-if="failure || error" role="alert" class="error">
      {{ failure || error }}
      <button class="text-action" type="button" @click="failure = ''; reload()">重新读取报价</button>
    </div>
    <template v-else-if="quote">
      <h3>商品报价单</h3>
      <dl>
        <dt>报价编号</dt><dd>{{ quote.id }}</dd>
        <dt>报价截止</dt><dd><time :datetime="quote.expired_at">{{ dateTime(quote.expired_at) }}</time></dd>
        <dt>每件单价</dt><dd>{{ money(quote.unit_price_minor) }}</dd>
      </dl>
      <div class="estimate"><span>整单报价</span><strong>{{ money(quote.quoted_total_minor) }}</strong></div>
      <template v-if="!signed && !receipt">
        <button v-for="entry in contracts" :key="entry.href" type="button" class="primary"
          :disabled="busy" @click="openOrder(entry.href, true)">
          查看已签订单<ArrowRight aria-hidden="true" />
        </button>
      </template>
      <button v-if="signLink && signed === undefined && !contracts.length" type="button" class="primary" :disabled="busy" @click="sign">
        {{ busy ? '正在签署…' : '按报价签署订单' }}<ArrowRight aria-hidden="true" />
      </button>
      <p v-else-if="role.id === inquiryRoles[0].id && signed === undefined && !contracts.length" class="muted">当前未提供签约动作。</p>
    </template>
    <p v-else aria-live="polite">正在读取报价…</p>
    <p v-if="orderFailure" role="alert" class="error">订单读取失败：{{ orderFailure }}</p>
    <button v-if="signed && !receipt" type="button" class="primary" :disabled="busy" @click="openOrder(signed)">
      查看已签订单<ArrowRight aria-hidden="true" />
    </button>
    <section v-if="receipt" aria-label="订单详情" class="linked-order">
      <h3 ref="receiptHeading" tabindex="-1">订单详情</h3>
      <OrderReceipt :order="receipt" />
      <FulfillmentTimeline v-model:busy="busy" :order="receipt" :role="orderRole" :inquiry="inquiry" :quote="quote" />
    </section>
  </div>
</template>
