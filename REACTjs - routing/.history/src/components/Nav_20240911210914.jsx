import React from 'react'
import { Link } from 'react-router-dom'
function Nav() {
  return (
    <nav className="flex justify-center gap-10">
            <Link to='/'>home</Link>
            <Link to='/user'>User</Link>
            <Link to='/about'>About</Link>
    </nav>
  )
}

export default Nav