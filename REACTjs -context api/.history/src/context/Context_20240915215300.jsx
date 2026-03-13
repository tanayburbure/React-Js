import React from "react";
import { createBrowserRouter } from "react-router-dom";

export const UserContext = createContext();

const Context = (props) => {
  console.log(props);
  return  <UserContext.Provider>{props.children}</UserContext.Provider>;
};

export default Context;
