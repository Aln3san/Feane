import React from 'react'

function About() {
  return (
    <section className="about my-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 col-12">
            <div className="img-box">
              <img src="images/about-img.png" className="w-75" alt />
            </div>
          </div>
          <div className="col-lg-6 col-12">
            <div className="text-box">
              <h2 className="heading-font">We Are Feane</h2>
              <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration
                in some form, by injected humour, or randomised words which don't look even slightly believable. If you
                are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in
                the middle of text. Al</p>
              <button className="btn btn-warning text-white rounded-pill px-5">Read More</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About