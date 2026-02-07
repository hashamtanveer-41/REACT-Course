import { useState } from 'react'
import './App.css'


function userCounter(intialValue = 0) {

  const [count, setCount] = useState(intialValue);

  const increment = () => setCount(count +1);
  const decrement = () => setCount(count -1);
  const resetCount = () => setCount(intialValue);
    return {increment, decrement, count, resetCount};
}

export default userCounter;