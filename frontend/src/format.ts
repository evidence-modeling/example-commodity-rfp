const whole = new Intl.NumberFormat('zh-CN')
const timestamp = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
})

export function money(minor: number | bigint) {
  const yuan = typeof minor === 'bigint' ? minor / 100n : Math.floor(minor / 100)
  const cents = typeof minor === 'bigint' ? minor % 100n : minor % 100
  return '¥' + whole.format(yuan) + '.' + String(cents).padStart(2, '0')
}

export function dateTime(value: string) {
  return timestamp.format(new Date(value))
}
