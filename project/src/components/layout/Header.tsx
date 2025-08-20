import React from 'react';
import { Link } from 'react-router-dom';
import navigation from './navigation';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold font-serif">POK Archives</Link>
          <ul className="flex space-x-6">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link to={item.href} className="hover:text-gray-300 transition-colors">{item.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;