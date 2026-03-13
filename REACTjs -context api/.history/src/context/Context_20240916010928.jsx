import React, { createContext } from 'react'

export const userContext = createContext()


const context = (props) => {
    const { user } = props

  return 
    <userContext.Provider>
        {props.children}
    </userContext.Provider>
}

export default context