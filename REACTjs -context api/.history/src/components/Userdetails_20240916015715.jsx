 import React from 'react'
 import { userContext } from '../context/Context'
 const Userdetails = () => {
  const {user}=useContext(userContext)
   return (
     <div>Userdetails</div>
   )
 }
 
 export default Userdetails