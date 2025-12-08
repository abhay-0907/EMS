import { useContext, useState } from 'react'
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
import Footer from './components/Footer'
import Navbar from './components/Navbar/Index'


const GlobalBackground = () => (
  // <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
  //   <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50">
  //     <div className="absolute top-10 left-10 w-72 h-72 bg-violet-400 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-float"></div>
  //     <div className="absolute top-20 right-20 w-96 h-96 bg-fuchsia-400 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-float animation-delay-2000"></div>
  //     <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-float animation-delay-4000"></div>
  //     <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-float animation-delay-6000"></div>
  //     <div className="absolute top-1/3 left-1/2 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float animation-delay-3000"></div>
  //     <div className="absolute bottom-1/3 right-1/2 w-56 h-56 bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-float animation-delay-5000"></div>
  //   </div>
  // </div>
      <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-white to-gray-50"></div>
      
      {/* Large soft green glow in center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-green-300/30 rounded-full filter blur-[80px] animate-pulse-slow"></div>
      
      {/* Additional subtle glows */}
      <div className="absolute top-20 right-20 w-[400px] h-[400px] bg-blue-300/20 rounded-full filter blur-[100px] animate-float-slow"></div>
      <div className="absolute bottom-40 left-40 w-[500px] h-[500px] bg-purple-100/20 rounded-full filter blur-[100px] animate-float-slower"></div>
    </div>
    

);

function App() {

  const { user } = useContext(AuthContext)
  return (
    <>
    <Navbar/>
      <GlobalBackground/>
      <div className='relative z-0'>

      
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
    </div>
    <Footer/>
    </>
  )
}

export default App
