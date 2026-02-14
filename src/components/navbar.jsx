import React from 'react'
import brandLogo from '../assets/brand_logo.svg'
import './navbar.css'


function navbar() {
  return (
    <div className='container'>
      <div className="logo">
        <img src={brandLogo} alt="Logo" />
      </div>
      <div className="links">
        <ul>
            <li><a href="#">MENU</a></li>
            <li><a href="#">LOCATION</a></li>
            <li><a href="#">ABOUT</a></li>
            <li><a href="#">CONTACT</a></li>
        </ul>
      </div>
      <div className="btn">
        <button>Login</button>
      </div>
    </div>
  )
}

export default navbar
