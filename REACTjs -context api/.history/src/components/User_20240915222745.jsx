import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import Userdetails from './Userdetails'
import { UserContext } from '../context/Context'

const User = () => {

  const {users,setusers} = useContext(UserContext)
  console.log(x)
  return (
    <div>
        <h1 className='text-2xl'>User list</h1>
        <div className='mt-10 w-[100%]'>
          <Link  className='bg-blue-200 p-3'>User name</Link>
          {users.map((user) =>)}
        </div>
    </div>
  )
}

export default User