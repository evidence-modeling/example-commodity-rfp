<script setup lang="ts">
import { computed, nextTick, reactive, ref } from 'vue'
import { ArrowRight, FilePenLine } from '@lucide/vue'
import { apiPath, message, post, RequestProblem, signOrder, type Inquiry, type InquiryInput, type Order, type Role, type SignInput } from './api'
import { money } from './format'

const props = defineProps<{ role: Role; href: string; inquiry?: boolean }>()
const emit = defineEmits<{ signed: [order: Order]; opened: [inquiry: Inquiry] }>()
const busy = defineModel<boolean>('busy', { required: true })
const form = ref<HTMLFormElement>()
const fields = [
  { key: 'sku', label: '订购货号', placeholder: '输入商品货号', mode: 'text', pattern: '.*\\S.*', unit: '', error: '请输入商品货号' },
  { key: 'quantity', label: '订购数量', placeholder: '0', mode: 'numeric', pattern: '0*[1-9][0-9]*', unit: '件', error: '请输入正整数' },
  { key: 'unit_price_minor', label: '每件单价', placeholder: '0.00', mode: 'decimal', pattern: '[0-9]+([.][0-9]{1,2})?', unit: '元', error: '请输入金额，最多两位小数' },
] as const

type Field = keyof SignInput
const visibleFields = props.inquiry ? fields.slice(0, 2) : fields
type Attempt = { key: string; input: SignInput | InquiryInput }
const storageKey = (props.inquiry ? 'inquiry:' : 'direct-order:') + props.role.id
const pending: Attempt | null = JSON.parse(sessionStorage.getItem(storageKey) ?? 'null')
const draft = reactive({
  sku: pending?.input.sku ?? '',
  quantity: pending?.input.quantity.toString() ?? '',
  unit_price_minor: pending && 'unit_price_minor' in pending.input ? (pending.input.unit_price_minor / 100).toFixed(2) : '',
})
const errors = ref<Partial<Record<Field, string>>>({})
const failure = ref(pending ? '上次提交结果未确认，请核对列表，或用原内容重试。' : '')

const input = computed<SignInput>(() => {
  const [yuan, fen = ''] = draft.unit_price_minor.split('.')
  return {
    sku: draft.sku.trim(),
    quantity: Number(draft.quantity),
    unit_price_minor: Number(yuan + fen.padEnd(2, '0')),
  }
})
const estimate = computed(() => {
  const total = input.value.quantity * input.value.unit_price_minor
  return fields.slice(1).every(field => new RegExp('^' + field.pattern + '$').test(draft[field.key]))
    && Number.isSafeInteger(total) && total > 0 ? money(total) : '—'
})

function fillExample() {
  Object.assign(draft, { sku: 'cotton-01', quantity: props.inquiry ? '12' : '3', unit_price_minor: '15.00' })
  errors.value = {}
  failure.value = ''
}

async function focusError() {
  await nextTick()
  form.value?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus()
}

async function submit() {
  if (busy.value) return
  const { sku, quantity } = input.value
  const value = props.inquiry ? { sku, quantity } : input.value
  errors.value = {}
  failure.value = ''
  if (!Number.isSafeInteger(value.quantity)) errors.value.quantity = '订购数量过大'
  if (!props.inquiry) {
    if (input.value.unit_price_minor <= 0) errors.value.unit_price_minor = '单价应大于 0 元'
    if (!Number.isSafeInteger(quantity * input.value.unit_price_minor)) {
      errors.value.unit_price_minor = '订单金额过大，请核对数量和单价'
    }
  }
  if (Object.keys(errors.value).length) return focusError()

  // Keep the same intent through an ambiguous network failure, even after a reload.
  const last: Attempt | null = JSON.parse(sessionStorage.getItem(storageKey) ?? 'null')
  const key = last && JSON.stringify(last.input) === JSON.stringify(value) ? last.key : crypto.randomUUID()
  sessionStorage.setItem(storageKey, JSON.stringify({ key, input: value }))
  busy.value = true
  try {
    if (!props.inquiry) {
      emit('signed', await signOrder(props.role, props.href, input.value, key))
    } else {
      emit('opened', await post<Inquiry>(props.role, props.href, value, key))
    }
    sessionStorage.removeItem(storageKey)
    Object.assign(draft, { sku: '', quantity: '', unit_price_minor: '' })
    form.value?.reset()
  } catch (error) {
    failure.value = message(error)
    if (error instanceof RequestProblem && error.problem.status < 500) {
      sessionStorage.removeItem(storageKey)
      for (const issue of error.problem.errors ?? []) {
        const field = fields.find(item => issue.pointer === '/' + item.key)
        if (field) errors.value[field.key] = issue.detail || field.error
      }
    } else {
      failure.value += ' 保留原内容重试可避免重复提交。'
    }
  } finally {
    busy.value = false
  }
  await focusError()
}
</script>

<template>
  <form ref="form" class="panel signing" aria-labelledby="sign-title" method="post"
    :action="apiPath(href)" @submit.prevent="submit">
    <div class="heading">
      <h2 id="sign-title"><FilePenLine aria-hidden="true" />{{ inquiry ? '发起询价' : '直接签约' }}</h2>
      <button type="button" class="text-action" :disabled="busy" @click="fillExample">填入示例</button>
    </div>
    <p class="muted">{{ inquiry ? '提交货号和数量，收到供货方报价后可确认签约。' : '按双方约定的数量和单价签署商品订单合同。' }}</p>
    <div class="fields">
      <div v-for="field in visibleFields" :key="field.key" class="field">
        <label :for="field.key">{{ field.label }}<span aria-hidden="true"> *</span></label>
        <div class="control">
          <input :id="field.key" v-model="draft[field.key]" :name="field.key" required
            :inputmode="field.mode" :pattern="field.pattern" :placeholder="field.placeholder"
            :readonly="busy" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"
            :aria-invalid="!!errors[field.key]" :aria-describedby="errors[field.key] ? field.key + '-error' : undefined"
            @invalid="errors[field.key] = field.error" @input="delete errors[field.key]" />
          <span v-if="field.unit">{{ field.unit }}</span>
        </div>
        <p v-if="errors[field.key]" :id="field.key + '-error'" class="error">{{ errors[field.key] }}</p>
      </div>
    </div>
    <div v-if="!inquiry" class="estimate"><span>预计总价</span><strong>{{ estimate }}</strong></div>
    <p v-if="failure" role="alert" class="error">{{ failure }}</p>
    <button type="submit" class="primary" :disabled="busy">
      {{ busy ? '正在提交…' : inquiry ? '提交询价书' : '签署订单合同' }}<ArrowRight aria-hidden="true" />
    </button>
  </form>
</template>
