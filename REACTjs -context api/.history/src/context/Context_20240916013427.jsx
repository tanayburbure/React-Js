import React, { createContext,useState } from 'react'

export const userContext = createContext()


const context = (props) => {
    const [users,setusers] = useState([
      {id:0 ,username:"krish verma",city:"london"},
      {id:1 ,username:"arpita tagde",city:"hongkong"},
      {id:2 ,username:"nemesis logan",city:"bangcoke"},
    ])
  return (
    <userContext.Provider value={{ users, setusers }}>
      <YourComponent />
    </userContext.Provider>
  );
}

export default context