import React, { createContext } from 'react'

export const userContext = createContext() 
const context = (props) => {
    console.log(props)
  return 
    <userContext.Provider>
        {props.children}
    </userContext.Provider>
}

export default context