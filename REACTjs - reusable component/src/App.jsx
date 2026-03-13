import React from "react";
import Card from "./component/Card";


function App(){

  const data =["Tanay","Tanisha","Ananya","Jennifer" ]
  return (
    <div>
        {data.map((elem,index)=>(
        < div key={index} className="px-3 py-4 bg-zinc-300 rounded-md w-fit">
          {elem}
        </div>
      ))}
    </div>
  );
}

export default App;