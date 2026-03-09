import React from 'react';
import { Facebook, Linkedin, Youtube, Instagram } from 'lucide-react';

interface FooterProps {
  theme?: 'light' | 'dark';
}

export const Footer: React.FC<FooterProps> = ({ theme = 'light' }) => {
  const isDark = theme === 'dark';
  
  return (
    <footer className={`pt-16 pb-8 border-t text-sm ${
      isDark 
        ? 'bg-[#1a1f3a] border-gray-800' 
        : 'bg-gray-50 border-gray-200'
    }`}>
      <div className="container mx-auto px-4">
        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
                <h5 className={`font-bold mb-4 text-base ${
                  isDark ? 'text-gray-100' : 'text-gray-900'
                }`}>Products & Services</h5>
                <ul className={`space-y-2 ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Medical Imaging</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Laboratory Diagnostics</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Point-of-Care Testing</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Digital Solutions & Automation</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Services</a></li>
                </ul>
            </div>
            <div>
                <h5 className={`font-bold mb-4 text-base ${
                  isDark ? 'text-gray-100' : 'text-gray-900'
                }`}>Support & Documentation</h5>
                <ul className={`space-y-2 ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Document Library</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Education & Training</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Teamplay Fleet</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Webshop</a></li>
                </ul>
            </div>
            <div>
                <h5 className={`font-bold mb-4 text-base ${
                  isDark ? 'text-gray-100' : 'text-gray-900'
                }`}>Insights</h5>
                <ul className={`space-y-2 ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Innovating personalized care</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Achieving operational excellence</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Transforming the system of care</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Insights Center</a></li>
                </ul>
            </div>
            <div>
                <h5 className={`font-bold mb-4 text-base ${
                  isDark ? 'text-gray-100' : 'text-gray-900'
                }`}>About Us</h5>
                <ul className={`space-y-2 ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">About Siemens Healthineers</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">News & Events</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Careers</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Investor Relations</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Press Room</a></li>
                    <li><a href="#" className="hover:text-[#009999] transition-colors">Contact Us</a></li>
                </ul>
            </div>
        </div>

        {/* Social Icons & Newsletter */}
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 border-t pt-8 ${
          isDark ? 'border-gray-800' : 'border-gray-300'
        }`}>
            <div>
                <div className="flex space-x-4">
                     <a href="#" className={`hover:text-[#009999] transition-colors ${
                       isDark ? 'text-gray-500' : 'text-gray-500'
                     }`}><Facebook className="w-6 h-6" /></a>
                     <a href="#" className={`hover:text-[#009999] transition-colors ${
                       isDark ? 'text-gray-500' : 'text-gray-500'
                     }`}><Instagram className="w-6 h-6" /></a>
                     <a href="#" className={`hover:text-[#009999] transition-colors ${
                       isDark ? 'text-gray-500' : 'text-gray-500'
                     }`}><Linkedin className="w-6 h-6" /></a>
                     <a href="#" className={`hover:text-[#009999] transition-colors ${
                       isDark ? 'text-gray-500' : 'text-gray-500'
                     }`}><Youtube className="w-6 h-6" /></a>
                </div>
            </div>
            <div className="md:text-right">
                <h5 className={`font-bold mb-2 ${
                  isDark ? 'text-gray-100' : 'text-gray-900'
                }`}>Subscribe to the newsletter</h5>
                <p className={`mb-2 ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>Be the first to know about our events, training and news.</p>
                <button className="bg-[#009999] hover:bg-[#007a7a] text-white px-6 py-2 rounded-full font-bold text-sm transition-colors">Sign up</button>
            </div>
        </div>

        <hr className={`mb-6 ${
          isDark ? 'border-gray-800' : 'border-gray-300'
        }`} />

        {/* Legal */}
        <div className={`flex flex-col md:flex-row flex-wrap text-xs gap-4 md:gap-8 ${
          isDark ? 'text-gray-500' : 'text-gray-500'
        }`}>
            <span>Siemens Healthcare Private Limited ©2025</span>
            <a href="#" className="hover:underline hover:text-[#009999]">Corporate Information</a>
            <a href="#" className="hover:underline hover:text-[#009999]">Privacy Policy</a>
            <a href="#" className="hover:underline hover:text-[#009999]">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
};

