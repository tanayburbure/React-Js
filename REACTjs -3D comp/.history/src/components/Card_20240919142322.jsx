import React from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

const Card = () => {
  let tex= useTexture('./Untitled design.png')
  return (
    <mesh rotation={[]}> 
      <cylinderGeometry args={[1,1,1,30,30,true]}/>
      <meshStandardMaterial map={tex}  side={THREE.DoubleSide}/>
    </mesh>
  )
}

export default Card