import React from 'react'
import { Route, Routes } from "react-router-dom";
import Navabar from './components/navabar'
import Homepage from './pages/homepage'

const App = () => {
  return (
    <Routes>  
      <Route path='/' element={< Homepage/>} />
      
      </Routes>
  )
}

export default App