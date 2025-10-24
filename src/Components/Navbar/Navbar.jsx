import React from 'react'
import Logo from '../../assets/netflix-logo.png'
import './Navbar.css'
import admin_icon from '../../assets/profile-icon.png'
import search_icon from '../../assets/search-icon.png'
import bell_icon from '../../assets/bell-icon.png'
import dropdown_icon from '../../assets/drop-down.png'
import { logout } from '../../../firebase'




const Navbar = () => {
  return (
    <div className='navbar'>
         <img src={Logo} alt="" className='logo-img'/>
        <div className='navbar-left'>
            
            <ul>
                <li>Home</li>
                <li>TV show</li>
                <li>Movies</li>
                <li>New & Populer</li>
                <li>My List</li>
                <li>Browse by Languages</li>
                
            </ul>
        </div>
       <div className='information'>
         <div className='navbar-right'>
            <img src={search_icon} className='search-icon' alt="" />
            <p>Children</p>
            <img src={bell_icon} className='bell-icon ' alt="" />
            <div className="navbar-profil">
                <img src={admin_icon} className='admin-icon' alt="" />
                <img src={dropdown_icon} alt="" className='dropdown-icon'/>
                <div className="dropdown">
                  <p onClick={()=> {logout()}}>sign out netflix</p>
                </div>
            </div>
       </div>
        </div>
    </div>
  )
}

export default Navbar
