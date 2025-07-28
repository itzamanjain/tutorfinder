import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom' 
import Home from './components/Home/Home' 
import Signup from './components/register/Signup'
import Navigation from './components/Navigation/Navigation'
import Signin from './components/register/Signin'
import ProfileS from './components/Profile/ProfileS'
import ProfileT from './components/Profile/ProfileT'
import Watingpage from './components/Watingpage'

function App() {
  return (
    <div>
      <BrowserRouter>
      <Navigation/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/ProfileS' element={<ProfileS/>}/>
        <Route path='/ProfileT' element={<ProfileT/>}/>
        <Route path='/watingpage' element={<Watingpage/>}/>
      </Routes>
      </BrowserRouter>
      
    </div>
  )
}

export default App
