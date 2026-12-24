<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { useDocumentLink } from './useDocumentLink'
import { ArrowLeft, ChevronLeft, ChevronRight, ClipboardList, Package, RefreshCw } from '@lucide/vue'
import { links, message, post, type Inquiries, type Inquiry, type Quotation, type Role, type Root } from './api'
import { dateTime } from './format'
import { useResource } from './useResource'
import PurchaseForm from './PurchaseForm.vue'
import QuotationPanel from './QuotationPanel.vue'

const props = defineProps<{ role: Role; orderRole: Role; root: Root }>()
const busy = defineModel<boolean>('busy', { required: true })
const openLink = props.root._links['ev:open-inquiry']
const listLink = props.root._links['ev:inquiries']
const heading = ref<HTMLElement>()
const pages = ref<string[]>([])
const selected = useDocumentLink('/inquiries')
onMounted(() => {
  if (selected.value) heading.value?.focus()
})
const notice = ref('')
const failure = ref('')
const { data, error, reload } = useResource<Inquiries | Inquiry>(
  () => props.role,
  () => listLink ? selected.value || pages.value.at(-1) || listLink.href : '',
)
const collection = computed(() => data.value && '_embedded' in data.value ? data.value : undefined)
const inquiry = computed(() => data.value && 'id' in data.value ? data.value : undefined)
const proposals = computed(() => inquiry.value ? links(inquiry.value, 'ev:proposals') : [])
const proposeLink = computed(() => inquiry.value && links(inquiry.value, 'ev:propose-quotation')[0])

function refresh() {
  notice.value = ''
  failure.value = ''
  reload()
}

async function select(href: string, created = false) {
  selected.value = href
  if (created) pages.value = []
  notice.value = created ? '询价书已提交' : ''
  failure.value = ''
  await nextTick()
  heading.value?.focus()
}

async function propose() {
  if (!proposeLink.value || busy.value) return
  busy.value = true
  failure.value = ''
  try {
    await post<Quotation>(props.role, proposeLink.value.href, {})
    notice.value = '报价已提交'
    reload()
  } catch (cause) {
    failure.value = message(cause)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="workspace" :class="{ split: openLink }">
    <PurchaseForm v-if="openLink" v-model:busy="busy" inquiry :role="role" :href="openLink.href"
      @opened="select($event._links.self.href, true)" />
    <section v-if="listLink" class="panel book" aria-labelledby="inquiries-title">
      <div class="heading">
        <h2 id="inquiries-title" ref="heading" tabindex="-1">
          <ClipboardList aria-hidden="true" />{{ selected ? '询价详情' : '询价列表' }}
        </h2>
        <div class="book-actions">
          <button v-if="selected" type="button" class="text-action" :disabled="busy" @click="select('')">
            <ArrowLeft aria-hidden="true" />返回列表
          </button>
          <button type="button" class="text-action" :disabled="busy" @click="refresh">
            <RefreshCw aria-hidden="true" />刷新
          </button>
        </div>
      </div>
      <div v-if="notice" role="status" class="success">{{ notice }}</div>
      <div v-if="error" role="alert" class="feedback">
        {{ error }}<button type="button" class="text-action" @click="refresh">重试</button>
      </div>
      <div v-else-if="inquiry" class="receipt">
        <div class="heading">
          <h3>{{ inquiry.sku }}</h3><span class="badge">{{ inquiry.quantity }} 件</span>
        </div>
        <dl>
          <dt>询价编号</dt><dd>{{ inquiry.id }}</dd>
          <dt>发起时间</dt><dd><time :datetime="inquiry.started_at">{{ dateTime(inquiry.started_at) }}</time></dd>
          <dt>询价截止</dt><dd><time :datetime="inquiry.expired_at">{{ dateTime(inquiry.expired_at) }}</time></dd>
        </dl>
        <QuotationPanel v-for="offer in proposals" :key="offer.href" v-model:busy="busy"
          :inquiry="inquiry" :href="offer.href" :role="role" :order-role="orderRole" />
        <template v-if="proposeLink">
          <p class="muted">提交后，系统将按商品目录中的单价生成整单报价。</p>
          <button v-if="!failure" class="primary" type="button" :disabled="busy" @click="propose">
            {{ busy ? '正在提交…' : '提交报价' }}
          </button>
          <div v-else role="alert" class="error">
            {{ failure }} <button type="button" class="text-action" @click="refresh">重新读取询价</button>
          </div>
        </template>
        <p v-else-if="!proposals.length" class="muted">当前未见报价，可稍后刷新查看。</p>
      </div>
      <template v-else-if="collection">
        <ul v-if="collection._embedded['ev:inquiries'].length" aria-label="询价书">
          <li v-for="item in collection._embedded['ev:inquiries']" :key="item.id">
            <button class="row" type="button" :disabled="busy" @click="select(item._links.self.href)">
              <span class="item-icon"><Package aria-hidden="true" /></span>
              <span class="identity"><strong>{{ item.sku }}</strong><span>{{ item.id }}</span></span>
              <span class="amount">
                <strong>{{ item.quantity == null ? '查看详情' : item.quantity + ' 件' }}</strong>
                <time v-if="item.started_at" :datetime="item.started_at">{{ dateTime(item.started_at) }}</time>
              </span>
              <ChevronRight aria-hidden="true" />
            </button>
          </li>
        </ul>
        <div v-else class="feedback empty">
          <img src="/orders.svg" alt="" width="156" height="116" />
          <h3>暂时没有询价书</h3>
          <p>采购方提交询价书后，双方都可以在这里查看。</p>
        </div>
        <nav v-if="pages.length || collection._links.next" aria-label="询价翻页">
          <button type="button" class="text-action" :disabled="!pages.length || busy" @click="pages.pop()">
            <ChevronLeft aria-hidden="true" />上一页
          </button>
          第 {{ pages.length + 1 }} 页
          <button type="button" class="text-action" :disabled="!collection._links.next || busy"
            @click="collection._links.next && pages.push(collection._links.next.href)">
            下一页<ChevronRight aria-hidden="true" />
          </button>
        </nav>
      </template>
      <p v-else class="feedback" aria-live="polite">正在读取询价…</p>
    </section>
    <p v-else class="panel feedback">当前角色暂无询价查看权限。</p>
  </div>
</template>
