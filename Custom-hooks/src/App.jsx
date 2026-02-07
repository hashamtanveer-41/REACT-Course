import './App.css'
import userCounter from './useCounter'


function App() {
const {count, increment, decrement, resetCount} = userCounter(10);

  return (
    <>
    <div>
      <h1> Count: {count}</h1>

      <button onClick={increment}> Increment</button>
      <button onClick={decrement}> Increment</button>
      <button onClick={resetCount}>Reset </button>
     </div>
    </>
  )
}

export default App
