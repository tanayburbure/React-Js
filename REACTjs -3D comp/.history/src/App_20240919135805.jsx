import React from "react";
import Card from "./components/Card";
import { Canvas } from "@react-three/fiber";
import "./style.css"
import { OrbitControls } from "@react-three/drei";
import * as THREE from 'three'
function App(){
  return (
    <Canvas>
      <OrbitControls/>
      <ambientLight />
      
    </Canvas>
  );
}

export default App;