import React from 'react'
import { Link } from 'react-router-dom'
import Userdetails from './Userdetails'

const User = () => {
  return (
    <div>
        <h1 className='text-2xl'>User list</h1>
        <div className='mt-10 bg-blue-100 w-1/2'>
          <Link className='p-3'>User name</Link>
        </div>
    </div>
  )
}

export default User