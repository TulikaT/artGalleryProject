import React, { useEffect, useState } from 'react';
import './Navbar.css'
import Logo from './Logo';
import './Navbar.css';
import { NavLink } from 'react-router-dom';

function Navbar() {
  const [active, setActive] = useState(false);


  function isActive() {
    setActive(!active);
    
  }
  return (

    <nav >
      <Logo  />
      <ul className={active ? 'toggle' : ''}>
        <li> <NavLink to='/' onClick={isActive}>Home</NavLink></li>
        <li> <NavLink to='/paintings' onClick={isActive}  >Paintings</NavLink></li>
        <li> <NavLink to='/about' onClick={isActive} >About</NavLink></li>
        <li> <NavLink to='/contact' onClick={isActive} >Contact</NavLink></li>
      </ul>
      <div className="hamburger" onClick={isActive}>
        <div className='icon'></div>
        <div className='icon'></div>
        <div className='icon'></div>
      </div>
    </nav>
  )
}

export default Navbar