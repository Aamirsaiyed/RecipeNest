import React from 'react'
import Navbar from './Components/Navbar'
import Mainroutes from './routes/Mainroutes'

const App = () => {
  return (
    <div className='min-h-screen'>
      <Navbar />
      <Mainroutes />
    </div>
  )
}

export default App