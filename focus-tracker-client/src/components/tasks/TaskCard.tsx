import type { Task } from "../../types/Task"
import type { TaskOrder } from "../../types/TaskOrder"
import type { TaskStatus } from "../../types/TaskStatus"
import './TaskCard.css'
import { useSortable } from "@dnd-kit/react/sortable"

type TaskCardProps = {
    task: Task
    index: number
    column: TaskStatus
    onChangeStatus: (taskId: number,  status: TaskStatus) => Promise<void>
    onDeleteTask: (taskId: number) => void
    onReorderTask: (taskId: number, sortOrder: number) => void
}

function TaskCard({task, index, column, onChangeStatus, onDeleteTask, onReorderTask}: TaskCardProps){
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
   
    const { ref, isDragging } = useSortable({
        id: task.id, 
        index, 
        type: 'item',
        accept: 'item',
        group: column
      })
      return(
            <li key={task.id} ref={ref} className={`task-card ${isDragging ? 'dragging' : ''}`}>  
                <p>{task.id}</p>   
                <strong>{task.title}</strong>
                <p>{task.description}</p>
                <span className={`task-status ${status.className}`}> Status: {status.label}</span>
                <p>Created at: {task.createdAt}</p>
                <p>{task.sortOrder}</p>
                <select value={task.status} onChange={(event) => {
                    void onChangeStatus(task.id, event.target.value as TaskStatus)
                        .catch(error => console.error('Failed to update task status:', error))
                }}>
                    <option value="ToDo">To Do</option>
                    <option value="InProgress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>
                <button 
                type = "button" 
                onClick={() => onDeleteTask(task.id)}>Delete</button>
                <button
                type="button"
                onClick={() => onReorderTask(task.id, index - 1)}>Up</button>
                <button
                type="button"
                onClick={() => onReorderTask(task.id, index + 1)}>Down</button>
            </li>   
    )
}
export default TaskCard