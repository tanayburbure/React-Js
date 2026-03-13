import React from "react";
import {Link} from "react-router-dom";
function App(){
  return (
  <>
      <nav>
        <Link to='/home'>Home</Link>
        <Link to='/user'>User</Link>
        <Link to='/about'>About</Link>
      </nav>
  </>
  );
}

export default App;