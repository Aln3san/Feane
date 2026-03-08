import { useCart } from "react-use-cart";
import DataApi from "./DataApi";

function Page() {
  const { addItem } = useCart();

  return (
    <section className="our-food my-5 py-5 text-center">
      <div className="container">
        <div className="row">
          <div className="col-12 mb-5">
            <h2 className="heading-font h1 text-center">Menu</h2>
          </div>
          {DataApi.map((element) => (
            <div className="col-lg-4 col-md-6 col-12 mb-3 mx-auto">
              <div className="box">
                <div className="img-box p-5 mb-2">
                  <img src={element.image} />
                </div>
                <div className="text-box px-3 pb-2">
                  <h3>{element.title}</h3>
                  <p>{element.description}</p>
                  <div className="d-flex align-items-center justify-content-between">
                    <p className="text-center text-success">${element.price}</p>
                    <button className="btn cart-icon" onClick={() => addItem(element)}><i class="fa-solid fa-cart-shopping"></i></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



function Menu() {
  return (
    <Page />
  );
}

export default Menu;