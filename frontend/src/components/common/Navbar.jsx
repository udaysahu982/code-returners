import React from 'react'
import Logo from './Logo'
import Searchbar from './Searchbar'
import Menu from '../smallcomponent/Menu'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  { to: '/aboutus', label: 'About Us' },
  { to: '/contactus', label: 'Contact Us' },
  { to: '/student', label: 'My Dashboard' },
]

const linkClass = ({ isActive }) =>
  isActive
    ? 'text-blue-600 font-semibold transition'
    : 'text-gray-600 font-medium hover:text-blue-600 transition'

const Navbar = ({ onMenuClick }) => {
  return (
    <header className="w-full h-20 px-6 md:px-12 lg:px-20 flex items-center justify-between bg-white shadow-md">

      <Logo />

      {/* Navigation Links */}
      <nav className="hidden md:flex items-center gap-8">
        {links.map(({ to, label }) => (
          // "end" stops Home from staying blue on every page
          <NavLink key={to} to={to} end={to === '/'} className={linkClass}>
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Search Bar and Menu */}
      <div className="flex items-center gap-5">
        <Searchbar />
        <Menu type="open" onClick={onMenuClick} />
      </div>

    </header>
  )
}

export default Navbar
