import React from 'react'

function Nav() {
  return (
    <div>
        <nav className="flex justify-center gap-10">
            <Link to='/'>home</Link>
            <Link to='/user'>User</Link>
            <Link to='/about'>About</Link>
        </nav>
    </div>
  )
}

export default Nav