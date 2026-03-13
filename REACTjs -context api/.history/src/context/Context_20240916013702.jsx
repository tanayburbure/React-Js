import React, { createContext,useState } from 'react'

export const userContext = createContext()


const context = (prop) => {
    const [users,setusers] = useState([
      {id:0 ,username:"krish verma",city:"london"},
      {id:1 ,username:"arpita tagde",city:"hongkong"},
      {id:2 ,username:"nemesis logan",city:"bangcoke"},
    ])
  return (
    <userContext.Provider value={{ users,setusers }}>
        {prop.children}
    </userContext.Provider>)
}

export default context