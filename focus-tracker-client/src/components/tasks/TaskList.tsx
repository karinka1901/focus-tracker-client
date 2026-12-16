import type { Task } from '../../types/Task'
import type { TaskStatus } from '../../types/TaskStatus'
import './TaskCard.css'

type TaskCardProps = {
  task: Task
  onChangeStatus: (taskId: number, status: TaskStatus) => void
}

function TaskCard({ task, onChangeStatus }: TaskCardProps) {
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

  return (
    <div className="task-card">
      <strong>{task.title}</strong>
      <p>{task.description}</p>

      <span className={`task-status ${status.className}`}>
        Status: {status.label}
      </span>

      <p>Created at: {task.createdAt}</p>

      <button onClick={() => onChangeStatus(task.id, 'ToDo')}>
        Set to To Do
      </button>

      <button onClick={() => onChangeStatus(task.id, 'InProgress')}>
        Set to In Progress
      </button>

      <button onClick={() => onChangeStatus(task.id, 'Completed')}>
        Set to Completed
      </button>
    </div>
  )
}

export default TaskCard