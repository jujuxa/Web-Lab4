export interface User {
  email: string
  password: string
}

export interface Task {
  id: number
  owner: string
  title: string
  done: boolean
}
