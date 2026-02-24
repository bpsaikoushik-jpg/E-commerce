import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import "./components/style.css";
import Product from "./components/Product";

import Cart from "./components/Cart";
import Login from "./components/login";
import Product1 from "./components/Products1";
import Signup from "./components/Signup";
import Admin from "./components/Admin";



function App(){
  return (
    <>
    
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login/>}/>
          {/* <Route path="/products" element={<Product/>}/> */}
          <Route path="/products1" element={<Product1/>}/>
          <Route path="/cart" element={<Cart/>}/>
     <Route path="/admin" element={<Admin />} />


          <Route path="/signup" element={<Signup/>}/>
     </Routes>
    </BrowserRouter>
    
    </>
  )
}
export default App;