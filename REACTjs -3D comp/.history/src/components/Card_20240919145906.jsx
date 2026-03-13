import React from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

const Card = () => {
  let tex= useTexture('./Untitled design.png')
  let card= useRef(null)
  
  useFrame((state,delta)=>{
    card.current.rotation.y -= delta;
  })
  return (
    <group rotation={[0.5, 1.2, 0.4]}>
        <mesh ref={card} > 
          <cylinderGeometry args={[1,1,0.9,60,60,true]}/>
          <meshStandardMaterial map={tex}  side={THREE.DoubleSide}/>
        </mesh>
    </group>
  )
}

export default Card;