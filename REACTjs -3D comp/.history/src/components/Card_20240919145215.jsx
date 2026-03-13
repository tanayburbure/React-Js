import React from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { camera } from "@react-three/postprocessing";
const Card = () => {
  let tex= useTexture('./Untitled design.png')
  let card= useRef(null)
  const controls = new THREE.OrbitControls( camera );
    
// to disable zoom
controls.enableZoom = false;

  useFrame((state,delta)=>{
    card.current.rotation.y -= delta;
  })
  return (
    <group rotation={[0, 1.4, 0.5]}>
        <mesh ref={card} > 
          <cylinderGeometry args={[1,1,1,60,60,true]}/>
          <meshStandardMaterial map={tex}  side={THREE.DoubleSide}/>
        </mesh>
    </group>
  )
}

export default Card;