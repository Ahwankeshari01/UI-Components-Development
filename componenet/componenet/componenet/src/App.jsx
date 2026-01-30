 import React from 'react'
 import { BrowserRouter, createBrowserRouter, Route, RouterProvider, Routes } from 'react-router-dom'
import Navbar from './component/Navbar/Navbar'
import Hero from './component/hero/Hero'
import GradientTitle from './component/GradientTitle/GradientTitle'
import TestimonialsGrid from './component/TestimonialsGrid/TestimonialsGrid'
import ThemeHero from './component/FadedText/ThemeHero'
import Header from './component/Footer/Header'
import Compo from './component/Dashboard/Compo'



  
const router= createBrowserRouter([
  {
    
  }
])

 
 const Add = () => {
   return (
     <div>
       <Navbar/>
       <Hero/>
       <GradientTitle/>
       <TestimonialsGrid/>
       <ThemeHero/>
       <Header/>
       
       
     </div>
   )
 }
 
 
 function App(){
  return(
      
     <BrowserRouter>
       <Routes>
       <Route path="/" element={<Add />} />
       
       <Route path='/Compo' element={<Compo/>}/>
        
        
       </Routes>
     </BrowserRouter>
     
  );
}
export default App
 
 
  
 

 
 