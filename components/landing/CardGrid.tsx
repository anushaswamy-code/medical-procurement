import React from 'react';
import { CardItem } from '../../types';
import { ArrowRight } from 'lucide-react';

interface CardGridProps {
  id: string;
  title: string;
  items: CardItem[];
  variant?: 'light' | 'dark' | 'clinical';
  footerCta?: {
    label: string;
    href: string;
  };
}

export const CardGrid: React.FC<CardGridProps> = ({ id, title, items, variant = 'light', footerCta }) => {
  const isDark = variant === 'dark';
  const isClinical = variant === 'clinical';

  const sectionBg = isDark ? 'bg-[#1f1f1f]' : isClinical ? 'bg-[#eef0f3]' : 'bg-white';
  const titleColor = isDark ? 'text-white' : 'text-gray-900';
  
  // Card styles
  const cardBg = isDark ? 'bg-[#333333]' : isClinical ? 'bg-black' : 'bg-white';
  const cardTitleColor = isDark || isClinical ? 'text-white' : 'text-brand-primary';
  const cardTextColor = isDark || isClinical ? 'text-gray-300' : 'text-gray-600';
  const cardHoverShadow = isDark ? 'hover:shadow-gray-900' : 'hover:shadow-xl';

  return (
    <section id={id} className={`py-16 ${sectionBg}`}>
      <div className="container mx-auto px-4">
        <h2 className={`text-3xl font-bold mb-10 ${titleColor}`}>{title}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <a 
              key={item.id} 
              href="#" 
              className={`group ${cardBg} rounded-2xl flex flex-col h-full shadow-sm ${cardHoverShadow} transition-all duration-300 overflow-hidden`}
            >
              <div className="relative overflow-hidden aspect-video">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className={`text-xl font-bold mb-3 ${cardTitleColor} group-hover:text-brand-primary transition-colors`}>
                  {item.title}
                </h3>
                {item.description && (
                  <p className={`${cardTextColor} text-sm leading-relaxed mb-4 flex-grow`}>
                    {item.description}
                  </p>
                )}
                <div className="mt-auto pt-4 flex items-center text-brand-primary font-medium text-sm">
                  <span className="group-hover:mr-2 transition-all">
                    {item.linkText || 'Read more'}
                  </span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {footerCta && (
          <div className="mt-12 text-center">
            <a 
              href={footerCta.href}
              className="inline-flex items-center bg-brand-primary hover:bg-brand-primaryHover text-white font-bold py-3 px-8 rounded-full transition-all shadow-md hover:shadow-lg"
            >
              {footerCta.label}
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
