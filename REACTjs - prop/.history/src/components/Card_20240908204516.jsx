import React from 'react'

function Card({text,color}) {
  return (
    <button className={`px-2 py-2 ${color} text-zinc-100 text-sm rounded m-2`}>{text}</button>
  )
}

export default Card