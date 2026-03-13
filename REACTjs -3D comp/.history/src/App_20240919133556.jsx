import React from "react";
import Card from "./components/Card";
import { Canvas } from "@react-three/fiber";
import "./style.css"
function App(){
  return (
    <Canvas>
      <mesh> 
        <boxGeometry/>
        <meshBasicMaterial/>
      </mesh>
    </Canvas>
  );
}

export default App;