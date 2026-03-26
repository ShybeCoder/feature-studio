import { format, isPast, isToday, parseISO } from 'date-fns'

export function formatDateLabel(value) {
  if (!value) {
    return 'No date yet'
  }

  return format(parseISO(value), 'MMM d')
}

export function formatLongDate(value) {
  if (!value) {
    return 'No due date'
  }

  return format(parseISO(value), 'MMMM d, yyyy')
}

export function getDueDateLabel(value) {
  if (!value) {
    return 'Anytime'
  }

  const date = parseISO(value)

  if (isToday(date)) {
    return 'Due today'
  }

  if (isPast(date)) {
    return 'Past due'
  }

  return `Due ${format(date, 'MMM d')}`
}
