import React from 'react';

function Footer() {
  return (
    <footer className="text-center">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6 col-12 mx-auto">
            <h2 className="heading-font mb-3">Contact Us</h2>
            <a className="d-block mb-1" href="#"><i className="fa-solid fa-location-dot" /> Location</a>
            <a className="d-block mb-1" href="#"><i className="fa-solid fa-phone" /> Call +20 0109025641</a>
            <a className="d-block mb-1" href="#"><i className="fa-solid fa-envelope" /> demo@gmail.com</a>
          </div>
          <div className="col-lg-4 col-md-6 col-12 mx-auto">
            <h2 className="heading-font mb-3">Feane</h2>
            <p className="p">Necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with</p>
            <div className="social-media">
              <i className="fa-brands fa-facebook-f" />
              <i className="fa-brands fa-twitter" />
              <i className="fa-brands fa-linkedin-in" />
              <i className="fa-brands fa-instagram" />
              <i className="fa-brands fa-pinterest" />
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-12 mx-auto">
            <h2 className="heading-font mb-3">Opening Hours</h2>
            <p className="p">Everyday</p>
            <p className="p">10.00 Am -10.00 Pm</p>
          </div>
          <div className="col-12 mt-5">
            <p>© 2025 All Rights Reserved By Free Html Templates</p>
            <p>© Distributed By ThemeWagon</p>
            <p>© Anas ALNaasan</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer