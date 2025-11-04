import { useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Router, Routes } from 'react-router'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Register from './pages/Register'
import Events from './pages/Event'
import { AuthContext } from './contexts/AuthContext'
import {Navigate} from 'react-router-dom'
import EventDetail from './pages/EventDetail'
import CreateEvent from './pages/CreateEvent'
import About from './pages/About'
function App() {

  const { user } = useContext(AuthContext)
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route
        path="/login"
        element={user ? <Navigate to="/" /> : <Login />}
      />

      <Route path='/register' element={user ? <Navigate to="/" /> : <Register />} />
      <Route path='events' element={<Events/>}/>
      <Route path='/events/:id' element={<EventDetail/>}/>
      <Route path='/profile' element={<Profile />} />
      <Route path='/createevent' element={user?<CreateEvent />:<Navigate to="/login"/>} />
      <Route path='/about' element={<About />} />
      <Route path='*' element={<NotFound/>}/>
    </Routes>
  )
}

export default App
