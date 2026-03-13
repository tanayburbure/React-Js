import React from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

const Card = () => {
  let tex= useTexture('./Untitled.png')
  return (
    <mesh> 
      <cylinderGeometry args={[1,1,1,30,30,true]}/>
      <meshStandardMaterial map={tex} transparent side={THREE.DoubleSide}/>
    </mesh>
  )
}

export default Card