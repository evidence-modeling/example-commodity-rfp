import { ref, shallowRef, watch } from 'vue'
import { message, request, type Role } from './api'

// A changed role, page or detail selection invalidates the previous representation.
export function useResource<T>(role: () => Role, href: () => string, read = request<T>) {
  const data = shallowRef<T>()
  const error = ref('')
  const revision = ref(0)
  const reload = () => { revision.value++ }

  watch([role, href, revision], async ([actor, url], _, onCleanup) => {
    const controller = new AbortController()
    onCleanup(() => controller.abort())
    data.value = undefined
    error.value = ''
    if (!url) return
    try {
      const result = await read(actor, url, {
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]),
      })
      if (!controller.signal.aborted) data.value = result
    } catch (cause) {
      if (!controller.signal.aborted) error.value = message(cause)
    }
  }, { immediate: true, flush: 'sync' })

  return { data, error, reload }
}
