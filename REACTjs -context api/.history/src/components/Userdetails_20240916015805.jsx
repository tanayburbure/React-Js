 import React, {useContext} from 'react'
 import { userContext } from '../context/Context'
 const Userdetails = () => {
  const {users}=useContext(userContext)
   return (
     <div>Userdetails</div>
   )
 }
 
 export default Userdetails