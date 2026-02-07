import './App.css'
import {BrowserRouter as Router, Route,Routes, Link } from 'react-router-dom'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import Team from './Team'
import NotFound from './NotFound'
import CurrentLocation from './CurrentLocation'
import Dashboard from './Dashboard'

function App() {
  return (
    <Router>
      <div className='min-h-screen bg-gray-150'>
      <nav className='bg-blue-700 p-4'>
        <ul className='flex justify-center space-x-5'>
          <li><Link
          className='text-white hover:bg-yellow-400 font-bold transition duration-400 ' to='/'>Home</Link></li>
          <li><Link 
          className='text-white hover:bg-yellow-400 font-bold transition duration-400 ' to='/contact'>Contact</Link></li>
          <li><Link 
          className='text-white hover:bg-yellow-400 font-bold transition duration-400 ' to='/about'>About</Link></li>
        </ul>
      </nav>
      <CurrentLocation/>
      <div className='container mx-auto py-8'>
      <Routes>
        <Route path='/' element= {<Home />}/>
        <Route path='/about' element= {<About />}>
           <Route path='team' element= {<Team />}/>
        </Route>
        <Route path='/dashboard' element= {<Dashboard />}/>
        <Route path='/contact' element= {<Contact />}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
      </div>
      </div>
    </Router>
  )
}

export default App
