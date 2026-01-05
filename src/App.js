import './App.css'
import { useSelector, useDispatch } from "react-redux"
import { increment, decrement, reset } from "./redux/counterSlice"
import Tasks from "./components/Tasks"

function App() {
  const value = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div style={{ padding: 30, fontFamily: "sans-serif" }}>
      <h1>Redux Toolkit Counter</h1>
      <h2>{value}</h2>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(reset())}>Reset</button>

      <Tasks />
    </div>
  )
}

export default App