let tasksState = [
    { id: 0, text: "Learn HTML and CSS", completed: true },
    { id: 1, text: "Get good at JavaScript", completed: true },
    { id: 2, text: "Master React", completed: false },
    { id: 3, text: "Discover Redux", completed: false },
    { id: 4, text: "Build amazing apps", completed: false },
]

const tasksReducer = (state = tasksState, action) => {
    switch (action.type) {
        case "tasks/addTask":
            return [...state, action.payload]
        case "tasks/deleteTask":
            return state.filter((task) => task.id !== action.payload)
        case "tasks/toggleComplete":
            return state.map((task) =>
                task.id === action.payload
                    ? { ...task, completed: !task.completed }
                    : task
            )
        default:
            return state
    }
}

export default tasksReducer