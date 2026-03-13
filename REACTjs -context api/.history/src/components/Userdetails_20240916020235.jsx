 import React, {useContext} from 'react'
 import { userContext } from '../context/Context'
import { useParams } from 'react-router-dom'
 const Userdetails = () => {
  const {users}=useContext(userContext)
  const {id}=useParams()
   return (
     <div>
        <H1>{userContext.id}</H1>
     </div>
   )
 }
 
 export default Userdetails