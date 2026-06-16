import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';

/**
 * Navbar Component
 * 
 * Renders a sticky navigation header that tracks the scroll state.
 * Features a logo, desktop navigation links, theme toggle, and a 
 * mobile-friendly hamburger menu animated with Framer Motion.
 * 
 * @param {Object} props
 * @param {boolean} props.darkMode - Current state of dark mode theme
 * @param {Function} props.toggleTheme - Function to toggle dark mode
 * @returns {JSX.Element} The header navigation.
 */
const Navbar = ({ darkMode, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Membership', href: '#membership' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-dark/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="text-3xl font-black text-primary tracking-tighter">
          GYM<span className="text-gray-900 dark:text-white">FIT</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex space-x-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-sm font-semibold uppercase tracking-wider hover:text-primary transition-colors">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          
          <button onClick={toggleTheme} className="text-xl p-2 rounded-full hover:bg-gray-200 dark:hover:bg-darker transition-colors" aria-label="Toggle Theme">
            {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-gray-600" />}
          </button>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={toggleTheme} className="text-xl p-2 rounded-full" aria-label="Toggle Theme">
             {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-gray-600" />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="text-2xl focus:outline-none text-gray-900 dark:text-white">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white dark:bg-dark absolute w-full left-0 top-full shadow-lg"
        >
          <ul className="flex flex-col py-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  className="block px-6 py-3 text-sm font-semibold uppercase hover:bg-gray-100 dark:hover:bg-darker hover:text-primary transition-colors text-gray-900 dark:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
