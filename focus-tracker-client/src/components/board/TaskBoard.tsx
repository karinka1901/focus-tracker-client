import type { Task } from '../../types/Task'
import type { TaskStatus } from '../../types/TaskStatus'
import TaskColumn from './TaskColumn'
import './TaskBoard.css'
import { DragDropProvider } from '@dnd-kit/react'
import { move } from '@dnd-kit/helpers'
import { isSortable } from '@dnd-kit/react/sortable'


type TaskBoardProps = {
  tasks: Task[]
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>
  onChangeStatus: (taskId: number, status: TaskStatus) => void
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

function TaskBoard({tasks, setTasks, onChangeStatus}: TaskBoardProps){
    const groupedTasks = groupTasks(tasks)
    return(
        <DragDropProvider
            onDragOver = {(event) => {
                const {source, target} = event.operation

                if(!source || !target || !isSortable(source)) return

                setTasks(previousTasks => {
                    const grouped = groupTasks(previousTasks)
                    const updatedGroups = move(grouped, event)

                    // console.log('Updated order:', updatedGroups)

                    return (Object.entries(updatedGroups) as [TaskStatus, Task[]][])
                        .flatMap(([status, columnTasks]) =>
                        columnTasks.map((task, index) => ({
                            ...task,
                            status,
                            sortOrder: index
                        })))
                })
            }}
          >

        <div className="task-board">
        <TaskColumn
            title='To Do'
            tasks= {groupedTasks.ToDo}
            status='ToDo' 
            onChangeStatus={onChangeStatus}
        />
        <TaskColumn
            title='In Progress'
            tasks={groupedTasks.InProgress}
            status='InProgress' 
            onChangeStatus={onChangeStatus}
        />
        <TaskColumn
            title='Completed'
            tasks={groupedTasks.Completed}
            status='Completed' 
            onChangeStatus={onChangeStatus}
        />

        </div>
        </DragDropProvider>
    )

}
export default TaskBoard