import React from 'react'
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

const App = () => {
  return (
    <div className='font-poppins'>
      <Navbar />
      <HomePage />
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App;