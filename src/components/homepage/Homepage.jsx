// import { useState } from "react"
import { use, useEffect,useState } from "react";
import axios from "axios"; 
import Header from "../componentP/header";
import { ProductGrid } from "../productGrid";

const Homepage=(props)=>{
    let [product,setProducts]=useState([]);
    let [cart,setCart]=useState([]);
    
    useEffect(()=>{
      setProducts(props.product);

     

    },[props.product])
    useEffect(()=>{
      setCart(props.cart);
    
    },[props.cart])
    useEffect(()=>{
      // console.log(cart);
      // console.log(product);
      // console.log(variable++);
    })
   

    return (
    <>
    
    <Header cart={cart}/>


    <div className="home-page">
     <ProductGrid product={product} cart={cart} loadCart={props.loadCart}/>
    </div>


    </>
    
        )
}; export default Homepage;