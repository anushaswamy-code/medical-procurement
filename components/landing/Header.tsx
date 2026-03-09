import React, { useState } from 'react';
import { Menu, Search, Globe, User, ChevronDown, Phone, Sun, Moon } from 'lucide-react';
import { Logo } from './Logo';

interface HeaderProps {
  onLoginClick?: () => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLoginClick, theme = 'light', onToggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  return (
    <header className="w-full relative z-50">
      {/* Top utility bar */}
      <div className={`hidden lg:block border-b ${
        isDark ? 'bg-[#1a1f3a] border-gray-800' : 'bg-white border-gray-100'
      }`}>
        <div className="container mx-auto px-4">
          <div className={`flex justify-end space-x-7 py-3 text-[13px] font-normal ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            <a href="#" className={`hover:text-[#009999] transition-colors`}>Careers</a>
            <a href="#" className={`hover:text-[#009999] transition-colors`}>Investors</a>
            <a href="#" className={`hover:text-[#009999] transition-colors`}>Press</a>
            <a href="#" className={`hover:text-[#009999] transition-colors`}>Corporate</a>
          </div>
        </div>
      </div>

      {/* Main header area */}
      <div className={`relative z-20 ${
        isDark ? 'bg-[#1a1f3a]' : 'bg-white'
      }`}>
        <div className="container mx-auto px-4 py-5 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/">
              <Logo textSize="text-2xl" iconSize="w-[44px] h-[44px]" light={isDark} />
            </a>
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center space-x-8">
            {/* Search */}
            <div className="relative pt-1">
                <input 
                    type="text" 
                    placeholder="Search" 
                    className={`border-b pb-1 pl-0 pr-8 text-[15px] focus:outline-none focus:border-[#009999] w-[140px] transition-all ${
                      isDark 
                        ? 'border-gray-600 text-gray-200 placeholder:text-gray-500 bg-transparent' 
                        : 'border-gray-300 text-gray-600 placeholder:text-gray-400'
                    }`}
                />
                <Search className={`w-5 h-5 absolute right-0 bottom-2 cursor-pointer ${
                  isDark ? 'text-[#009999]' : 'text-[#009999]'
                }`} />
            </div>
            
            <div className={`flex items-center space-x-1 text-[15px] font-medium cursor-pointer hover:text-[#009999] ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
                <Globe className="w-[18px] h-[18px]" />
                <span>Global</span>
            </div>

            <div className={`flex items-center space-x-1 text-[15px] font-medium cursor-pointer hover:text-[#009999] ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
                <Phone className="w-[18px] h-[18px]" />
                <span>Contact</span>
            </div>

            {/* Theme Toggle */}
            {onToggleTheme && (
              <button
                onClick={onToggleTheme}
                className={`p-2 rounded-full transition-colors ${
                  isDark 
                    ? 'hover:bg-gray-800 text-gray-300' 
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            )}

             <div 
                className={`flex items-center space-x-3 text-[15px] font-medium cursor-pointer pl-2 ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
                onClick={onLoginClick}
            >
                <div className={`p-2 rounded-full ${
                  isDark ? 'bg-gray-800' : 'bg-gray-100'
                }`}>
                    <User className={`w-6 h-6 ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`} />
                </div>
                <span>Login / Register</span>
            </div>
          </div>

          {/* Mobile Actions */}
          <div className="lg:hidden flex items-center space-x-2">
            {/* Theme Toggle for Mobile */}
            {onToggleTheme && (
              <button
                onClick={onToggleTheme}
                className={`p-2 rounded-full transition-colors ${
                  isDark 
                    ? 'hover:bg-gray-800 text-gray-300' 
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            )}
            {/* Mobile Menu Button */}
            <button 
              className={`p-2 ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className={`${
        isDark ? 'bg-[#0f1419] text-white' : 'bg-[#333333] text-white'
      } ${isMenuOpen ? 'block' : 'hidden'} lg:block relative z-10`}>
        <div className="container mx-auto px-4">
            <ul className="flex flex-col lg:flex-row lg:space-x-10 text-[15px] font-semibold">
                {[
                  'About Us', 
                  'Products & Services', 
                  'Services & Consulting', 
                  'Clinical Specialties', 
                  'Healthcare IT', 
                  'Support & Doc', 
                  'Insights'
                ].map((item, idx) => (
                    <li key={idx} className={`${
                      isDark ? 'border-b border-gray-800' : 'border-b border-gray-700'
                    } lg:border-none`}>
                        <a href="#" className="block py-[18px] hover:text-[#009999] transition-colors flex items-center group">
                            {item}
                            <ChevronDown className="w-3 h-3 ml-1 opacity-50 group-hover:opacity-100 hidden lg:block" />
                        </a>
                    </li>
                ))}
            </ul>
        </div>
      </div>
    </header>
  );
};
