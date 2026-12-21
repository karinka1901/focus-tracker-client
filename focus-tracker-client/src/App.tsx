//main application component, this is where the app starts

import './App.css'
import { useState } from 'react'
import WelcomeTest from './components/WelcomeTest'
import type { Task } from './types/Task'
import TaskBoard from './components/board/TaskBoard'
import type { TaskStatus } from './types/TaskStatus'
import Login from './components/Login'
import { useAuth } from './context/AuthContext'
import { deleteTaskAsync, getTasks, updateTaskOrderAsync, updateTaskStatusAsync } from './services/taskService'
import { useEffect } from 'react'
import AddTask from './components/tasks/AddTask'
import type { TaskOrder } from './types/TaskOrder'
import TaskCard from './components/tasks/TaskCard'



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

    if(sortOrder <= 0) sortOrder = 1
     try{
    await updateTaskOrderAsync(taskId, sortOrder, token)
    setTasks(await getTasks(token))
     } catch(error){
      console.error("Couldnt reorder the task", error)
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
          <AddTask onTaskCreated={handleTaskCreated} />
          <TaskBoard
              tasks={tasks}
              onChangeStatus={handleChangeStatus}
              onDeleteTask={handleDeleteTask}
              onReorderTask={handleUpdateTaskOrder}/>
              </>
          )
         ) : (
         <Login />)
        }

      </div>
  )
}
export default App
