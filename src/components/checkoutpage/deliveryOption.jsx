import { useEffect, useState } from "react";
import axios from "axios";
import { moneyFormat } from "../componentP/externalfunctions";
import dayjs from "dayjs";
export const DeliveryOptions = (props) => {

const [deliveryOptions,setDeliveryOptions]=useState([]);
const [cartitem,Setcartitem]=useState(null);
    


useEffect(()=>{
        setDeliveryOptions(props.deliveryOptions);

    },[props.deliveryOptions]);


    useEffect(()=>{
        Setcartitem(props.cartitem);

    },[props.cartitem])







    return (<>
        { deliveryOptions.length > 0 && deliveryOptions.map((item) => {
            let deliveryPrice = 'free Shipping';


            if (item.priceCents > 0) {
                deliveryPrice = moneyFormat(item.priceCents);
            }
            const deliveryOptionUpdate = async () => {
                await axios.put(`http://localhost:3000/api/cart-items/${cartitem.productId}`, {
                    deliveryOptionId: item.id
                })
                props.loadCart()
            }


            return (
                <div key={item.id} onClick={deliveryOptionUpdate} className="delivery-option">
                    <input onChange={() => { }} type="radio" className="delivery-option-input"
                        checked={item.id === cartitem.deliveryOptionId}

                        name={`delivery-option-${cartitem.productId}`} />
                    <div>
                        <div className="delivery-option-date">
                            {dayjs(item.estimatedDeliveryTimeMs).format('dddd, MMMM D')}

                        </div>
                        <div className="delivery-option-price">
                            {deliveryPrice}
                        </div>
                    </div>
                </div>
            )
        })}
    </>
    )
}