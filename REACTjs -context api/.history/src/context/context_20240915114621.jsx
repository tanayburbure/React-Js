import React, { createContext } from 'react'



const context = (props) => {
    console.log(props);
  return props.children;
}
export default context;