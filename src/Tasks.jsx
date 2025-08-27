import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleTask, editTask, deleteTask } from './Features/tasksSlice'

function Tasks() {
  const dispatch = useDispatch()
  const [editingId, setEditingId] = useState(null);
  const [draftTask, setDraftTask] = useState("");

  const tasks = useSelector(state => state.tasks.items)
  const filter = useSelector(state => state.tasks.filter)

  const filteredTasks = tasks.filter(task => {
    if (filter === "all") return true;
    if (filter === "Done") return task.isDone;
    if (filter === "Not Done") return !task.isDone;
    return true;
  });

  function startEdit(task) {
    setEditingId(task.id);
    setDraftTask(task.description);
  }

  function saveEdit(id) {
    dispatch(editTask(id, draftTask));
    setEditingId(null);
    setDraftTask("");
  }
  
  return (
    <div>
      <h2>Tasks</h2>
      <ul>
        {filteredTasks.map(task => (
          <li key={task.id}>
            <input 
              type="checkbox" 
              checked={task.isDone} 
              onChange={() => dispatch(toggleTask(task.id))}
            />
            
            {editingId === task.id ? (
              <div>
                <input
                  type="text"
                  value={draftTask}
                  onChange={(e) => setDraftTask(e.target.value)}
                />
                <button onClick={() => saveEdit(task.id)}>Save</button>
              </div>
            ) : (
              <div>
                <span style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>
                  {task.description}
                </span>
                <button onClick={() => startEdit(task)}>Edit</button>
                <button onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Tasks