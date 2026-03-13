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
      <mesh> 
        <cylinderGeometry argu={[radiusTop : Float, radiusBottom : Float, height : Float, radialSegments : Integer, heightSegments : Integer, openEnded : Boolean, thetaStart : Float, thetaLength : Float]}/>
        <meshStandardMaterial/>
      </mesh>
    </Canvas>
  );
}

export default App;