import React, { useState } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  // 獲取當前路徑
  const getCurrentPath = () => {
    return window.location.pathname;
  };

  const menuItems = [
    { name: '首頁', path: '/' },
    { name: '關於我們', path: '/BLNC/pages/about/index.html' },
    { name: '購買商品', path: '/BLNC/pages/purchase/index.html' },
    { name: '消費者好評心情', path: '/BLNC/pages/reviews/index.html' },
    { name: '健康專欄', path: '/BLNC/pages/health-column/index.html' },
    { name: '會員登入和註冊', path: '/BLNC/pages/nutrition-center/index.html' },
    { name: '聯絡我們', path: '/BLNC/pages/contact/index.html' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-lg border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="/" className="flex items-center space-x-2">
          <img src={logo} alt="BLNC" className="h-24" />
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  getCurrentPath() === item.path
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden py-4"
          >
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.path}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  getCurrentPath() === item.path
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;