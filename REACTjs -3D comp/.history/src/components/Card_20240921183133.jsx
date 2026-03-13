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
    <group rotation={[0, 1, 0.3]} scale={[1, 10, 1]}>
        <mesh ref={card} position={[0, 5, 0]}> 
          <cylinderGeometry args={[1, 1, 0.9, 30, 30, true]}/>
          <meshStandardMaterial map={tex} side={THREE.DoubleSide}/>
        </mesh>
    </group>
  )
}

export default Card;