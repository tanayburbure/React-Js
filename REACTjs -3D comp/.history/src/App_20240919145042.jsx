import React from "react";
import Card from "./components/Card";
import { Canvas } from "@react-three/fiber";
import "./style.css"
import { OrbitControls } from "@react-three/drei";
import { Bloom, ToneMapping } from "@react-three/postprocessing";
import { EffectComposer } from "@react-three/postprocessing";
function App(){
  const controls = new THREE.OrbitControls( camera );
    controls.enableZoom = false;
  return (
    <>
    <Canvas flat camera={{fov: 35}}>
      <OrbitControls/>
      <ambientLight />
      <Card/>
      <EffectComposer>
        <Bloom
          mipmapBlur
          intensity={8.0} // The bloom intensity.
          luminanceThreshold={0} // luminance threshold. Raise this value to mask out darker elements in the scene.
          luminanceSmoothing={0} // smoothness of the luminance threshold. Range is [0, 1]
        />
      </EffectComposer> 
    </Canvas>
    <div>
      <h1>WELCOME TO MY PORTFOLIO</h1>
    </div>
    </>
  );
}

export default App;