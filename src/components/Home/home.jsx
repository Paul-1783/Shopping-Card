import "./home.css"
import { Slider } from  './../Slider/Slider.jsx'
import { Intro } from './../Intro/intro.jsx' 
import { Testimonial } from '../Testimonial/testimonial.jsx'



 export function Home() {
   return(
    <div className='homeContainer'>
          <Intro/>
          <Slider/>
          <Testimonial/>
    </div>
   ) 
 }