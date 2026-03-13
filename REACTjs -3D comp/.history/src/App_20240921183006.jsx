import React from "react";
import Card from "./components/Card";
import { Canvas } from "@react-three/fiber";
import "./style.css"
import { OrbitControls } from "@react-three/drei";
import { Bloom, ToneMapping } from "@react-three/postprocessing";
import { EffectComposer } from "@react-three/postprocessing";
function App(){
  return (
    <div style={{ height: '100vh' }}>
      <Canvas flat camera={{fov: 28}} style={{ height: '100%' }}>
        <OrbitControls enableZoom={false} />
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
    </div>
  );
}

export default App;