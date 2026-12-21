import type { TaskStatus } from "./TaskStatus"

export type CreateTaskData = {
    title: string
    description: string | null
    status: TaskStatus
    sortOrder: number
  }