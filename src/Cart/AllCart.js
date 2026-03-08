import React from 'react'
import { Link } from 'react-router';
import { useCart } from 'react-use-cart';
import Header from '../Header';

function Cart() {
  const {
    isEmpty,
    totalUniqueItems,
    items,
    updateItemQuantity,
    removeItem,
    emptyCart,
    totalItems,
    cartTotal,
  } = useCart();

  if (isEmpty) return (
    <div className="my-5 py-5">
      <h1 className="heading-font text-center">Your cart is empty</h1>
      <Link className="btn btn-primary d-block mx-auto w-25" to='/menu'>Menu</Link>
    </div>
  )

  return (
    <>
      <section className="our-food mt-5 pt-5 mb-3 text-center">
        <div className="container">
          <div className="row">
            <div className="col-12 mb-5">
              <h2 className="heading-font h1 text-center">Cart ({totalUniqueItems})</h2>
              <Link className="btn btn-primary d-block mx-auto w-50 my-3" to='/menu'>Menu</Link>
              <button className="btn btn-danger d-block mx-auto w-75" onClick={() => emptyCart()}>Empty Cart</button>
            </div>
            {items.map((item) => (
              <div className="col-lg-4 col-md-6 col-12 mb-3 mx-auto" key={item.id}>
                <div className="box">
                  <div className="img-box p-5 mb-2">
                    <img src={item.image} />
                  </div>
                  <div className="text-box px-3 pb-2">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className="d-flex align-items-center justify-content-between">
                      <p className="text-center text-success">${item.price * item.quantity}</p>
                      <p>All item : {item.quantity}</p>
                      <div>
                        <button className="btn btn-warning" onClick={() => updateItemQuantity(item.id, (item.quantity ?? 0) - 1)}>-</button>
                        <button className="btn btn-success mx-1" onClick={() => updateItemQuantity(item.id, (item.quantity ?? 0) + 1)}>+</button>
                        <button className="btn btn-danger" onClick={() => removeItem(item.id)}>&times;</button>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
          <h1 className="heading-font mt-5 pt-5 text-center">Total Items: {totalItems}</h1>
          <h2 className="heading-font text-center">Total Price: <span className="text-success">${cartTotal}</span></h2>
        </div>
      </section>

    </>
  );
}

function AllCart() {
  return (
    <>
      <Header />
      <Cart />
    </>
  )
}

export default AllCart;