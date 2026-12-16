import type { Task } from "../../types/Task"
import type { TaskStatus } from "../../types/TaskStatus"
import './TaskCard.css'
import { useSortable } from '@dnd-kit/react/sortable'

type TaskCardProps = {
    task: Task
    index: number
    column: TaskStatus
    onChangeStatus: (taskId: number,  status: TaskStatus) => void
    onReorderTasks: (status: TaskStatus, fromIndex: number, toIndex: number) => void
}

function TaskCard({task, index, column, onChangeStatus, onReorderTasks}: TaskCardProps){
    const statusConfig = {
        ToDo: {
          label: 'Not started',
          className: 'status-todo'
        },
        InProgress: {
          label: 'In progress',
          className: 'status-inprogress'
        },
        Completed: {
          label: 'Completed',
          className: 'status-completed'
        }
      }
    const status = statusConfig[task.status]
    const { ref, isDragging } = useSortable({id: task.id, index, group:column})
      return(
            <li key={task.id} ref={ref} className={`task-card ${isDragging ? 'dragging' : ''}`}>     
                <strong>{task.title}</strong>
                <p>{task.description}</p>
                <span className={`task-status ${status.className}`}> Status: {status.label}</span>
                <p>Created at: {task.createdAt}</p>
                <select value={task.status} onChange={(event) => onChangeStatus(task.id, event.target.value as TaskStatus)}>
                    <option value="ToDo">To Do</option>
                    <option value="InProgress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>
            </li>   
    )
}
export default TaskCard