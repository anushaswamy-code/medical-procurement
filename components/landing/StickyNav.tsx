import React, { useEffect, useState } from 'react';

export const StickyNav: React.FC = () => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger sticky state after passing the hero area
      if (window.scrollY > 600) { 
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Imaging solutions', id: 'imaging-solutions' },
    { label: 'Featured trends', id: 'featured-trends' },
    { label: 'Portfolio innovations', id: 'portfolio-innovations' },
    { label: 'Clinical focus topics', id: 'clinical-topics' },
  ];

  return (
    <div className={`w-full bg-white border-b border-gray-200 transition-all duration-300 z-40 ${isSticky ? 'sticky top-0 shadow-md' : 'relative'}`}>
      <div className="container mx-auto px-4">
        <div className="flex overflow-x-auto no-scrollbar py-5 space-x-10">
          {links.map((link) => (
            <a 
              key={link.id}
              href={`#${link.id}`} 
              className="text-[#4b5563] hover:text-brand-primary font-semibold text-[15px] whitespace-nowrap transition-colors relative group"
            >
              {link.label}
              <span className="absolute bottom-[-21px] left-0 w-full h-[3px] bg-brand-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-t-full"></span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

