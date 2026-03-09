import React from 'react';
import { Header } from '../components/landing/Header';
import { Hero } from '../components/landing/Hero';
import { Footer } from '../components/landing/Footer';

interface LandingPageProps {
  onLoginClick: () => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick, theme = 'light', onToggleTheme }) => {
  const isDark = theme === 'dark';
  
  return (
    <div className={`min-h-screen font-sans transition-colors ${
      isDark ? 'bg-[#0f1419] text-gray-100' : 'bg-[#F9FAFB] text-gray-900'
    }`}>
      <Header onLoginClick={onLoginClick} theme={theme} onToggleTheme={onToggleTheme} />
      <Hero onExploreClick={onLoginClick} theme={theme} />
      
      <main>
        {/* Multimedia Section Highlight - AI Story */}
        <section className={`py-16 border-t ${
          isDark 
            ? 'bg-[#1a1f3a] text-gray-100 border-gray-800' 
            : 'bg-gray-50 text-gray-900 border-gray-200'
        }`}>
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-full md:w-1/2">
                        <img 
                            src="https://marketing.webassets.siemens-healthineers.com/9ddef20c81692423/16b8bd567d86/v/a48982be9f3d/siemens-healthineers_dh_teamplayimages_keyvisual.jpg" 
                            alt="AI in medical imaging" 
                            className="w-full rounded-2xl shadow-lg" 
                        />
                    </div>
                    <div className="w-full md:w-1/2">
                        <h4 className={`text-xl md:text-2xl font-bold mb-4 ${
                          isDark ? 'text-[#009999]' : 'text-[#009999]'
                        }`}>From innovation to impact: How AI elevates patient care</h4>
                        <p className={`mb-6 leading-relaxed ${
                          isDark ? 'text-gray-300' : 'text-gray-600'
                        }`}>
                            Explore stories from healthcare leaders, practitioners, and patients about how AI is strengthening systems, expanding access to treatments, and improving both efficiency and outcomes.
                        </p>
                        <button className={`${
                          isDark 
                            ? 'bg-[#009999] hover:bg-[#007a7a]' 
                            : 'bg-[#009999] hover:bg-[#007a7a]'
                        } text-white py-3 px-8 rounded-full font-bold flex items-center transition-all shadow-md`}>
                            Watch now <span className="ml-2">→</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
      </main>

      <Footer theme={theme} />
    </div>
  );
};
