import React from "react";
import {Link, Route, Routes} from "react-router-dom";
import Home from "./components/Home"; 
import User from "./components/User";
import About from "./components/About";  
import Nav from "./components/Nav";

function App() {
  return (
    <>
      <Nav/>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/user" element={<User/>} />
        <Route path="/about" element={<About/>} />
      </Routes>
  </>
  )
}

export default App