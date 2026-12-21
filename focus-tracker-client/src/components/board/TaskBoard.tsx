import type { Task } from '../../types/Task'
import type { TaskStatus } from '../../types/TaskStatus'
import TaskColumn from './TaskColumn'
import './TaskBoard.css'
import { DragDropProvider } from '@dnd-kit/react'
import { move } from '@dnd-kit/helpers'
import { isSortable } from '@dnd-kit/react/sortable'
import { useEffect, useRef, useState } from 'react'
import type { UpdateTaskData } from '../../types/UpdateTaskData'

type TaskBoardProps = {
  tasks: Task[]
  onChangeStatus: (taskId: number, status: TaskStatus) => Promise<void>
  onDeleteTask: (taskId: number) => void
  onReorderTask: (taskId: number, sortOrder: number) => Promise<void>
  onTaskDropped: (taskId: number, status: TaskStatus, sortOrder:number) => Promise<void>
  onUpdateTask: (updatedTask: UpdateTaskData) => Promise<void>
}
type TaskGroups = Record<TaskStatus, Task[]>

const groupTasks = (tasks: Task[]): TaskGroups => ({
    ToDo: tasks
    .filter(task => task.status === 'ToDo')
    .sort((a,b) => a.sortOrder - b.sortOrder),

    InProgress: tasks
    .filter(task => task.status === 'InProgress')
    .sort((a,b) => a.sortOrder - b.sortOrder),

    Completed: tasks
    .filter(task => task.status === 'Completed')
    .sort((a,b) => a.sortOrder - b.sortOrder)
  })

function TaskBoard({tasks, onChangeStatus, onDeleteTask, onReorderTask, onTaskDropped, onUpdateTask}: TaskBoardProps){

    const [groupedTasks, setGroupedTasks] = useState<TaskGroups>(
        () => groupTasks(tasks)
    )
    
    const previousGroups = useRef<TaskGroups | null>(null)
    
    useEffect(() => {
        setGroupedTasks(groupTasks(tasks))
    }, [tasks])

    return(
        <DragDropProvider
        onDragStart={() => {
            previousGroups.current = groupedTasks
        }}
    
        onDragOver={(event) => {
            setGroupedTasks((currentGroups) => {
                return move(currentGroups, event)
            })
        }}
    
        onDragEnd={async (event) => {
            if (event.canceled) {
                if (previousGroups.current) {
                    setGroupedTasks(previousGroups.current)
                }
                previousGroups.current = null
                return
            }
        
            const { source } = event.operation
        
            if (!isSortable(source)) {
                previousGroups.current = null
                return
            }
        
            const taskId = Number(source.id)
            const newStatus = source.group as TaskStatus
            const newSortOrder = source.index + 1
        
            try {
                await onTaskDropped(taskId, newStatus, newSortOrder)
            } catch (error) {
                if (previousGroups.current) {
                    setGroupedTasks(previousGroups.current)
                }
                console.error('Failed to save task movement:', error)
            }
        
            previousGroups.current = null
        }}
      >

        <div className="task-board">
        <TaskColumn
            title='To Do'
            tasks= {groupedTasks.ToDo}
            status='ToDo' 
            onChangeStatus={onChangeStatus}
            onDeleteTask ={onDeleteTask}
            onReorderTask={onReorderTask}
            onUpdateTask={onUpdateTask}
   
        />
        <TaskColumn
            title='In Progress'
            tasks={groupedTasks.InProgress}
            status='InProgress' 
            onChangeStatus={onChangeStatus}
            onDeleteTask ={onDeleteTask}
            onReorderTask={onReorderTask}
            onUpdateTask={onUpdateTask}
  
        />
        <TaskColumn
            title='Completed'
            tasks={groupedTasks.Completed}
            status='Completed' 
            onChangeStatus={onChangeStatus}
            onDeleteTask ={onDeleteTask}
            onReorderTask={onReorderTask}
            onUpdateTask={onUpdateTask}

        />

        </div>
        </DragDropProvider>
    )

}
export default TaskBoard