import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState([{id: 1, value: 0}]);
 // const [val, setVal ] = useState(0);
 // const [step, setStep] = useState(1);
 const addCounter = () =>{
  setCount([...count, {id: count.length+1, value: 0}]);
 };

 const incrementCounter = (id)=>{
    setCount(
     count.map(
      counter => counter.id === id ? {...counter, value: counter.value+1}: counter
     ) 
    );
 };


  return (
    <>
      <div className='app-container'>
      <button onClick={addCounter}> Add Counter</button>
      <ul>
        {count.map( count => (
          <li key={count.id}>
            Counter {count.id}: Value: {count.value}
            <button onClick={() => incrementCounter(count.id)}>Increment</button>
          </li>
        ))}
      </ul>




        {/* <h1>Count is: {count}</h1>
        <input type='number' 
                value={step}
                onChange= {(e)=>setStep(parseInt(e.target.value))  }/>
        <button onClick={()=>setCount(count+step)} >Increment </button>
        <button onClick={()=>setCount(count-step)}>Decrement</button>
        <button onClick={
          ()=>{setCount(c => c+1 )
           setCount(c =>c+1)
          }
        }>+2</button> */}
      </div>
    </>
  )
}

export default App
