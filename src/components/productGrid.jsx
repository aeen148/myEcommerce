import axios from "axios"
import { useEffect, useState } from "react"
import { useRef } from "react"


export const ProductGrid = ({ cart, product,loadCart }) => {
const [quantity,setQuantity]=useState(1);
const [addedtocart,setAddedToCart]=useState(null);




    return (
        <div className="products-grid">


            {product.map((p) => {
                let productid=p.id;
                return (
                    <div key={p.id} className="product-container">

                        <div className="product-image-container">
                            <img className="product-image"
                                src={p.image} />
                        </div>

                        <div className="product-name limit-text-to-2-lines">

                            {p.name}
                        </div>

                        <div className="product-rating-container">
                            <img className="product-rating-stars"
                                src={`images/ratings/rating-${p.rating.stars * 10}.png`} />
                            <div className="product-rating-count link-primary">
                                {p.rating.count}
                            </div>
                        </div>

                        <div className="product-price">
                            ${(p.priceCents / 100).toFixed(2)}
                        </div>

                        <div className="product-quantity-container">
                            <select value={quantity} onChange={(event)=>{setQuantity(Number(event.target.value)) }}>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                                <option value="6">6</option>
                                <option value="7">7</option>
                                <option value="8">8</option>
                                <option value="9">9</option>
                                <option value="10">10</option>
                            </select>
                        </div>

                        <div className="product-spacer"></div>

                       <div className={addedtocart===p.id ? "added-to-cart-true" : "added-to-cart"}>
                            <img src="images/icons/checkmark.png" />
                            Added
                        </div>

                        <button onClick={async ()=>{
                                
                                setAddedToCart(p.id);

                               
                                    setTimeout(()=>{
                                    setAddedToCart(false);
                                },2000)
                                
                                await axios.post("http://localhost:3000/api/cart-items",{
                                    productId:p.id,
                                    quantity
                                })
                                await loadCart();
                        }} className="add-to-cart-button button-primary">
                            Add to Cart
                        </button>
                    </div>
                )

            })}

        </div>






    )
}