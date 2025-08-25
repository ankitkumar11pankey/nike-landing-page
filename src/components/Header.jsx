import React from 'react'
import './Header.css'
function Header() {
  return (
    <div>
        <nav>
        <div className='logo'>
            <img src="/public/img/brand_logo.png" alt="logo" />
        </div>
      <ul className='nav-menu'>
            <l1>Menu</l1>
            <l1>Location</l1>
            <l1>About</l1>
            <l1>Contact</l1> 
      </ul>
      <button >Log IN</button>
      </nav>
    </div>
  )
}

export default Header
