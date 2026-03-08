import React from 'react';
import Header from '../Header';
import Footer from '../Footer';
import About from './About';
import { CartProvider } from 'react-use-cart';

function AllAbout() {
  return (
    <>
      <Header />
      <About />
      <Footer />
    </>
  )
}

export default AllAbout;