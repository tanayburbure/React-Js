// when you submit form then website is reloaded ,react's main focuses on not to reload page or handle form data without reloading the page
//We have three methos to handle this case
//1  Useref
//2 controlled component
//3 React hook form


import React, { useRef } from "react";
import Card from "./components/Card";
function App(){ 
const elem=  useRef(null);

  return (
    <div ref={elem} className="p-4">
      <Card/>
    </div>
  );
}

export default App;