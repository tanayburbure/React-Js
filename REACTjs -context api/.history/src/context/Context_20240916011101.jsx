import React, { createContext } from 'react'

export const userContext = createContext()


const context = (props) => {
    const [user,setusers] = useState({
      {id:0 ,username:"krish verma",}
    })
  return 
    <userContext.Provider>
        {props.children}
    </userContext.Provider>
}

export default context