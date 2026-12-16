import TaskCard from "../tasks/TaskCard"
import type { TaskStatus } from "../../types/TaskStatus"
import type { Task } from "../../types/Task"
import './TaskColumn.css'
import { useDroppable } from '@dnd-kit/react'


type TaskColumnProps = {
    title: string
    tasks: Task[]
    status: TaskStatus
    onChangeStatus: (taskId: number, status: TaskStatus) => void
    onReorderTasks: (status: TaskStatus, fromIndex: number, toIndex: number) => void
  }

function TaskColumn({title, tasks, status, onChangeStatus, onReorderTasks} : TaskColumnProps) {
    const { ref, isDropTarget } = useDroppable({
        id: status,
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
                    index={index}
                    column={status}
                    onChangeStatus={onChangeStatus}
                    onReorderTasks={onReorderTasks}
                 />
                ))}
            </ul>

        </div>
    )
}
export default TaskColumn