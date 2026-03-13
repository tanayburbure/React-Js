import React from "react";
import Nav from "./components/Nav";
import Home from "./components/Home"; 
import User from "./components/User";
import About from "./components/About";
import Routing from "./utils/Routing";
function App() {
  return (
    <>
      <Nav/>
      <Routing/>
    </>
  )
}

export default App