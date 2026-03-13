import React, { useState } from "react";
import Home from "./components/Home";
function App(){
  return (
    <div>
      <h1>user data</h1>
      {JSON.stringify(user)}
      <Home/>
    </div>
  );
}

export default App;