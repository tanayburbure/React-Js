import { Link,NavLinkv } from 'react-router-dom'
function Nav() {
  return (
    <nav className="flex justify-center gap-10">
            <NavLink 
            style={(e)=>{
              return {
                color: e.isActive ? 'tomato' :''
              }
            }}
            to='/'>home</NavLink>
            <NavLink to='/user'>User</NavLink>
            <NavLink to='/about'>About</NavLink>
    </nav>
  )
}

export default Nav