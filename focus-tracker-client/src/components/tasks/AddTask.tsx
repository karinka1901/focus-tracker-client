import { useState } from "react"
import { useAuth } from "../../context/AuthContext"
import { createTaskAsync } from "../../services/taskService"
import type { CreateTaskData } from "../../types/CreateTaskData"
import type { Task } from "../../types/Task"

type AddTaskProps = {
    tasks: Task[]
    onTaskCreated: (task: Task) => void
  }
  
function AddTask({tasks, onTaskCreated} : AddTaskProps){
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')

    const {token} = useAuth()

    const sortOrder =
        Math.max(
        0,
        ...tasks
            .filter(task => task.status === 'ToDo')
            .map(task => task.sortOrder)
        ) + 1

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault() //prevents reloading
      
        if (!token) return

        try {
            const taskData: CreateTaskData = {
                title,
                description: description.trim() === '' ? null : description,
                status: 'ToDo',
                sortOrder: sortOrder

              }
              
              const newTask = await createTaskAsync(taskData, token)
              onTaskCreated(newTask)
              
        } catch (error){
            console.error('Couldnt create task')
        }

    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Ttitle</label>
                <input 
                id = "title"
                type = "text"
                value = {title}
                onChange={(event) => setTitle(event.target.value)} 
                required/>
                
                <label htmlFor="description">Description</label>
                <input 
                id = "description"
                type = "text"
                value = {description}
                onChange={(event) => setDescription(event.target.value)}/>

                <button type="submit">Add Task</button>
            </form>
        </div>
    )
}

export default AddTask