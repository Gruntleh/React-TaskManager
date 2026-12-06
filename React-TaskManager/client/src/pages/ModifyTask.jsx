import { useState } from 'react'
import { api } from '../api.jsx'
export default function ModifyTask(){
    const [ taskID, setTaskID ] = useState('')
    const [ taskTitle, setTaskTitle ] = useState('')
    const [ taskPriority, setTaskPriority ] = useState(0)
    const [ message, setMessage ] = useState('')
    const [ taskComplete, setTaskComplete] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault()
                const { error } =  await api(`/api/tasks/${taskID}`, {
                    method: 'PUT',
                    body: { Title: taskTitle, Done: taskComplete, Priority: taskPriority},
                })
                if (error) setMessage(error)
                else setMessage("Task Updated")
    }

    return(
        <section className="narrow">
            <h1>Modify a task</h1>
            <form className="panel" onSubmit={handleSubmit}>
                <label className="taskID">
                    Task ID:
                    <input type='text' value={taskID} onChange={(e) => setTaskID(e.target.value)} required />
                </label>
                <label>
                    Task Title:
                    <input type='text' value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} required />
                </label>
                <label>
                    Priority:
                    <input type='number' value={taskPriority} min="0" max="3" onChange={(e) => setTaskPriority(e.target.value)} required />
                </label>
                <p>Task Complete: </p>
                <div className='radio-group'>
                    <label className='radio'>
                    Completed
                    <input type='radio' name='completed' value="true" onChange={(e) => setTaskComplete(e.target.value)} />
                </label>
                <label className='radio'>
                    Not Completed
                    <input type='radio' name='completed' value="false" onChange={(e) => setTaskComplete(e.target.value)} />
                </label>
                </div>
                <button className='btn-modify' type="submit">Modify Task</button>
                {message && <p className="message">{message}</p>}
            </form>
        </section>
    )
}