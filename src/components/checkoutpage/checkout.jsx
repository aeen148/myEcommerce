import { useEffect, useState } from 'react';
import '../../styles/checkout-header.css';
import '../../styles/checkout.css';
import { moneyFormat } from '../componentP/externalfunctions';
import axios from 'axios';
import dayjs, { Dayjs } from 'dayjs';
import { PaymentSummary } from './paymentSummary';
import { DeliveryOptions } from './deliveryOption';

const Checkout = (props) => {
  const [cart, setCart] = useState([])
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);
  const [updateClicked, setUpdateClicked] = useState(null);
  const [quantity,setQuantity]=useState(null);
  

  useEffect(() => {
    setCart(props.cart);
    console.log(props.cart);

  }, [props.cart]);
  useEffect(() => {
    axios.get('http://localhost:3000/api/delivery-options?expand=estimatedDeliveryTime')
      .then((res) => {
        setDeliveryOptions(res.data);

      })

  }, [cart])
  useEffect(() => {

    axios.get('http://localhost:3000/api/payment-summary')
      .then((response) => {
        // console.log(response.data);
        setPaymentSummary(response.data);
    
      }
      )

  }, [cart])
  


  return (
    <>
      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <a href="/">
              <img className="logo" src="images/logo.png" />
              <img className="mobile-logo" src="images/mobile-logo.png" />
            </a>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (<a className="return-to-home-link"
              href="/">{cart.length} items</a>)
          </div>

          <div className="checkout-header-right-section">
            <img src="images/icons/checkout-lock-icon.png" />
          </div>
        </div>
      </div>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map((cartitem) => {


              const delivery_date = deliveryOptions.find((deliveryOption) => {

                return deliveryOption.id === cartitem.deliveryOptionId;
              })
              const deleteCartItem = async () => {
                await axios.delete(`http://localhost:3000/api/cart-items/${cartitem.productId}`);
                await props.loadCart();
              }
              const quantityHandler=async (key)=>{
    switch(key.key){
       case 'Enter' :

        await axios.put(`http://localhost:3000/api/cart-items/${cartitem.productId}`,{
          
          quantity:Number(quantity)
        })
        props.loadCart();
        setUpdateClicked(null);

      break; 
      case 'Escape' :
        setUpdateClicked(null);
          break;
         
         
    }

  }

              return (
                <div key={cartitem.productId} className="cart-item-container">
                  <div className="delivery-date">
                    Delivery date: {dayjs(delivery_date.estimatedDeliveryTimeMs).format("dddd,MMMM D")}
                  </div>

                  <div className="cart-item-details-grid">
                    <img className="product-image"
                      src={cartitem.product.image} />

                    <div className="cart-item-details">
                      <div className="product-name">
                        {cartitem.product.name}
                      </div>
                      <div className="product-price">
                        {moneyFormat(cartitem.product.priceCents)}
                      </div>
                      <div className="product-quantity">
                     
                          <span>
                            Quantity: <span className="quantity-label">{cartitem.quantity}</span>
                          </span>
                             {updateClicked === cartitem.id && (
                          <input
                          autoFocus
                          onBlur={()=>{setUpdateClicked(null)}}
                            onKeyDown={quantityHandler}
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                          />
                        ) } 
                        
                        <span onClick={() => { setUpdateClicked(cartitem.id); setQuantity(cartitem.quantity) }} className="update-quantity-link link-primary">
                          Update
                        </span>
                        <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>
                          Delete
                        </span>
                      </div>
                    </div>

                    <div className="delivery-options">
                      <div className="delivery-options-title">
                        Choose a delivery option:
                      </div>
                     <DeliveryOptions loadCart={props.loadCart} cartitem={cartitem} deliveryOptions={deliveryOptions}/>


                    </div>
                  </div>
                </div>

              )
            })}



          </div>
            <PaymentSummary loadCart={props.loadCart} paymentSummary={paymentSummary} />

        </div>
      </div>
    </>
  );
}; export default Checkout;