import { Link, NavLink } from "react-router-dom";
function Nav() {
  // Navlink enable us to highlight active element by three types by className,style and children
  return (
    <nav className="flex justify-center gap-10">
      <NavLink
      //by className
        className={(e) => {
          return[
            e.isActive ? "text-red-500" : "",
            e.isActive ? "font-bold" : "",
          ].join(" ")
        }}
        to="/"
      >
        Home
      </NavLink>
      <NavLink
      //by style
        style={(e) => {
          return {
            color: e.isActive ? "tomato" : "",
            fontWeight: e.isActive ? "bold" : "",
          };
        }}
        to="/user"
      >
        User
      </NavLink>
      <NavLink to="/about">
        {/* by children */}
        {(e)=>{
          return <span className={[
            e.isActive ? "text-red-500" : "",
            e.isActive ? "font-bold" : "",
          ].join(" ")} >About</span>
        }}
      </NavLink>
    </nav>
  );
}

export default Nav;
