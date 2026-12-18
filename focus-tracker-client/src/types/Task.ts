import type { TaskStatus } from "./TaskStatus"

export type Task = {
    id: number
    title: string
    description: string | null
    status: TaskStatus
    createdAt: string
    updatedAt: string | null
    sortOrder: number
}