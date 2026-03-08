import axios from 'axios'
import React, { Component } from 'react'

class Ourfood extends Component {
  state = {
    foods: []
  }
  componentDidMount() {
    axios.get('/js/Api.json')
      .then((item) => {
        this.setState(
          {
            foods: item.data.recipes
          }
        )
      })
  }
  render() {
    return (
      <section className="our-food my-5 py-5 text-center">
        <div className="container">
          <div className="row">
            <div className="col-12 mb-5">
              <h2 className="heading-font h1 text-center">Our Food</h2>
            </div>
            {this.state.foods.map((element) => (
              <div className="col-lg-4 col-md-6 col-12 mb-3 mx-auto">
                <div className="box">
                  <div className="img-box p-5 mb-2">
                    <img src={element.image} />
                  </div>
                  <div className="text-box px-3 pb-2">
                    <h3>{element.title}</h3>
                    <p>{element.description}</p>
                    <p className="text-center text-success">${element.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
}

export default Ourfood