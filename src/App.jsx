import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Main from './Components/Main/Main'
import Products from './Components/Products/Products'
import About from './Components/About/About'
import Article from './Components/Article/Article'
import Footer from './Components/Footer/Footer'

const App = () => {
   return (
      <div>
        <Navbar />
        <Main />
        <Products />
        <About />
        <Article />
        <Footer />
      </div>
   )
}

export default App