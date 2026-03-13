 import React, {useContext} from 'react'
 import { userContext } from '../context/Context'
import { useNavigate, useParams } from 'react-router-dom'
 const Userdetails = () => {
  const {users}=useContext(userContext)
  const {id}=useParams()
  const navigate = useNavigate();
   return (
     <div>
        <h1 className='text-4xl font-bold text-blue-300'>{users[id].username}</h1>
        <h1 className='text-2xl text-blue-200'>{users[id].city}</h1>

        <button onClick={()=>navigate(-1)} className='mt-5 rounded p-2 bg-red-200 '>Go back</button>
     </div>
   )
 }
 
 export default Userdetails