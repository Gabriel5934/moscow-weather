export const MOSCOW = {
  latitude: 55.7558,
  longitude: 37.6173,
  timezone: 'Europe/Moscow',
} as const

export function lastYearSameDay(today: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: MOSCOW.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(today)
  const year = parts.find((p) => p.type === 'year')!.value
  const month = parts.find((p) => p.type === 'month')!.value
  const day = parts.find((p) => p.type === 'day')!.value
  return `${Number(year) - 1}-${month}-${day}`
}
