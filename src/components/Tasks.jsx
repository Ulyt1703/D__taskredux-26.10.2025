import React, { useState } from "react"
import { useSelector, useDispatch } from "react-redux"

function Tasks() {
    let tasks = useSelector((state) => state.tasks)
    let dispatch = useDispatch()
    let [text, setText] = useState("")

    let handleAddTask = () => {
        if (text.trim() === ""){
            return
        }
        let newTask = {
            id: Date.now(),
            text,
            completed: false,
        }
        dispatch({ type: "tasks/addTask", payload: newTask })
        setText("")
    }

    let handleDeleteTask = (id) => {
        dispatch({ type: "tasks/deleteTask", payload: id })
        }

    let handleToggleComplete = (id) => {
        dispatch({ type: "tasks/toggleComplete", payload: id })
    }

    return (
        <div style={{ marginTop: 40 }}>
            <h2>Task Planner</h2>
            <input
                type="text"
                placeholder="New task..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                style={{ padding: 5 }}
            />
            <button onClick={handleAddTask} style={{ marginLeft: 10 }}>
                Add
            </button>

        <ul style={{ listStyle: "none", padding: 0, marginTop: 20 }}>
            {tasks.map((task) => (
                <li
                    key={task.id}
                    style={{
                        marginBottom: 10,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        width: 300,
                    }}>
        <div>
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggleComplete(task.id)}
                style={{ marginRight: 10 }}
            />
            <span
                style={{
                    textDecoration: task.completed ? "line-through" : "none",
                }}>
                {task.text}
            </span>
        </div>
            <button onClick={() => handleDeleteTask(task.id)}>Delete</button>
            </li>
            ))}
        </ul>
        </div>
    )
}

export default Tasks