import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import styleNav from "./Navbar.module.css"

export default function Navbar() {
  return <>
  <nav className={`navbar navbar-expand-lg py-4 fixed-top ${styleNav.navbg}`}>
  <div className="container d-flex justify-content-between align-items-center ">
    <Link className="navbar-brand text-uppercase text-white fw-bolder fs-2" to={"/"}>Start Framework</Link>
    {/* <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button> */}
    <div className="collapse navbar-collapse d-flex justify-content-between " id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0 text-uppercase fw-bold">
        {/* <li className="nav-item">
          <NavLink className="nav-link "  to={"/"}>Start Framework</NavLink>
        </li> */}
        <li className="nav-item me-3">
          <NavLink className="nav-link text-white" to={"/about"}>About</NavLink>
        </li>
        <li className="nav-item me-3">
          <NavLink className="nav-link text-white" to={"/portfolio"}>Portfolio</NavLink>
        </li>
        <li className="nav-item me-3">
          <NavLink className="nav-link text-white" to={"/contact"}>Contact</NavLink>
        </li>
      
      </ul>
    </div>
  </div>
</nav>

  </>
}
