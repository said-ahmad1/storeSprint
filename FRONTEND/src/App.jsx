import React from 'react'
import Routing from './routes/Routing'
import UserNav from './components/UserNav'

const App = () => {
  return (
    <div>
      <UserNav/>
      <div className='bg-zinc-100 overflow-hidden'>
      <Routing/>
      </div>
      
    </div>
  )
}

export default App
