export interface User {
  email: string
  password: string
}

export interface TaskInput {
  title: string
  startDate?: string
  dueDate?: string
  priority?: number
  tags?: string[]
}

export interface Task extends TaskInput {
  id: number
  owner: string
  priority: number
  tags: string[]
  done: boolean
}
