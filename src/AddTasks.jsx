import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from './Features/tasksSlice'

function AddTasks() {
    const [value, setValue] = useState("")
    const dispatch = useDispatch()

    function onSubmit(e) {
        e.preventDefault();
        if (value.trim() !== "") {
            dispatch(addTask(value));
            setValue("");
        }
    }
    
    return (
        <div style={{ margin: '20px 0' }}>
            <h2>Add New Task</h2>
            <form onSubmit={onSubmit} style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                <input 
                    type="text" 
                    value={value} 
                    onChange={(e) => setValue(e.target.value)} 
                    placeholder="Enter task description"
                    style={{ padding: '8px', width: '300px' }}
                />
                <button 
                    type="submit" 
                    style={{ 
                        padding: '8px 16px', 
                        backgroundColor: '#4CAF50', 
                        color: 'white', 
                        border: 'none', 
                        cursor: 'pointer' 
                    }}
                >
                    Add Task
                </button>
            </form>
        </div>
    )
}


export default AddTasks