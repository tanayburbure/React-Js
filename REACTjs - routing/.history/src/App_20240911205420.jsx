import React from "react";
import {Link, Route, Routes} from "react-router-dom";
import Home from "./components/Home"; 

const App = () =>{
  return (
  <>
      <nav>
        <Link to='/'>home</Link>
        <Link to='/user'>User</Link>
        <Link to='/about'>About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/user" element={<Home/>} />
        <Route path="/" element={<Home/>} />
      </Routes>
  </>
  );
}

export default App;