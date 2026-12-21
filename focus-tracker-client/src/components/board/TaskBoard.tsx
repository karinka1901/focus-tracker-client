import type { Task } from '../../types/Task'
import type { TaskStatus } from '../../types/TaskStatus'
import TaskColumn from './TaskColumn'
import './TaskBoard.css'

type TaskBoardProps = {
  tasks: Task[]
  onChangeStatus: (taskId: number, status: TaskStatus) => Promise<void>
  onDeleteTask: (taskId: number) => void
  onReorderTask: (taskId: number, sortOrder: number) => void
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

function TaskBoard({tasks, onChangeStatus, onDeleteTask, onReorderTask}: TaskBoardProps){

    const groupedTasks = groupTasks(tasks)

    return(

        <div className="task-board">
        <TaskColumn
            title='To Do'
            tasks= {groupedTasks.ToDo}
            status='ToDo' 
            onChangeStatus={onChangeStatus}
            onDeleteTask ={onDeleteTask}
            onReorderTask={onReorderTask}
        />
        <TaskColumn
            title='In Progress'
            tasks={groupedTasks.InProgress}
            status='InProgress' 
            onChangeStatus={onChangeStatus}
            onDeleteTask ={onDeleteTask}
            onReorderTask={onReorderTask}
        />
        <TaskColumn
            title='Completed'
            tasks={groupedTasks.Completed}
            status='Completed' 
            onChangeStatus={onChangeStatus}
            onDeleteTask ={onDeleteTask}
            onReorderTask={onReorderTask}
        />

        </div>
    )

}
export default TaskBoard