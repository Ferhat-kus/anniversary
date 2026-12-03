export const MEETING_DATE = new Date(2025, 10, 23, 0, 0, 0)

export interface CounterParts {
  years: number
  months: number
  days: number
  hours: number
  minutes: number
  seconds: number
}

export const computeElapsed = (from: Date, to: Date): CounterParts => {
  if (to.getTime() <= from.getTime()) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  let years = to.getFullYear() - from.getFullYear()
  let months = to.getMonth() - from.getMonth()
  let days = to.getDate() - from.getDate()
  let hours = to.getHours() - from.getHours()
  let minutes = to.getMinutes() - from.getMinutes()
  let seconds = to.getSeconds() - from.getSeconds()

  if (seconds < 0) {
    seconds += 60
    minutes--
  }
  if (minutes < 0) {
    minutes += 60
    hours--
  }
  if (hours < 0) {
    hours += 24
    days--
  }
  if (days < 0) {
    const daysInPreviousMonth = new Date(to.getFullYear(), to.getMonth(), 0).getDate()
    days += daysInPreviousMonth
    months--
  }
  if (months < 0) {
    months += 12
    years--
  }

  return { years, months, days, hours, minutes, seconds }
}
