import type { TaskStatus } from "./TaskStatus"

export type UpdateTaskData = {
    id: number
    title: string
    description: string | null
    status: TaskStatus
}