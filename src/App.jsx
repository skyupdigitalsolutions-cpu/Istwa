import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import ShopByCategory from './components/ShopByCategory'
import OurHeritage from './components/OurHeritage'

function App() {

  return (
    <>
     <Header/>
     <HeroSection/>
     <ShopByCategory/>
     <OurHeritage/>
    </>
  )
}

export default App
