import React, { createContext } from 'react'

export context = createContext();

const context = (props) => {
    console.log(props);
  return props.children;
}
export default context;