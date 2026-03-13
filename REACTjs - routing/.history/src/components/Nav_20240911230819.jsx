import { Link, NavLink } from "react-router-dom";
function Nav() {
  return (
    <nav className="flex justify-center gap-10">
      <NavLink
        className={} style={(e) => {
          return [
            e.isActive ? "text-red-200" : "",
            e.isActive ? "text-bold" : "",
          ].join("")
        }}
        to="/"
      >
        home
      </NavLink>
      <NavLink
        style={(e) => {
          return {
            color: e.isActive ? "tomato" : "",
          };
        }}
        to="/user"
      >
        User
      </NavLink>
      <NavLink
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
