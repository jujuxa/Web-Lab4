import type { Task, TaskInput } from '../types'

function validDate(value: string) {
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(value)) return false
  const date = new Date(value)
  return (
    date.getFullYear() > 0 &&
    date.getDate() === Number(value.slice(8, 10)) &&
    date.getHours() === Number(value.slice(11, 13))
  )
}

export function validate(data: TaskInput) {
  const { startDate, dueDate, priority = 0 } = data
  if (!data.title.trim()) return 'Введите название'
  if (
    (startDate !== undefined && !validDate(startDate)) ||
    (dueDate !== undefined && !validDate(dueDate))
  )
    return 'Проверьте дату и время'
  if (startDate && dueDate && dueDate < startDate)
    return 'Дедлайн не может быть раньше начала'
  if (!Number.isInteger(priority) || priority < 0 || priority > 3)
    return 'Приоритет должен быть целым числом от 0 до 3'
  return ''
}

function compareDates(a?: string, b?: string) {
  if (!a || !b) return Number(!a) - Number(!b)
  return a.localeCompare(b)
}

function compareTasks(a: Task, b: Task) {
  return (
    Number(a.done) - Number(b.done) ||
    b.priority - a.priority ||
    compareDates(a.dueDate, b.dueDate) ||
    compareDates(a.startDate, b.startDate)
  )
}

export const views = [
  'Поиск',
  'Все',
  'На сегодня',
  'Грядущие',
  'Выполненные'
] as const
export type View = (typeof views)[number]

export function selectTasks(
  tasks: Task[],
  view: View,
  now: Date,
  query: string,
  tag: string,
  showDone: boolean
) {
  const start = new Date(now)
  start.setHours(0, 0, 0, 0)
  if (view === 'Грядущие')
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7))
  const end = new Date(start)
  end.setDate(start.getDate() + (view === 'Грядущие' ? 7 : 1))

  return tasks
    .filter((task) => {
      if (view === 'Все') return true
      if (view === 'Выполненные') return task.done
      if (view === 'Поиск')
        return (
          !task.done &&
          task.title.toLowerCase().includes(query.toLowerCase()) &&
          (!tag || task.tags.includes(tag))
        )
      if (!task.dueDate || (task.done && !showDone)) return false
      const due = new Date(task.dueDate)
      return due >= start && due < end
    })
    .sort(compareTasks)
}
