 import React, {useContext} from 'react'
 import { userContext } from '../context/Context'
import { useParams } from 'react-router-dom'
 const Userdetails = () => {
  const {users}=useContext(userContext)
  const {id}=useParams()
   return (
     <div>
        <h1 className='text-4xl font-bold text-blue-400'>{users[id].username}</h1>
     </div>
   )
 }
 
 export default Userdetails