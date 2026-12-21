//main application component, this is where the app starts

import './App.css'
import { useState } from 'react'
import WelcomeTest from './components/WelcomeTest'
import type { Task } from './types/Task'
import TaskBoard from './components/board/TaskBoard'
import type { TaskStatus } from './types/TaskStatus'
import Login from './components/Login'
import { useAuth } from './context/AuthContext'
import { deleteTaskAsync, getTasks, updateTaskAsync, updateTaskOrderAsync, updateTaskStatusAsync } from './services/taskService'
import { useEffect } from 'react'
import AddTask from './components/tasks/AddTask'
import type { UpdateTaskData } from './types/UpdateTaskData'


function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(false)

  //function that changes tasks status
  const handleChangeStatus = async (taskId: number, taskStatus: TaskStatus) => {
    if(!token) return

    try {
      await updateTaskStatusAsync(taskId, taskStatus, token)
      setTasks(await getTasks(token))

      console.log(taskId, taskStatus)

    }catch(error){
      console.error("Failed to update task status", error)
    }
  }

  //retrieve auth
  const {token, logout } = useAuth()

  ////retrievs tasks from backend
 //clears tasks when logged out
  useEffect(() => {
    if(!token) {
      setTasks([])
      return
    }
    //retrievs tasks from backend
    const fetchTasks = async () => {
      setIsLoading(true)
      try {
        const fetchedTasks = await getTasks(token)
        setTasks(fetchedTasks)
      } catch (error){
        console.error("Failed to fetch tasks:", error)
      } finally{
        setIsLoading(false)
      }
    }
    fetchTasks()
  }, [token])

  //task creation
  const handleTaskCreated = (newTask: Task) => {
    setTasks(previousTasks => [...previousTasks, newTask])
  }

  //delete
  const handleDeleteTask = async (taskId: number) => {
    if(!token) return

    try {
      await deleteTaskAsync(taskId, token)

      setTasks(previousTasks => previousTasks.filter(task => task.id != taskId))
    } catch(error){
      console.error('Failed to delete task:', error)
    }
  }

  //update persistent order
  const handleUpdateTaskOrder = async (taskId: number, sortOrder: number) => {
    if (!token) return

    if(sortOrder <= 0) sortOrder = 0
     try{
    await updateTaskOrderAsync(taskId, sortOrder, token)
    console.log("button pressed", taskId, sortOrder)
    setTasks(await getTasks(token))
     } catch(error){
      console.error("Couldnt reorder the task", error)
     }

  }
//update task drop status and order
  const handleTaskDrop = async (taskId: number, newStatus: TaskStatus, newSortOrder: number) => {
    if (!token) return

    const task = tasks.find(task => task.id === taskId)
    if (!task) return

    try {
        // Update status only if the column changed
        if (task.status !== newStatus) {
            await updateTaskStatusAsync(taskId, newStatus, token)
        }

        // Update the task's final position
        await updateTaskOrderAsync(taskId, newSortOrder, token)

        // Refresh once after both operations
        setTasks(await getTasks(token))

    } catch (error) {
        console.error('Failed to persist task movement:', error)
        throw error
    }
}

  const handleTaskEdit = async (updatedTask: UpdateTaskData) => {
    if (!token) return

    try {
        await updateTaskAsync(updatedTask.id, updatedTask, token)

        setTasks(await getTasks(token))
    } catch (error) {
      console.error('Failed to update task:', error)
      throw error
  }
        
  }

  return (

      <div>
        <h1>Focus Tracker</h1>
        <p>Welcome to the Focus Tracker!</p>

        <WelcomeTest name = "Karinka" />

        {token && (
          <button type="button" onClick={logout}>Log Out</button>
           )}

        {token ? (
          isLoading ? (
            <p>Loading tasks</p>
          ) : (
            <>
          <AddTask 
            tasks={tasks}
            onTaskCreated={handleTaskCreated} />
          <TaskBoard
              tasks={tasks}
              onChangeStatus={handleChangeStatus}
              onDeleteTask={handleDeleteTask}
              onReorderTask={handleUpdateTaskOrder}
              onTaskDropped={handleTaskDrop}
              onUpdateTask={handleTaskEdit}
/>
              </>
          )
         ) : (
         <Login />)
        }

      </div>
  )
}
export default App
