import React, { useState } from "react";
import Home from "./components/Home";
import User from "./components/User";
import About from "./components/About"; 
import { Routes, Route, Link } from "react-router-dom";
function App(){
  return (
    <div className="pt-5 container-bg-red-300 m-auto">
      <nav className="mt-10 flex justify-center gap-10">
        <Link to='/'>Home</Link>
        <Link to='/User'>User</Link>
        <Link to='/About'>About</Link>
      </nav>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/User' element={<User/>}/>
        <Route path='/About' element={<About/>}/>
      </Routes>
    </div>
  );
}

export default App;