import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landingpage from './components/Landingpage'
import Login from './components/Login'
import Registration from './components/Registration'
import Ticketpage from './components/Ticketpage'
import Updatepage from './components/Updatepage'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landingpage/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Registration/>}/>
        <Route path="ticket" element={<Ticketpage/>}/>
        <Route path='/update' element={<Updatepage/>}/>

      </Routes>
    </Router>
  )
}

export default App