export type CountdownParts = {
  totalMs: number
  days: number
  hours: number
  minutes: number
  seconds: number
  started: boolean
}

export function parseStart(value: string | null | undefined): Date | null {
  if (!value) return null
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

export function readStartFromLocation(search: string, fallback: string): Date | null {
  const params = new URLSearchParams(search)
  return parseStart(params.get('start')) ?? parseStart(fallback)
}

export function splitDuration(ms: number): CountdownParts {
  const started = ms <= 0
  const totalMs = Math.abs(ms)
  const totalSeconds = Math.floor(totalMs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return { totalMs, days, hours, minutes, seconds, started }
}

export function pad(value: number): string {
  return String(value).padStart(2, '0')
}

export function formatStart(date: Date): string {
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short',
  }).format(date)
}
