import React from "react";
import Card from "./components/Card";
import { Canvas } from "@react-three/fiber";
import "./style.css"
import { OrbitControls } from "@react-three/drei";
function App(){
  return (
    <Canvas>
      <OrbitControls/>
      <ambientLight />
      <Card/>
    </Canvas>
  );
}

export default App;