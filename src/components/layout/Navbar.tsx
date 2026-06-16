import {  NavLink } from "react-router";

export default function Navbar() {
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm sticky top-0 z-10 flex justify-center">
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "link link-primary" : "link"
                }
              >
                Indice
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/details"
                className={({ isActive }) =>
                  isActive ? "link link-primary" : "link"
                }
              >
                Detalles
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/card-search"
                className={({ isActive }) =>
                  isActive ? "link link-primary" : "link"
                }
              >
                Buscador MTG
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
