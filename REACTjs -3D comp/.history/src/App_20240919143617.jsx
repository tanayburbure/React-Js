import React from "react";
import Card from "./components/Card";
import { Canvas } from "@react-three/fiber";
import "./style.css"
import { OrbitControls } from "@react-three/drei";
import { Bloom } from "@react-three/drei";
function App(){
  return (
    <Canvas camera={{fov: 35}}>
      <OrbitControls/>
      <ambientLight />
      <Card/>
      <Bloom
    intensity={1.0} // The bloom intensity.
    luminanceThreshold={0.9} // luminance threshold. Raise this value to mask out darker elements in the scene.
    luminanceSmoothing={0.025} // smoothness of the luminance threshold. Range is [0, 1]
  />
    </Canvas>
  );
}

export default App;