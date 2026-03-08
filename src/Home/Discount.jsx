import React from 'react'

function Discount() {
  return (
    <section className="discount my-5 py-5">
      <div className="container">
        <div className="row">
          <div className="col-md-6 col-12 mb-3">
            <div className="box rounded">
              <div className="img-box">
                <img src="images/o1.jpg" className="rounded-circle img-fluid" alt />
              </div>
              <div className="text-box">
                <h5 className="heading-font">Tasty Thursdays <br /><span>20%</span> Off</h5>
                <button className="btn btn-warning text-white rounded-pill px-4 w-100">Order Now <i className="fa-solid fa-cart-shopping" /></button>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-12 mb-3">
            <div className="box rounded">
              <div className="img-box">
                <img src="images/o2.jpg" className="rounded-circle img-fluid" alt />
              </div>
              <div className="text-box">
                <h5 className="heading-font">Tasty Thursdays <br /><span>20%</span> Off</h5>
                <button className="btn btn-warning text-white rounded-pill px-4 w-100">Order Now <i className="fa-solid fa-cart-shopping" /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Discount