import { useState } from "react"
import type { Task } from "../../types/Task"
import type { TaskStatus } from "../../types/TaskStatus"
import './TaskCard.css'
import { useSortable } from "@dnd-kit/react/sortable"
import TaskColumn from "../board/TaskColumn"
import type { UpdateTaskData } from "../../types/UpdateTaskData"

type TaskCardProps = {
    task: Task
    index: number
    column: TaskStatus
    onChangeStatus: (taskId: number,  status: TaskStatus) => Promise<void>
    onDeleteTask: (taskId: number) => void
    onReorderTask: (taskId: number, sortOrder: number) => void
    onUpdateTask: (updatedTask: UpdateTaskData) => Promise<void>
  
}

function TaskCard({task, index, column, onChangeStatus, onDeleteTask, onReorderTask, onUpdateTask}: TaskCardProps){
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

      const [isEditing, setIsEditing] = useState(false)
      const [editedTitle, setEditedTitle] = useState(task.title)
      const [editedDescription, setEditedDescription] = useState(task.description ?? '')
      const [editedStatus, setEditedStatus] = useState<TaskStatus>(task.status)

      const handleCancel = () => {
        setEditedTitle(task.title)
        setEditedDescription(task.description ?? '')
        setEditedStatus(task.status)
        setIsEditing(false)
    }
    const handleSave = async() => {
      if (!editedTitle.trim()) {
        alert('Task title is required')
        return
    }

    const updatedTask: UpdateTaskData = {
        id: task.id,
        title: editedTitle.trim(),
        description: editedDescription.trim() || null,
        status: editedStatus
    }

    try {
        await onUpdateTask(updatedTask)
        setIsEditing(false)
    } catch (error) {
        console.error('Failed to save task:', error)
    }
    }

      return(
            <li key={task.id} ref={ref} className={`task-card ${isDragging ? 'dragging' : ''}`}>  
              {isEditing ? (
                  <div className="task-edit-form">
                      <label> Title
                          <input
                              type="text"
                              value={editedTitle}
                              onChange={event => setEditedTitle(event.target.value)} />
                      </label>

                      <label> Description
                          <textarea
                              value={editedDescription}
                              onChange={event => setEditedDescription(event.target.value)}/>
                      </label>

                      <label> Status
                          <select
                              value={editedStatus}
                              onChange={event => setEditedStatus(event.target.value as TaskStatus)}>
                              <option value="ToDo">To Do</option>
                              <option value="InProgress">In Progress</option>
                              <option value="Completed">Completed</option>
                          </select>
                      </label>

                      <button 
                        type="button" 
                        onClick={handleCancel}> Cancel</button>

                      <button 
                        type="button"
                        onClick={handleSave}>Save</button>
                  </div>
              ) : (
                <>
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
                    disabled={index === 0}
                    onClick={() => onReorderTask(task.id, index )}>Up</button>
                  <button
                    type="button"
                   
                    onClick={() => onReorderTask(task.id, index + 2)}>Down</button>
                  <button
                      type="button"
                      onClick={() => setIsEditing(true)}>Edit</button>
                </>
               )}
            </li>   
                    
    )
}
export default TaskCard