import { configureStore } from "@reduxjs/toolkit"
import counterReducer from "./counterSlice"
import tasksReducer from "./reducer"

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        tasks: tasksReducer,
    },
})