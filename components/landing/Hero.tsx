import React from 'react';

interface HeroProps {
  onExploreClick: () => void;
  theme?: 'light' | 'dark';
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, theme = 'light' }) => {
  const isDark = theme === 'dark';
  
  return (
    <section className={`relative min-h-[500px] lg:min-h-[600px] overflow-hidden ${
      isDark ? 'bg-[#0f1419] text-gray-100' : 'bg-white text-gray-900'
    }`}>
      {/* Full-width banner image */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src="/images/HeroBanner.png" 
          alt="Medical Imaging Room with ARTIS Icono Equipment" 
          className="w-full h-full object-cover"
          onError={(e) => {
            console.error('Image failed to load. Trying alternative path...');
            // Try alternative path
            e.currentTarget.src = './images/HeroBanner.png';
          }}
        />
        {/* Overlay for better text readability */}
        <div className={`absolute inset-0 ${
          isDark 
            ? 'bg-gradient-to-r from-[#0f1419] via-[#0f1419]/80 to-transparent' 
            : 'bg-gradient-to-r from-white via-white/80 to-transparent'
        }`}></div>
      </div>

      {/* Content overlay */}
      <div className="container mx-auto px-4 relative z-10 h-full flex items-center py-16">
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          {/* Carousel Dots */}
          <div className="flex space-x-3 mb-10">
            <div className="w-[10px] h-[10px] bg-[#009999] rounded-full"></div>
            <div className={`w-[10px] h-[10px] rounded-full ${
              isDark ? 'bg-gray-600' : 'bg-gray-300'
            }`}></div>
            <div className={`w-[10px] h-[10px] rounded-full ${
              isDark ? 'bg-gray-600' : 'bg-gray-300'
            }`}></div>
            <div className={`w-[10px] h-[10px] rounded-full ${
              isDark ? 'bg-gray-600' : 'bg-gray-300'
            }`}></div>
          </div>

          <h1 className="text-5xl lg:text-[64px] font-bold mb-6 text-[#009999] leading-tight tracking-tight">
            Next-Gen Imaging
          </h1>
          
          <p className={`text-2xl lg:text-[28px] font-bold mb-10 leading-[1.2] max-w-lg ${
            isDark ? 'text-gray-200' : 'text-gray-800'
          }`}>
            Explore innovative imaging solutions addressing the most critical challenges in healthcare today.
          </p>
          
          {/* CTA Button */}
          <div className="mb-14">
            <button 
              onClick={onExploreClick}
              className="bg-[#009999] hover:bg-[#007a7a] text-white font-bold py-[18px] px-10 rounded-full transition-all shadow-md hover:shadow-xl text-lg inline-flex items-center justify-center min-w-[300px]"
            >
              Explore your custom solution
            </button>
          </div>

          <div className="max-w-md">
            <div className={`w-full h-[1px] mb-6 ${
              isDark ? 'bg-gray-700' : 'bg-gray-200'
            }`}></div>
            <p className={`text-[15px] leading-relaxed ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
              The influence of the medical image in healthcare is constantly growing. Diseases are detected earlier and treatments become more effective.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
