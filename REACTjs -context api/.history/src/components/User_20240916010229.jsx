import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import Userdetails from './Userdetails'
import { userContext } from '../context/Context'

const User = () => {

  const {users,setusers} = useContext(userContext)
  return (
    <div>
        <h1 className='text-2xl'>User list</h1>
        <div className='mt-10 flex flex-col'>
          {users.map((u) =>
          <Link to={`/user/${u.id}`} className='bg-blue-200 p-3'>
            User name
          </Link>)}
          
        </div>
    </div>
  )
}

export default User