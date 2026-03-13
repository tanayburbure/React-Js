import React, { useState } from "react";
import Home from "./components/Home";
function App(){
  const [user,setuser] =useState([
    {
      "address": {
        "geolocation": {
          "lat": "-37.3159",
          "long": "81.1496"
        },
        "city": "kilcoole",
        "street": "new road",
        "number": 7682,
        "zipcode": "12926-3874"
      },
      "id": 1,
      "email": "john@gmail.com",
      "username": "johnd",
      "password": "m38rmF$",
    },
    {
      "address": {
        "geolocation": {
          "lat": "-37.3159",
          "long": "81.1496"
        },
        "city": "kilcoole",
        "street": "Lovers Ln",
        "number": 7267,
        "zipcode": "12926-3874"
      },
      "id": 2,
      "email": "morrison@gmail.com",
      "username": "mor_2314",
      "password": "83r5^_",
    }
  ])


  return (
    <div>
      <h1>user data</h1>
      {JSON.stringify(user)}
      <Home/>
    </div>
  );
}

export default App;