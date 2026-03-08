import React from 'react';
import Header from '../Header';
import Footer from '../Footer';
import Booktable from './Booktable';
import { CartProvider } from 'react-use-cart';

function AllBooktable() {
  return (
    <>
      <Header />
      <Booktable />
      <Footer />
    </>
  )
}

export default AllBooktable