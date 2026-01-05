import React from 'react';
import logo from '../../assets/Logo.png';
import { Search, User, ShoppingCart } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 lg:px-0 h-16">
        <div className="flex items-center gap-2">
          <img src={logo} alt="MultiStore logo" className="h-8 w-auto" />
        </div>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <li>
            <a href="#home" className="hover:text-gray-900 uppercase">
              Home
            </a>
          </li>
          <li>
            <a href="#mobile" className="hover:text-gray-900 uppercase">
              Mobile
            </a>
          </li>
          <li>
            <a href="#watches" className="hover:text-gray-900 uppercase">
              Watches
            </a>
          </li>
          <li>
            <a href="#blog" className="hover:text-gray-900 uppercase">
              Blog
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-gray-900 uppercase">
              Contact
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-4">
          <button>
            <Search />
          </button>
          <button>
            <User />
          </button>
          <button>
            <ShoppingCart />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;