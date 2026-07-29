import Homepage from './components/homepage/Homepage';
import { Routes,Route } from 'react-router';
import Checkout from './components/checkoutpage/checkout';
import Orders from './components/orders.jsx';
import Tracking from './components/tracking';
import { useEffect,useState } from 'react';
import axios from 'axios';
'./styles/App.css';


const App= ()=>{
 

    const [products,setProduct]=useState([]);
    const [cart,setCart]=useState([]);

const  loadCart=async ()=>{

    
    const items =await axios.get('http://localhost:3000/api/cart-items?expand=product')
      
      let cart=items.data;
      setCart(cart)
        
    }

   useEffect(()=>{
    loadCart();
    axios.get("http://localhost:3000/api/products").then((response)=>{/* the url is shortcutted 6:48:16 at vite.configs.js*/
      let data=response.data
      setProduct(data);
  
     
        
  })
  
    },[])



  return (<>
   <Routes>
    <Route path='/' element={<Homepage cart={cart} product={products}loadCart={loadCart} />} />

    <Route path='checkout' element={<Checkout cart={cart} product={products} loadCart={loadCart}/>} />
    <Route path='orders' element={<Orders cart={cart}/>}/>
    <Route path='tracking' element={< Tracking/>}    />
   
  </Routes>

  </>)
};export default App;
