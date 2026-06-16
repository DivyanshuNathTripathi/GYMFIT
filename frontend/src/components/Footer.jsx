import React from 'react';
import { FaInstagram, FaTwitter, FaFacebookF, FaYoutube } from 'react-icons/fa';

/**
 * Footer Component
 * 
 * Renders the page footer, including brand information, quick links, 
 * programs overview, a newsletter subscription mockup, and copyright info.
 * 
 * @returns {JSX.Element} The footer section.
 */
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <a href="#home" className="text-3xl font-black text-primary tracking-tighter inline-block mb-6">
              GYM<span className="text-white">FIT</span>
            </a>
            <p className="text-gray-400 mb-6">
              Elevate your fitness journey with premium equipment, expert trainers, and a thriving community. Join us today and transform your life.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-primary flex items-center justify-center transition-colors">
                <FaFacebookF />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-primary flex items-center justify-center transition-colors">
                <FaTwitter />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-primary flex items-center justify-center transition-colors">
                <FaInstagram />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-primary flex items-center justify-center transition-colors">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-primary transition-colors">Services</a></li>
              <li><a href="#membership" className="text-gray-400 hover:text-primary transition-colors">Pricing Plans</a></li>
              <li><a href="#trainers" className="text-gray-400 hover:text-primary transition-colors">Our Trainers</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Programs</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Personal Training</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Group Classes</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Strength Training</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Cardio Programs</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Nutrition Guide</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Newsletter</h4>
            <p className="text-gray-400 mb-4">Subscribe to our newsletter for tips, special offers and updates.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full px-4 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none border border-gray-700 focus:border-primary"
              />
              <button 
                type="submit" 
                className="px-4 py-2 bg-primary hover:bg-red-600 text-white rounded-r-lg transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} GYMFIT. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
