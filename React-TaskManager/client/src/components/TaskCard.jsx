import { useState } from 'react';
import { api } from '../api.jsx';

export default function TaskCard({ task, onChange }){
    const [ note, setNote ] = useState('')

    async function markCompleted(){
        // if (!confirm(`${task.Title} is complete?`)) return
        const { error } = await api(`/api/tasks/${task._id}`, { 
            method: 'PUT',
            body: { Done: true },
          })
          if (error) setNote(error)
            else onChange()
    }

    async function removeTask(){
        // if (!confirm(`Delete "${task.Title}?"`)) return
        const { error } = await api(`/api/tasks/${task._id}`, { 
            method: 'DELETE',
          })
          if (error) setNote(error)
            else onChange()
    }
    return (
        <article className={task.Done ? 'card done' : 'card'}>
            <span className="badge">{task.Done ? 'Task Complete' : 'Task in progress'}</span>
            <h3>{task.Title}</h3>
            <p className='id'>ID: {task._id}</p>
            <p className="priority">Task priority: {task.Priority}</p>
            <p className="meta">Date task created: {task.createdAt}</p>
            <div className="actions">
                {task.Done ? 
                    <p>&#x2714;</p> : <button className='btn-complete' onClick={markCompleted}>Complete</button> 
                }
                <button className='btn-remove' onClick={removeTask}>Remove</button>
            </div>
            {note && <p className='note'>{note}</p>}
        </article>
    )
}