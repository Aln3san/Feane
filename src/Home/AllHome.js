import React from 'react';
import Header from '../Header';
import Head from './Head';
import Discount from './Discount';
import About from './About';
import Booktable from './Booktable';
import Footer from '../Footer';

function AllHome() {
  return (
    <>
      <Header />
      <Head />
      <Discount />
      <About />
      <Booktable />
      <Footer />
    </>
  )
}

export default AllHome;