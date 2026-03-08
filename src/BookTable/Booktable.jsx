import React from 'react';

function Booktable() {
  return (
    <section className="booktable my-5 py-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 col-12">
            <h2 className="heading-font mb-4">Book A Table</h2>
            <form action="#">
              <input type="text" className="form-control py-4 mb-4" placeholder="Your Name" name="name" />
              <input type="text" className="form-control py-4 mb-4" placeholder="Phone Number" name="name" />
              <input type="text" className="form-control py-4 mb-4" placeholder="Your Email" name="name" />
              <input type="date" className="form-control py-4 mb-4" />
              <input type="submit" className="btn btn-warning text-white rounded-pill px-5" defaultValue="Book Now" />
            </form>
          </div>
          <div className="col-lg-6 col-12">
            <iframe className='w-100 mt-3' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8130.520940869962!2d31.405068497559455!3d31.041209041844013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f79d28ac092b05%3A0x65641afe326574c7!2z2YPZiNmB2KrYpw!5e0!3m2!1sar!2seg!4v1736266384357!5m2!1sar!2seg" width={600} height={450} style={{ "border": "0" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Booktable