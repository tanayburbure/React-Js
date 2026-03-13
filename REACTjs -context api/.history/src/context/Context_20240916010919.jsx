import React, { createContext } from 'react'

export const userContext = createContext()


const context = (props) => {
    

  return 
    <userContext.Provider>
        {props.children}
    </userContext.Provider>
}

export default context