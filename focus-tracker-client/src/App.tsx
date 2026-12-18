//main application component, this is where the app starts

import './App.css'
import { useState } from 'react'
import WelcomeTest from './components/WelcomeTest'
import type { Task } from './types/Task'
import TaskBoard from './components/board/TaskBoard'
import type { TaskStatus } from './types/TaskStatus'
import Login from './components/Login'
import { useAuth } from './context/AuthContext'
import { getTasks } from './services/taskService'


function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
        id: 1,
        title: 'Study React',
        description: 'Learn components and props',
        status: 'InProgress',
        createdAt: '2026-12-16T09:00:00Z',
        updatedAt: null,
        sortOrder: 0
    },
    {
        id: 2,
        title: 'Finish backend',
        description: 'Complete the focus session functionality',
        status: 'Completed',
        createdAt: '2026-12-15T10:00:00Z',
        updatedAt: '2026-12-16T08:00:00Z',
        sortOrder: 0
    },
    {
        id: 3,
        title: 'Build frontend',
        description: 'Create the task list component',
        status: 'ToDo',
        createdAt: '2026-12-16T11:00:00Z',
        updatedAt: null,
        sortOrder: 0
    },
    {
      id: 4,
      title: 'Build frontend',
      description: 'Create the task list component',
      status: 'ToDo',
      createdAt: '2026-12-16T11:00:00Z',
      updatedAt: null,
      sortOrder: 0
  }
  ])

  //function that changes tasks status
  const changeTaskStatus = (taskId: number, taskStatus: TaskStatus) =>{
    setTasks(previousTasks => 
        previousTasks.map(task =>
            task.id === taskId
            ? { ...task, status: taskStatus }
            : task     
  ))}
 const {token, logout } = useAuth()
 

  return (

      <div>
        <h1>Focus Tracker</h1>
        <p>Welcome to the Focus Tracker!</p>

        <WelcomeTest name = "Karinka" />

        {token && (
          <button type="button" onClick={logout}>Log Out</button>
           )}

        {token 
        ? (<TaskBoard
            tasks={tasks}
            setTasks={setTasks}
            onChangeStatus={changeTaskStatus}/>
          ) 
        : (<Login />)
        }
     
      </div>
  )
}

export default App
