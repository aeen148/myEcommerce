import { useEffect, useState } from "react"
import { moneyFormat } from "../componentP/externalfunctions"
import Orders from "../orders";
import axios from "axios";
import { useNavigate } from "react-router";



export const PaymentSummary=(props)=>{

  const [paymentSummary,setPaymentSummary]=useState(null);
  let navigate=useNavigate();



useEffect(()=>{
    setPaymentSummary(props.paymentSummary);
console.log("hi")
},[props.paymentSummary])


    const placeOrders= async ()=>{
        axios.post('http://localhost:3000/api/orders');
        await props.loadCart();
        navigate('/orders')
    }


    return(
    
      <>     
            {paymentSummary && (  //is the same as if(paymentSummary!==null){...}
          
      
     <div className="payment-summary">
              <div className="payment-summary-title">
                Payment Summary
              </div>

              <div className="payment-summary-row">
                <div>Items ({moneyFormat(paymentSummary.shippingCostCents)}):</div>
                <div className="payment-summary-money">{moneyFormat(paymentSummary.productCostCents)}</div>
              </div>

              <div className="payment-summary-row">
                <div>Shipping &amp; handling:</div>
                <div className="payment-summary-money">{
                  moneyFormat(paymentSummary.shippingCostCents)}</div>
              </div>

              <div className="payment-summary-row subtotal-row">
                <div>Total before tax:</div>
                <div className="payment-summary-money">{
                  moneyFormat(paymentSummary.totalCostBeforeTaxCents)}</div>
              </div>

              <div className="payment-summary-row">
                <div>Estimated tax (10%):</div>
                <div className="payment-summary-money">{
                  moneyFormat(paymentSummary.taxCents)}</div>
              </div>

              <div className="payment-summary-row total-row">
                <div>Order total:</div>
                <div className="payment-summary-money">{
                  moneyFormat(paymentSummary.totalCostCents)}</div>
              </div>

              <button onClick={placeOrders} className="place-order-button button-primary">
                Place your order
              </button>
            </div>
                    )}
            
</> 
)

}
