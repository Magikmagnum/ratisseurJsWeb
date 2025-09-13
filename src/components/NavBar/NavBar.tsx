import React from 'react';


import { useSelector } from 'react-redux';
import { StoreType } from "../../store/store";

import { NavLink } from 'react-router-dom';
import { BiMenuAltRight } from "react-icons/bi";

import logo from '../../images/icon.png'
import './NavBar.scss';


const NavBar = ({ toggle }: { toggle: Function }) => {

  const is_auth = useSelector((state: StoreType) => state.auth.state)
  const is_register = useSelector((state: StoreType) => state?.register?.state)

  return (
    <nav className="nav">

      <div className="navBarContainer">
        <span className="navBarLogoContainer">
          <img src={logo} className="navBarLogo" alt='logo' />
        </span>
        <div className="mobileIcon" onClick={() => toggle()}>
          <BiMenuAltRight className="farBars" style={{ color: 'black' }} />
        </div>

        <ul className="navMenu">
          {(is_auth && is_register) &&
            <>
              <li className="navItem">
                <NavLink className="navLink" to="/Catalog">Catalog</NavLink>
              </li>
              <li className="navItem">
                <NavLink className="navLink" to="/Desks">Desk</NavLink>
              </li>
              <li className="navItem">
                <NavLink className="navLink" to="/Settings">Settings</NavLink>
              </li>
            </>
          }
        </ul>
        <nav className="navBtn">
          {
            is_auth ?
              <NavLink className="navBtnLink" to="/logout">Logout</NavLink> :
              <>
                <NavLink className="navBtnLink" to="/Login">Sign In</NavLink>
                <NavLink className="navBtnLink" to="/Register">Sign Up</NavLink>
              </>
          }
        </nav>
      </div >
    </nav >
  );
};

export default NavBar;
