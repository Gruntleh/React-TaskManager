import { useState } from "react"
import { api } from '../api.jsx'
import { useNavigate } from "react-router"

export default function AddTasks() {
    const [title, setTitle] = useState('')
    const [priority, setPriority] = useState(0)
    const [message, setMessage] = useState('')
    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        const { error } =  await api('/api/tasks', {
            method: 'POST',
            body: { Title: title, Done: false, Priority: priority},
        })
        if (error) setMessage(error)
        else setMessage("Task Added!")
    }
    return (
        <section className="narrow">
            <h1>Add a task</h1>
            <form className="panel" onSubmit={handleSubmit}>
                <label>
                    Task:
                    <input type='text' value={title} onChange={(e) => setTitle(e.target.value)} required />
                </label>
                <label>
                    Priority:
                    <input type='number' value={priority} min="0" max="3" onChange={(e) => setPriority(e.target.value)} required />
                </label>
                <button className='btn-add' type="submit">Add Task</button>
                {message && <p className="message">{message}</p>}
            </form>
        </section>
    )
}