import type { Task } from '../../types/Task'
import type { TaskStatus } from '../../types/TaskStatus'
import TaskColumn from './TaskColumn'
import './TaskBoard.css'
import { DragDropProvider } from '@dnd-kit/react'
import { isSortable } from '@dnd-kit/react/sortable'

type TaskBoardProps = {
  tasks: Task[]
  onChangeStatus: (taskId: number, status: TaskStatus) => void
  onReorderTasks: (status: TaskStatus, fromIndex: number, toIndex:number) => void
}

function TaskBoard({tasks, onChangeStatus, onReorderTasks}: TaskBoardProps){
    const todoTasks = tasks.filter(task => task.status === 'ToDo')
    const inProgressTask = tasks.filter(task => task.status === 'InProgress')
    const completedTask = tasks.filter(task => task.status === 'Completed')
    return(
        <DragDropProvider

        onDragEnd={(event) => {
            if (event.canceled) return
          
            const { source } = event.operation
          
            if (isSortable(source)) {
              console.log('Initial index:', source.initialIndex)
              console.log('Current index:', source.index)
              console.log('Initial group:', source.initialGroup)
              console.log('Current group:', source.group)
            }
            
            
          }}>

  
        <div className="task-board">
        <TaskColumn
            title='To Do'
            tasks={todoTasks}
            status='ToDo' 
            onChangeStatus={onChangeStatus}
            onReorderTasks ={onReorderTasks}
        />
        <TaskColumn
            title='In Progress'
            tasks={inProgressTask}
            status='InProgress' 
            onChangeStatus={onChangeStatus}
            onReorderTasks ={onReorderTasks}
        />
        <TaskColumn
            title='Completed'
            tasks={completedTask}
            status='Completed' 
            onChangeStatus={onChangeStatus}
            onReorderTasks ={onReorderTasks}
        />

        </div>
        </DragDropProvider>
    )

}
export default TaskBoard