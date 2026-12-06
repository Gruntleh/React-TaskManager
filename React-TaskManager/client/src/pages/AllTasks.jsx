import { useState, useEffect } from 'react';
import { api } from '../api.jsx'
import TaskCard from '../components/TaskCard.jsx'

export default function AllTasks() {
    const [ tasks, setTasks ] = useState([])
    const [ error, setError ] = useState('')

    async function loadTasks() {
        const { data, error } = await api('/api/tasks')
        if (error) setError(error)
        else setTasks(data)
    }

    useEffect(() => {
        loadTasks()
    }, [])

    return(
        <>
            <h1>All Tasks</h1>
            <p className="lead">List of all current tasks</p>
            {error && <p className='message'>{error}</p>}
            {tasks.length === 0 && !error && <p className='empty'>Nothing to display</p>}
            <div className='grid'>
                {tasks.map((task) => (
                    <TaskCard key={task._id} task={task} onChange={loadTasks} />
                ))}
            </div>
        </>
    );
}