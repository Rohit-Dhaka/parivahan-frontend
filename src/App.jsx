import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SecondStep from './components/SecondStep'
import ThreeStep from './components/ThreeStep'
import Home from './components/Home'
import FirstStep from './components/FirstStep'
import {Routes ,Route}from 'react-router-dom'
import PrivacyPolicy from './components/Privacypolicy'
import TrackOrder from './components/TrackOrder'
import Installation from './components/Installation'

function App() {
  

  return (
    <>
    
    
    <Navbar/>
    {/* <Home/> */}
    <Routes>        
      {/* <Route path='/' element={<Navbar/>}/> */}      
      <Route path='/footer' element={<Footer/>}/>
      <Route path='/secondstep' element={<SecondStep/>}/>
      <Route path='/threestep' element={<ThreeStep/>}/>
      <Route path='/firststep' element={<FirstStep/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/PrivacyPolicy' element={<PrivacyPolicy/>}/>
      <Route path='/trackorder' element={<TrackOrder/>}/>
      <Route path='/installation' element={<Installation/>}/>
    </Routes> 
    

    </>
  )
}



export default App