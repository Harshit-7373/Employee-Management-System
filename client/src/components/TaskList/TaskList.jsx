import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data, onTaskUpdate }) => {
    if (!data || !data.tasks) {
        return null;
    }

    return (
        <div id='tasklist' className='h-[50%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-1 mt-16'>
            {data.tasks.map((elem, idx) => {
                const taskKey = elem.id || idx;

                if (elem.active) {
                    return <AcceptTask key={taskKey} data={elem} onTaskUpdate={onTaskUpdate} />
                }
                if (elem.new_task || elem.newTask) {
                    return <NewTask key={taskKey} data={elem} onTaskUpdate={onTaskUpdate} />
                }
                if (elem.completed) {
                    return <CompleteTask key={taskKey} data={elem} />
                }
                if (elem.failed) {
                    return <FailedTask key={taskKey} data={elem} />
                }

                return null;
            })}
        </div>
    )
}

export default TaskList