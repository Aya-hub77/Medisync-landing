import React from 'react'
import './About.css'
import about from '../../assets/about.png'

const About = () => {
   return (
      <div className='about'>
        <div>
            <img src={about} alt="supplements" loading='lazy'/>
        </div>
        <div className='aboutw'>
            <h3>Where Natural Ingredients Meet Proven Results</h3>
            <p>We started with a simple goal: to make wellness easy, honest, and effective. Every product is crafted with carefully sourced ingredients and verified through third-party lab testing. No fillers, no false promises, just science-backed formulas inspired by nature to help you live with more energy and clarity, every day.</p>
            <div>
                <button type='button' className='buy'>Buy Now</button>
                <a href="#contact"><button type='button' className='contact' >Contact Us</button></a>
            </div>
        </div>
      </div>
   )
}

export default About