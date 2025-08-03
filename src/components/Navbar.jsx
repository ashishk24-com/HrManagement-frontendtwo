import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-2xl font-bold text-primary">HIREHUB</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <a href="/" className="text-gray-700 hover:text-primary">Home</a>
            <a href="/about" className="text-gray-700 hover:text-primary">About</a>
           
            <a href="/contact" className="text-gray-700 hover:text-primary">Contact</a>
            <button
              onClick={() => navigate('/login')}
              className="bg-white text-primary border border-primary px-4 py-2 rounded-md hover:bg-primary hover:text-white transition"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="bg-primary text-white px-4 py-2 rounded-md hover:bg-secondary transition"
            >
              Sign Up
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary focus:outline-none"
            >
              {isOpen ? (
                <XMarkIcon className="block h-6 w-6" />
              ) : (
                <Bars3Icon className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="/" className="block px-3 py-2 text-gray-700 hover:text-primary">Homepage</a>
            <a href="/about" className="block px-3 py-2 text-gray-700 hover:text-primary">About</a>
            <a href="/jobs" className="block px-3 py-2 text-gray-700 hover:text-primary">Job List</a>
            <a href="/contact" className="block px-3 py-2 text-gray-700 hover:text-primary">Contact</a>
            <button
              onClick={() => navigate('/login')}
              className="w-full text-left px-3 py-2 text-gray-700 hover:text-primary"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="w-full text-left px-3 py-2 bg-primary text-white rounded-md"
            >
              Sign Up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
