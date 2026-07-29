import '../styles/orders.css';
import axios from 'axios';
import { useEffect, useState } from 'react';
import Header from './componentP/header';
import dayjs from 'dayjs';
import { moneyFormat } from './componentP/externalfunctions';
const Orders = ({ cart }) => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/api/orders?expand=products").then((response) => {
      setOrders(response.data);
      console.log(orders);
      console.log("text")
    })
  }, [])


  return (

    <>
      <Header cart={cart} />


      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          {orders && orders.map((ord) => {

            return (
              <div key={ord.id} className="order-container">

                <div className="order-header">
                  <div className="order-header-left-section">
                    <div className="order-date">
                      <div className="order-header-label">Order Placed:</div>
                      <div>{dayjs(ord.orderTimeMs).format("MMMM D")}</div>
                    </div>
                    <div className="order-total">
                      <div className="order-header-label">Total:</div>
                      <div>{moneyFormat(ord.totalCostCents)}</div>
                    </div>
                  </div>

                  <div className="order-header-right-section">
                    <div className="order-header-label">Order ID:</div>
                    <div>{ord.id}</div>
                  </div>
                </div>

                {ord.products.map((prod) => {
                  return (
                    <>
                      <div key={prod.productId.productid} className="order-details-grid">
                        <div className="product-image-container">
                          <img src={prod.product.image} />
                        </div>

                        <div className="product-details">
                          <div className="product-name">
                            {prod.product.name} blablabla
                          </div>
                          <div className="product-delivery-date">
                            Arriving on: {dayjs(prod.product.estimatedDeliveryTimeMs).format("MMMM D")}
                          </div>
                          <div className="product-quantity">
                              {prod.quantity}
                          </div>
                          <button className="buy-again-button button-primary">
                            <img className="buy-again-icon" src="images/icons/buy-again.png" />
                            <span className="buy-again-message">Add to Cart</span>
                          </button>
                        </div>

                        <div className="product-actions">
                          <a href="/tracking">
                            <button className="track-package-button button-secondary">
                              Track package
                            </button>
                          </a>
                        </div>

                       
                        </div>
                      </> 
                      )
                  })}


                
                    </div >
            
            )
          })}



        </div>
      </div>

    </>
  )
}; export default Orders;