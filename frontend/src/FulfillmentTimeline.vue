<script setup lang="ts">
import { computed, nextTick, onScopeDispose, reactive, ref, shallowRef, useId, watch } from 'vue'
import { apiPath, post, RequestProblem, type Inquiry, type Order, type Quotation, type Role } from './api'
import { dateTime } from './format'
import {
  compareText, compareTime, href, kindNames, kinds, problemMessage, read, readStage, receiptFields,
  type Kind, type Read, type Source, type Stage,
} from './fulfillment'

const props = defineProps<{ order: Order; role: Role; inquiry?: Inquiry; quote?: Quotation }>()
const busy = defineModel<boolean>('busy', { required: true })
const uid = useId()
const heading = ref<HTMLElement>()
const current = shallowRef<Order>()
const source = shallowRef<Read<Source>>()
const stages = shallowRef<Stage[]>()
type Fulfillment = { stages: Record<Kind, 'not-requested' | 'awaiting-receipt' | 'recorded'> }
const fulfillment = shallowRef<Read<Fulfillment>>()
const orderError = ref('')
const loading = ref(false)
const feedback = ref('')
const failure = ref('')
const fieldLabels = { payment_proof_id: '付款凭证编号', dispatch_note_id: '发货单号', delivered_quantity: '交付数量' }
type Field = keyof typeof fieldLabels
const fields: Record<Kind, Field[]> = { payment: ['payment_proof_id'], delivery: ['dispatch_note_id', 'delivered_quantity'], invoice: [] }
const draft = reactive<Record<Field, string>>({ payment_proof_id: '', dispatch_note_id: '', delivered_quantity: '' })
const fieldErrors = ref<Partial<Record<Field, string>>>({})
const requestStates = { open: '已发起', completed: '已完成', breached: '已违约' }
const operation = shallowRef<object>()
const quoteScope = ref(props.role.id)
const inquiryScope = ref(props.role.id)
let controller: AbortController | undefined

watch(() => props.quote, () => { quoteScope.value = props.role.id })
watch(() => props.inquiry, () => { inquiryScope.value = props.role.id })

async function load(order?: Order) {
  controller?.abort()
  controller = new AbortController()
  const { signal } = controller
  const { role, order: previous } = props
  loading.value = true
  orderError.value = ''
  current.value = order
  stages.value = undefined
  fulfillment.value = undefined
  const orderRead = order ? { data: order } : await read<Order>(role, previous._links.self.href, signal)
  if (signal.aborted) return
  if (!orderRead.data) {
    orderError.value = orderRead.error
    loading.value = false
    return
  }
  current.value = orderRead.data
  const sourceRead = source.value?.data ? undefined : read<Source>(role, `/app/orders/${encodeURIComponent(orderRead.data.id)}/source`, signal)
  if (sourceRead) {
    source.value = undefined
    void sourceRead.then(result => { if (!signal.aborted) source.value = result })
  }
  const [facts, data] = await Promise.all([
    read<Fulfillment>(role, `/app/orders/${encodeURIComponent(orderRead.data.id)}/fulfillment`, signal),
    Promise.all(kinds.map(kind => readStage(role, orderRead.data, kind, signal))),
  ])
  if (!signal.aborted) {
    fulfillment.value = facts
    stages.value = data
    loading.value = false
  }
}

function clearOperation() {
  if (operation.value) {
    operation.value = undefined
    busy.value = false
  }
}

watch([() => props.role.id, () => props.order], ([role, order], [oldRole, oldOrder]) => {
  if (role !== oldRole || order.id !== oldOrder?.id) {
    clearOperation()
    source.value = undefined
    feedback.value = ''
    failure.value = ''
    fieldErrors.value = {}
    for (const field of Object.keys(draft) as Field[]) draft[field] = ''
  }
  void load(role !== oldRole && order === oldOrder ? undefined : order)
}, { immediate: true })

onScopeDispose(() => {
  controller?.abort()
  clearOperation()
})

const history = computed(() => {
  const { quote, inquiry } = props
  if (!current.value || !quote || quoteScope.value !== props.role.id || source.value?.data?.source === 'direct') return
  const linkedQuote = href(current.value, 'ev:proposal')
  const recordedId = source.value?.data?.source === 'quotation' ? source.value.data.quotationId : undefined
  if (recordedId ? quote.id !== recordedId : !linkedQuote || apiPath(linkedQuote) !== apiPath(quote._links.self.href)) return
  const linkedInquiry = href(quote, 'ev:rfp')
  const readsInquiry = inquiryScope.value === props.role.id && linkedInquiry && inquiry &&
    apiPath(linkedInquiry) === apiPath(inquiry._links.self.href)
  return { quote, inquiry: readsInquiry ? inquiry : undefined }
})

const stageViews = computed(() => stages.value?.map(stage => ({
  ...stage,
  fact: fulfillment.value?.data?.stages[stage.kind],
  apply: stage.application ? undefined : href(current.value, `ev:request-${stage.kind}`),
  confirm: href(stage.application?.data, `ev:confirm-${stage.kind}`),
})))
type StageView = NonNullable<typeof stageViews.value>[number]
type Event = { id: string; at: string; phase: number; title: string; stage?: StageView }

const events = computed(() => {
  if (!current.value) return []
  const results: Event[] = [{ id: current.value.id, at: current.value.signed_at, phase: 2, title: '订单签约' }]
  const inquiry = history.value?.inquiry
  const quote = history.value?.quote
  if (inquiry) results.push({ id: inquiry.id, at: inquiry.started_at, phase: 0, title: '发出询价' })
  if (quote) results.push({ id: quote.id, at: quote.started_at, phase: 1, title: '收到报价' })
  for (const stage of stageViews.value ?? []) {
    const application = stage.application?.data
    const receipt = stage.receipt?.data
    const name = kindNames[stage.kind]
    if (application) results.push({ id: application.id, at: application.started_at, phase: 3, title: `${name}申请`, stage })
    if (receipt) results.push({ id: receipt.id, at: receipt.confirmed_at, phase: 4, title: `${name}凭证`, stage })
  }
  return results.sort((a, b) => compareTime(a.at, b.at) || a.phase - b.phase || compareText(a.id, b.id))
})

function applicationState(stage: StageView) {
  if (stage.application?.error) return `读取失败：${stage.application.error}`
  return stage.fact === 'not-requested' ? '尚未产生' : '暂不可确认'
}

function receiptState(stage: StageView) {
  if (stage.receipt?.error) return `读取失败：${stage.receipt.error}`
  if (stage.application?.error) return '暂不可确认（申请读取失败）'
  const absent = stage.fact === 'awaiting-receipt' || (!stage.application?.data && stage.fact === 'not-requested')
  return absent ? '尚未产生' : '暂不可确认'
}

async function submit(stage: StageView, confirm: boolean, form?: HTMLFormElement) {
  const url = confirm ? stage.confirm : stage.apply
  if (!url || busy.value || operation.value || loading.value) return
  const token = {}
  const active = document.activeElement
  operation.value = token
  busy.value = true
  feedback.value = ''
  failure.value = ''
  fieldErrors.value = {}
  const title = `${confirm ? '确认' : '申请'}${kindNames[stage.kind]}`
  const input = confirm ? Object.fromEntries(fields[stage.kind].map(field => [
    field, field === 'delivered_quantity' ? Number(draft[field]) : draft[field],
  ])) : {}
  let refresh = false
  let invalidField: Field | undefined
  try {
    await post(props.role, url, input)
    if (operation.value !== token) return
    if (confirm) for (const field of fields[stage.kind]) draft[field] = ''
    feedback.value = `${title}成功。`
    refresh = true
  } catch (cause) {
    if (operation.value !== token) return
    const problem = cause instanceof RequestProblem ? cause.problem : undefined
    const detail = problemMessage(cause)
    const status = problem?.status
    const invalidated = status !== undefined && [401, 403, 404, 405, 409, 412].includes(status)
    const unknown = status === undefined || status >= 500
    refresh = invalidated || unknown
    if (unknown) {
      failure.value = `暂无法确认「${title}」是否成功。${detail}`
    } else if (invalidated) {
      failure.value = `${title}未完成。${detail}`
    } else {
      failure.value = detail
      for (const field of confirm ? fields[stage.kind] : []) {
        const violation = problem?.errors?.find(error => error.pointer === `/${field}`)
        if (violation) fieldErrors.value[field] = violation.detail || detail
      }
      invalidField = (Object.keys(fieldErrors.value) as Field[])[0]
    }
  } finally {
    if (operation.value === token) {
      if (refresh) {
        if (active === document.activeElement || document.activeElement === document.body) heading.value?.focus({ preventScroll: true })
        await load()
      }
      if (operation.value === token) clearOperation()
    }
  }
  if (invalidField) {
    await nextTick()
    form?.querySelector<HTMLInputElement>(`[name=${invalidField}]`)?.focus()
  }
}
</script>

<template>
  <section class="timeline" :aria-labelledby="`${uid}-title`">
    <header class="timeline-header">
      <h3 :id="`${uid}-title`" ref="heading" tabindex="-1">履约时间线</h3>
      <button class="text-action" type="button" :disabled="busy || loading" @click="load()">重新读取履约</button>
    </header>
    <p class="timeline-feedback" aria-live="polite" aria-atomic="true">{{ feedback }}</p>
    <div class="error" role="alert">
      <p v-if="failure">{{ failure }}</p>
      <p v-if="orderError">订单读取失败：{{ orderError }}</p>
      <p v-if="fulfillment?.error">履约事实读取失败：{{ fulfillment.error }}</p>
    </div>
    <template v-if="current">
      <p class="source">
        订单来源：<span>{{ source?.data?.source === 'direct' ? '直接签约' : source?.data?.source === 'quotation' ? '按报价签约' : source?.error ? '暂不可确认' : '正在读取…' }}</span>
      </p>
      <p v-if="source?.error" class="muted">来源读取失败：{{ source.error }}</p>
      <p v-else-if="source?.data?.source === 'direct'" class="muted">询价与报价依据：不适用</p>
      <template v-else-if="source?.data?.source === 'quotation'">
        <p v-if="!history?.quote" class="muted">当前未见可读的报价依据。</p>
        <p v-if="!history?.inquiry" class="muted">当前未见可读的询价依据。</p>
      </template>
      <ol class="events" role="list">
        <li v-for="event in events" :key="`${event.phase}-${event.id}`">
          <details v-if="event.stage" open>
            <summary><strong>{{ event.title }}</strong> <time :datetime="event.at">{{ dateTime(event.at) }}</time></summary>
            <template v-if="event.phase === 3 && event.stage.application?.data">
              <dl>
                <dt>申请编号</dt><dd>{{ event.id }}</dd>
                <dt>截止时间</dt><dd><time :datetime="event.stage.application.data.expired_at">{{ dateTime(event.stage.application.data.expired_at) }}</time></dd>
                <dt>申请状态</dt><dd>{{ event.stage.application.data.requestState ? requestStates[event.stage.application.data.requestState] : '暂不可确认' }}</dd>
              </dl>
              <form v-if="event.stage.confirm" :aria-label="`确认${kindNames[event.stage.kind]}`" method="post"
                :action="apiPath(event.stage.confirm)" @submit.prevent="submit(event.stage, true, $event.currentTarget as HTMLFormElement)">
                <fieldset :disabled="busy || loading">
                  <div v-for="field in fields[event.stage.kind]" :key="field" class="timeline-field">
                    <label :for="`${uid}-${field}`">{{ fieldLabels[field] }}</label>
                    <input :id="`${uid}-${field}`" v-model="draft[field]" :name="field" required
                      :inputmode="field === 'delivered_quantity' ? 'numeric' : undefined"
                      :pattern="field === 'delivered_quantity' ? '[0-9]+' : undefined" autocomplete="off"
                      autocapitalize="none" autocorrect="off" spellcheck="false"
                      :aria-invalid="fieldErrors[field] ? true : undefined"
                      :aria-describedby="fieldErrors[field] ? `${uid}-${field}-error` : undefined"
                      @input="delete fieldErrors[field]" />
                    <p v-if="fieldErrors[field]" :id="`${uid}-${field}-error`" class="error">{{ fieldErrors[field] }}</p>
                  </div>
                  <button class="primary timeline-action" type="submit">确认{{ kindNames[event.stage.kind] }}</button>
                </fieldset>
              </form>
            </template>
            <dl v-else-if="event.stage.receipt?.data">
              <dt>确认编号</dt><dd>{{ event.id }}</dd>
              <template v-for="[label, value] in receiptFields(event.stage.receipt.data)" :key="label">
                <dt>{{ label }}</dt><dd>{{ value }}</dd>
              </template>
            </dl>
          </details>
          <template v-else>
            <strong>{{ event.title }}</strong> <time :datetime="event.at">{{ dateTime(event.at) }}</time>
          </template>
        </li>
      </ol>
      <p v-if="loading" class="muted">正在读取履约单据…</p>
      <div v-if="stageViews" class="missing">
        <template v-for="stage in stageViews" :key="stage.kind">
          <div v-if="!stage.application?.data" class="missing-row">
            <p>{{ kindNames[stage.kind] }}申请：{{ applicationState(stage) }}</p>
            <button v-if="stage.apply" class="primary timeline-action" type="button" :disabled="busy || loading"
              @click="submit(stage, false)">申请{{ kindNames[stage.kind] }}</button>
          </div>
          <p v-if="!stage.receipt?.data">{{ kindNames[stage.kind] }}凭证：{{ receiptState(stage) }}</p>
        </template>
      </div>
    </template>
    <p v-else-if="loading" class="muted">正在重新读取订单及履约单据…</p>
  </section>
</template>

<style scoped>
.timeline { border-block-start: 1px solid var(--line); margin-block-start: 1.5rem; padding-block-start: .75rem; overflow-wrap: anywhere; }
.timeline-header, .missing-row { display: flex; align-items: center; justify-content: space-between; gap: .25rem 1rem; flex-wrap: wrap; }
.timeline-feedback:not(:empty) { color: #07664a; margin-block: .5rem; }
.error:empty { margin: 0; }
.source { margin-block-start: .5rem; font-weight: 600; }
.events { list-style: none; padding: 0; margin-block: .75rem; }
.events li { border-block-start: 1px solid var(--line); padding-block: .75rem; }
.events time { margin-inline-start: .35rem; }
.events dd time { margin-inline-start: 0; }
.events summary { cursor: pointer; padding-block: .25rem; min-block-size: 2.25rem; }
.events dl { margin-block: .5rem; gap: .25rem .75rem; }
.events fieldset { border: 0; padding: 0; margin: .5rem 0 0; min-inline-size: 0; }
.timeline-field { margin-block: .75rem; }
.timeline-action { inline-size: auto; margin: 0; padding-inline: .9rem; }
.missing { display: grid; gap: .5rem; color: var(--muted); font-size: .9rem; }
</style>
