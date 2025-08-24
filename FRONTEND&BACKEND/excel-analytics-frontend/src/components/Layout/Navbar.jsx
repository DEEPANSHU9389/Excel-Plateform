import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Upload', path: '/upload' },
    { name: 'Analysis', path: '/analysis' },
    { name: 'History', path: '/history' },
    { name: 'Admin', path: '/admin' },
  ];}

  const toggleMenu = () => {
    setIsOpen(prev => !prev);
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      <Link to="/" className="text-2xl font-bold text-indigo-600">
        Excel Analytics
      </Link>
      <button
        className="md:hidden text-gray-600 focus:outline-none"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>
      <div className={`md:flex md:items-center space-x-6 ${isOpen ? '' : 'hidden'}`}>
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? 'text-indigo-600 font-medium'
                : 'text-gray-600 hover:text-indigo-600'
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>
    </nav>
);

export default Navbar;
