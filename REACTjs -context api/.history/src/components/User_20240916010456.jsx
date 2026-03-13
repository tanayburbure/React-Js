import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import Userdetails from './Userdetails'
import { userContext } from '../context/Context'

const User = () => {

  const {users,setusers} = useContext(userContext)
  return (
    <div>
        
    </div>
  )
}

export default User