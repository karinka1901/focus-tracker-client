import TaskCard from "../tasks/TaskCard"
import type { TaskStatus } from "../../types/TaskStatus"
import type { Task } from "../../types/Task"
import './TaskColumn.css'
import { useDroppable } from '@dnd-kit/react'
import { CollisionPriority } from '@dnd-kit/abstract'

type TaskColumnProps = {
    title: string
    tasks: Task[]
    status: TaskStatus
    onChangeStatus: (taskId: number, status: TaskStatus) => Promise<void>
    onDeleteTask: (taskId: number) => void
    onReorderTask: (taskId: number, sortOrder: number) => void
  }

function TaskColumn({title, tasks, status, onChangeStatus, onDeleteTask, onReorderTask} : TaskColumnProps) {
    const { ref, isDropTarget } = useDroppable({
        id: status,
        type: 'column',
        accept: 'item',
        collisionPriority: CollisionPriority.Low,
      })
    return(
        <div 
            ref={ref}
            className={`task-column ${isDropTarget ? 'drop-target' : ''}`}>
            <h2>{title}</h2>
            <ul>
                {tasks.map((task, index) => (
                <TaskCard
                    key={task.id}
                    task={task}
                    index={index + 1}
                    column={status}
                    onChangeStatus={onChangeStatus}
                    onDeleteTask = {onDeleteTask}
                    onReorderTask = {onReorderTask}
                 />
                ))}
            </ul>

        </div>
    )
}
export default TaskColumn