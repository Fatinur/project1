import React from 'react'
import Navbar from '../components/navabar'
import Hero from '../components/hero' 
import Notification from '../components/notification'  
import CategoryScroller from '../components/categoryselector'
import ScrollableGrid from '../components/grid'
import ScrollableGrid2 from '../components/grid2'
import  BoxWithCounterAndSlider from '../components/newslide'
import Footer from '../components/footer'
const Homepage = () => {
  return (
    <main>
         <Navbar/>
         <Hero/>
         <Notification/>
         <CategoryScroller/> 
         <ScrollableGrid/>
        <BoxWithCounterAndSlider/>
         <ScrollableGrid2/>
         <Footer/>



   </main>
  )
}

export default Homepage