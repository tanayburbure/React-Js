import React, { createContext } from 'react'

export const userContext = createContext() 
const Context = (props) => {
  return 
    <userContext.Provider>
        {props.children}
    </userContext.Provider>
}

export default Context