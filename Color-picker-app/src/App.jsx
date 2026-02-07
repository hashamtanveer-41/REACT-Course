import { useState } from 'react'
import './App.css'

function App() {

    const [backgroundColor, setBackgroundColor] = useState('#ffffff');
    const colors = ['#ff0000', '#38bc74', '#00ffff', '#ffb233'];
    const handleColorChange = (color) => {
        setBackgroundColor(color);
    }
    return (
    <>
      <div className='app-container' style={{backgroundColor}}>
       <h1>Color Picker</h1>
       <div className='color-palette'>
        {colors.map((color, index) => (
          <div 
          key={index}
          className='color-box'
          style={{backgroundColor: color}}
          onClick={()=> {handleColorChange(color)}}
          ></div>
        ))}
       </div>
       <div className='custom-color-change'>
        <input type='color'
                value={backgroundColor}
                onChange={(e) => handleColorChange(e.target.value)}
  ></input>
       </div>
      </div>
    </>
  )
}

export default App
