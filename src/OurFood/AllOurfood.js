import React, { Component } from 'react';
import Header from '../Header';
import Ourfood from './Ourfood';
import Footer from '../Footer';
import { CartProvider } from 'react-use-cart';

class AllOurfood extends Component {
  render() {
    return (
      <>
        <Header />
        <Ourfood />
        <Footer />
      </>
    )
  }
}

export default AllOurfood;