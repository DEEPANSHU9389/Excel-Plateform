import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Upload', path: '/upload' },
    { name: 'Analysis', path: '/analysis' },
    { name: 'History', path: '/history' },
    { name: 'Admin', path: '/admin' },
  ];

  return (
    <aside className="bg-gray-800 text-gray-100 w-64 h-full hidden md:block">
      <div className="p-4 text-lg font-semibold">Menu</div>
      <nav className="flex flex-col">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `px-4 py-2 hover:bg-gray-700 ${
                isActive ? 'bg-gray-700 font-medium' : ''
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
