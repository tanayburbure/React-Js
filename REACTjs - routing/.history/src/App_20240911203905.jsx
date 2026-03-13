import React from "react";
import {Link, Routes} from "react-router-dom";
import home from "./components/home"
function App(){
  return (
  <>
      <nav>
        <Link to='/'>Home</Link>
        <Link to='/user'>User</Link>
        <Link to='/about'>About</Link>
      </nav>

      <Routes>
        <Route path="" element={<home/>} />
        
      </Routes>
  </>
  );
}

export default App;