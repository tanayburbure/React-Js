import React from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

const Card = () => {
  let tex= useTexture('./Untitled design.png')
  let card= useRef(null)

  useFrame((state,delta)=>{
    card.current.rotation.y = delta;
  })
  return (
    <mesh ref={card} rotation={[0,1.4,0.5]}> 
      <cylinderGeometry args={[1,1,1,60,60,true]}/>
      <meshStandardMaterial map={tex}  side={THREE.DoubleSide}/>
    </mesh>
  )
}

export default Card