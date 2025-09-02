import React from 'react'
import { BrowserRouter, Routes, Route, Link,useLocation } from "react-router-dom";
import Main from './Main'
import Update from './Update';
import Add from './Add';
import Home from './Home';
import {useState} from 'react';
import "./Header.css"
const Header = () => {
const [showNav, setShowNav] = useState(false);
const location = useLocation();

  return (
    <div>
      {/* Show nav if not on "/" OR if Explore was clicked */}
      {/* {(location.pathname !== "/" || showNav) && ( */}
        <nav >
            <Link to="/" style={{color:"white",textDecoration:"none",marginRight:"60px",textAlign:"left"}}>Home</Link>
            {/* <Link to="/update">Update</Link> */}
            
            <Link to="/view" style={{color:"white",textDecoration:"none",marginRight:"60px"}}>View</Link>
            <Link to="/add" style={{color:"white",textDecoration:"none",marginRight:"60px"}}>Add</Link>
        </nav>
      {/* )} */}
   <Routes>
    <Route path="/" element={<Home/>}></Route>
    <Route path="/update/:id" element={<Update/>}></Route>
    <Route path="/add" element={<Add/>}> </Route>
    <Route path="/view" element={<Main/>}></Route>
  </Routes>


    </div>
  )
}

export default Header