import { Link, NavLink } from "react-router-dom";
function Nav() {
  return (
    <nav className="flex justify-center gap-10">

      //Navlink enable us to highlight active element by three types by className,style and children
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
        home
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
      <NavLink
      //by children
        style={(e) => {
          return {
            color: e.isActive ? "tomato" : "",
          };
        }}
        to="/about"
      >
        About
      </NavLink>
    </nav>
  );
}

export default Nav;
