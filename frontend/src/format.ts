const whole = new Intl.NumberFormat('zh-CN')
const timestamp = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
})

export function money(minor: number) {
  return '¥' + whole.format(Math.floor(minor / 100)) + '.' + String(minor % 100).padStart(2, '0')
}

export function dateTime(value: string) {
  return timestamp.format(new Date(value))
}
