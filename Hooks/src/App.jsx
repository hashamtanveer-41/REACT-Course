import { useEffect, useRef, useState } from 'react'
import './App.css'


function App() {

    const inputRef = useRef(0);
    const inputRefNext = useRef(0);

    const focusInput = ()=>{
      inputRef.current.focus();
      inputRef.current.style.backgroundColor = 'yellow';
    };

     const focusInputNext = ()=>{
      inputRefNext.current.focus();
      inputRefNext.current.style.backgroundColor = 'yellow';
    };

     const inputReset = ()=>{
      inputRef.current.style.backgroundColor = 'white';
      inputRefNext.current.style.backgroundColor = 'white';
    };


    // const [stateCount, setStateCount] = useState(0);
    // const refState = useRef(0);

    // useEffect(()=>{
    //   console.log('Component Rerendered..');
    // })
    // const incrementStateCount = ()=>{
    //   setStateCount(stateCount +1)
    // };

    // const incrementRefCount = () => {
    //   refState.current += 1;
    //   console.log(`REf count value: ${refState.current}`);
      
    // };
  return (
    <>
     {/* <div className='time-display'>
      <h3>State Count: {stateCount}</h3>
     <button onClick={incrementStateCount}>Increment State Count </button>
      <h3>REf Count: {refState.current}</h3>
      <button onClick={incrementRefCount}>Increment REf Count</button>
     </div> */}

     <div className='focus'>
      <input ref={inputRef} type='text' placeholder='Focus me'></input>
      <button onClick={focusInput}> Focus and highLight</button>

      <input ref={inputRefNext} type='text' placeholder='Focus me'></input>
      <button onClick={focusInputNext}> Focus Next and highLight</button>

      <button onClick={inputReset}> Reset</button>
     </div>
    </>
  )
}

export default App
