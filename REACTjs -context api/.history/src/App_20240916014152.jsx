import React from "react";
import Home from "./components/Home";
import User from "./components/User";
import About from "./components/About"; 
import { Routes, Route, Link } from "react-router-dom";
import Userdetails from "./components/Userdetails";
function App(){
  return (
    <div className="p-1 w-1/2 m-auto">
      <nav className="my-10 flex justify-center gap-10">
        <Link to='/'>Home</Link>
        <Link to='/User'>User</Link>
        <Link to='/About'>About</Link>
      </nav>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/User' element={<User/>}>
            <Route path='/Userdetails' element={<Userdetails/>}/>
        </Route>
        <Route path='/About' element={<About/>}/>
      </Routes>
    </div>
  );
}

export default App;