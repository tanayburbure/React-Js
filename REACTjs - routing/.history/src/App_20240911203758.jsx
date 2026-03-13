import React from "react";
import {Link, Routes} from "react-router-dom";
import Home
function App(){
  return (
  <>
      <nav>
        <Link to='/'>Home</Link>
        <Link to='/user'>User</Link>
        <Link to='/about'>About</Link>
      </nav>

      <Routes>
        <Route path="" element={<Home/>} />
        
      </Routes>
  </>
  );
}

export default App;