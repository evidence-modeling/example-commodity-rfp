import { ref, watch } from 'vue'

// A workspace link selects a document, never an action or an identity.
// Keep the selection across a reload; returning to the list clears the URL.
export function useDocumentLink(collection: '/inquiries' | '/commodity-orders') {
  const item = new URLSearchParams(location.search).get('item')
  const selected = ref(item && new RegExp(`^${collection}/[a-f0-9-]{36}$`, 'i').test(item) ? item : '')
  watch(selected, href => {
    const url = new URL(location.href)
    if (href) url.searchParams.set('item', href)
    else url.searchParams.delete('item')
    url.hash = ''
    history.replaceState(null, '', url)
  })
  return selected
}
