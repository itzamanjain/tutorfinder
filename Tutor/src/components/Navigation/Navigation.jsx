import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { motion } from 'framer-motion'

function Navigation() {
  const [isloggedin, setisloggedin] = useState(false)
  const navigator = useNavigate()

  useEffect(() => {
    const loggedin = localStorage.getItem('loggedin')
    setisloggedin(loggedin === "true")
  }, [])

  const handlelogout = async () => {
    try {
      const token = localStorage.getItem("token")
      const res = await axios.post('http://localhost:8000/user/logout', {}, {
        headers: {
          'Content-Type': 'application/json',
          "Authorization": `Bearer ${token}`
        },
        withCredentials: true
      })

      localStorage.removeItem("user")
      localStorage.removeItem("token")
      localStorage.setItem("loggedin", 'false')

      setisloggedin(false)
      navigator('/signup')
    } catch (error) {
      console.log("Logout error", error);
    }
  }

  return (
    <div className='flex justify-center'>
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 40 }}
      className="bg-white/30 backdrop-blur-md w-full max-w-7xl shadow-md h-[4rem] rounded-full flex items-center justify-between px-8 sticky top-0 z-50"
    >
      <div className="text-xl font-bold text-black">TutorFinder</div>

      <div className="flex items-center space-x-6">
        {isloggedin ? (
          <>
            <NavLink to='/' className={({ isActive }) => isActive ? 'text-orange-400 font-semibold' : 'text-black'}>Home</NavLink>
            <button onClick={handlelogout} className="text-black font-bold hover:text-orange-300">Log out</button>
          </>
        ) : (
          <>
            <NavLink to='/signup' className={({ isActive }) => isActive ? 'text-orange-400 font-semibold' : 'text-black'}>Sign up</NavLink>
            <NavLink to='/signin' className={({ isActive }) => isActive ? 'text-orange-400 font-semibold' : 'text-black'}>Sign in</NavLink>
          </>
        )}
      </div>
    </motion.div>
    </div>
  )
}

export default Navigation
