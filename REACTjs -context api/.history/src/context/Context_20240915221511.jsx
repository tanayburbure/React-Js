import {createContext,useState} from "react";
import { createBrowserRouter} from "react-router-dom";

export const UserContext = createContext();

const Context = (props) => {
    const [users,setusers] = useState([
        {id:0 ,username: "John cena", city:'United States'},
        {id:1 ,username: "Johnny deep", city:'london'},
        {id:2 ,username: "piyush ghodachor", city:'budhwar peth'},
    
    ])


  console.log(props);
  return  <UserContext.Provider value={[users,setusers]}>{props.children}</UserContext.Provider>;
};

export default Context;
