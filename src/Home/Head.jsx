import React from 'react';

function Head() {
  return (
    <section className="head">
      <div id="carouselExampleIndicators" className="carousel slide" data-ride="carousel">
        <ol className="carousel-indicators">
          <li data-target="#carouselExampleIndicators" data-slide-to={0} className="active" />
          <li data-target="#carouselExampleIndicators" data-slide-to={1} />
          <li data-target="#carouselExampleIndicators" data-slide-to={2} />
        </ol>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="container">
              <div className="row">
                <div className="col-md-7 col-lg-6">
                  <div className="text-box">
                    <h1 className="heading-font">Fast Food Restaurant</h1>
                    <p className="my-3">Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia
                      laborum
                      quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat dolore, iste magni quos
                      nihil
                      ducimus libero ipsam.</p>
                    <button className="btn btn-warning text-white rounded-pill px-4">Order Now</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="container">
              <div className="row">
                <div className="col-md-7 col-lg-6">
                  <div className="text-box">
                    <h1 className="heading-font">Fast Food Restaurant</h1>
                    <p className="my-3">Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia
                      laborum
                      quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat dolore, iste magni quos
                      nihil
                      ducimus libero ipsam.</p>
                    <button className="btn btn-warning text-white rounded-pill px-4">Order Now</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="container">
              <div className="row">
                <div className="col-md-7 col-lg-6">
                  <div className="text-box">
                    <h1 className="heading-font">Fast Food Restaurant</h1>
                    <p className="my-3">Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia
                      laborum
                      quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat dolore, iste magni quos
                      nihil
                      ducimus libero ipsam.</p>
                    <button className="btn btn-warning text-white rounded-pill px-4">Order Now</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Head