import React from 'react';
import { Link } from 'react-router';
import { useCart } from 'react-use-cart';

function Header() {
  const { totalItems } = useCart();
  return (
    <section className="header">
      <nav className="navbar navbar-expand-lg navbar-dark px-5">
        <Link className="navbar-brand heading-font" to="/">Feane</Link>
        <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item mx-3">
              <Link className="nav-link" to="/">Home <span className="sr-only">(current)</span></Link>
            </li>
            <li className="nav-item mx-3">
              <Link className="nav-link" to="/ourfood">Our Food</Link>
            </li>
            <li className="nav-item mx-3">
              <Link className="nav-link" to="/about">About</Link>
            </li>
            <li className="nav-item mx-3">
              <Link className="nav-link" to="/booktable">Book Table</Link>
            </li>
            <li className="nav-item mx-3">
              <Link className="nav-link" to="/menu">Menu</Link>
            </li>
          </ul>
        </div>
        <div className="icons ml-auto">
          <Link to='/cart' className='cart mr-3'><i className="fa-solid fa-cart-shopping" /><span>{totalItems}</span></Link>
          <button className="btn btn-warning text-white rounded-pill px-4">Order Online</button>
        </div>
      </nav>
    </section>
  )
}

export default Header;