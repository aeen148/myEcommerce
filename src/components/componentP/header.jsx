import "../../styles/header.css";
import { Link } from "react-router";
import { useEffect,useState } from "react";
import axios from "axios";



const Header=(props)=>{
const [cartitem,setCartItem]=useState(props.cart);
const [quantity,setQuantity]=useState(0);

useEffect(()=>{
setCartItem(props.cart);
},[props.cart])
    const quantity_Handler=(cart)=>{
      let q=0;
      cart.forEach(cartitem => {
        q=q+cartitem.quantity;
        
      })
    return q;

    }
    return (
        <>
            <div className="header">
      <div className="left-section">
        <Link to="/" className="header-link">
          <img className="logo"
            src="images/logo-white.png" />
          <img className="mobile-logo"
            src="images/mobile-logo-white.png" />
        </Link>
      </div>

      <div className="middle-section">
        <input className="search-bar" type="text" placeholder="Search" />

        <button className="search-button">
          <img className="search-icon" src="images/icons/search-icon.png" />
        </button>
      </div>

      <div className="right-section">
        <Link className="orders-link header-link" to="/orders">

          <span className="orders-text">Orders</span>
        </Link>

        <Link className="cart-link header-link" to="/checkout">
          <img className="cart-icon" src="images/icons/cart-icon.png" />
          <div className="cart-quantity">{cartitem&& quantity_Handler(cartitem) }</div>
          <div className="cart-text">Cart</div>
        </Link>
      </div>
    </div>

        </>
    )
}; export default Header;