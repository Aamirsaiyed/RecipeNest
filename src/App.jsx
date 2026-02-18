import React from 'react'
import Navbar from './Components/Navbar'
import Mainroutes from './routes/Mainroutes'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-cream-100'>
      <Navbar />
      <Mainroutes />
      <Footer />
    </div>
  )
}

export default App