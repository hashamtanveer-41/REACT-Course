import './App.css'
import DarkModeToggle from './DarkModeToggle'

function App() {
  return (
    <>
      <div className='p-4 bg-white min-h-screen dark:bg-gray-800 dark:text-white'>
       <DarkModeToggle/>
        <h1 className='text-2xl'>Welcome to the Dark mode app</h1>
        <p> This is implementation of using Tailwind CSS to change the mode of the app</p>
      </div>


      {/* <div className='bg-gray-100 p-4'>
        <ul className='list-none md:flex md:gap-4'>
          <li className='bg-blue-400 text-white p-2 m-2 rounded-lg md:px-4'> field 1</li>
          <li className='bg-blue-400 text-white p-2 m-2 rounded-lg '> field 2</li>
          <li className='bg-blue-400 text-white p-2 m-2 rounded-lg '> field 3</li>
        </ul>
      </div> */}

      {/* <div className='bg-gray-100 flex justify-center items-center h-screen'>
        <div className='bg-white p-8 rounded-lg shadow-lg'>
          <h1 className='text-2x1 font-bold text-gray-800 '>Hi </h1>
          <p className='text-gray-600'>This is a simple example using Tailwind css project</p>
        </div>
      </div> */}
    </>
  )
}

export default App
