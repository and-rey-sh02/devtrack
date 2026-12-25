import { type Task  } from "../types/task";
import TaskCard from './TaskCard'

interface TaskListProps {
    tasks: Task[],
    onDeleteTask: (id: string) => void,
    onEditTask: (id: string) => void
}

function TaskList({ tasks, onDeleteTask, onEditTask }: TaskListProps) {
    return(
        <div className="flex flex-col gap-4">
            {
                tasks.map(task => (
                    <TaskCard key={task.id} task={task} onDeleteTask={onDeleteTask} onEditTask={onEditTask} />
                ))
            }
        </div>
    )
}

export default TaskList;