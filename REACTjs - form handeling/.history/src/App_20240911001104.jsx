// when you submit form then website is reloaded ,react's main focuses on not to reload page or handle form data without reloading the page
//We have three methos to handle this case


//1  Useref


// import React, { useRef } from "react";
// function App(){ 
// const name=  useRef(null);
// const age =  useRef(null);
// const handlesubmit =(event)=>{
//   event.preventDefault();
//   console.log(name.current.value, age.current.value)
// }
//   return (
//     <form action="" className="p-4" onSubmit={handlesubmit}>
//       <input ref={name} placeholder="name" type="text" />
//       <input ref={age} placeholder="age" type="text" />
//       <input type="submit" />
//     </form>
//   );
// }

// export default App;

//2 controlled component
//when you write something then update real time data with the help of usestate i.e when anything get typed or changed update the set state equal to new value means update real time data


// import React from 'react'
// import { useState } from 'react';

// function App() {
//   const [val, setVal] =useState({name:'',email:''});
//   const handlesubmit = (event)=>{
//     event.preventDefault();
//     console.log(val)
//   };
//   return (
//     <div>
//       <form action="" onSubmit={handlesubmit}>
//         <input onChange={(event)=>setVal({...val,name:event.target.value})} type="text" placeholder='name' />
//         <input onChange={(event)=>setVal({...val,email:event.target.value})} type="email" placeholder='email' />
//         <input type="submit" />
//       </form>
//     </div>
//   )
// }

// export default App




//3 React hook form


import React from 'react'
import { useForm } from 'react-hook-form'

function App() {
const {register,handleSubmit} =  useForm();
  return (
    <div>
      <form action="" onSubmit={handleSubmit()=>console.log(data)</div>}>
      <input {...register('name')} type="text" placeholder='name'/>
      <input {...register('email')} type="email" placeholder='email' />
      <input type="submit" />
    </form> 
    </div>
  )
}

export default App