import React from 'react';
import { CardItem } from '../../types';
import { ArrowRight } from 'lucide-react';

interface ClinicalSliderProps {
  id: string;
  title: string;
  items: CardItem[];
}

export const ClinicalSlider: React.FC<ClinicalSliderProps> = ({ id, title, items }) => {
  return (
    <section id={id} className="py-16 bg-[#f3f6f9]">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
            <div className="flex space-x-2">
                {/* Decoration arrows/dots */}
                <div className="w-8 h-1 bg-gray-300 rounded-full"></div>
                <div className="w-8 h-1 bg-brand-primary rounded-full"></div>
                <div className="w-8 h-1 bg-gray-300 rounded-full"></div>
            </div>
        </div>

        <div className="overflow-x-auto no-scrollbar pb-10 -mx-4 px-4">
          <div className="flex space-x-6 w-max">
            {items.map((item) => (
              <a 
                key={item.id} 
                href="#"
                className="w-[300px] md:w-[400px] bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 group flex-shrink-0 flex flex-col overflow-hidden border border-gray-100"
              >
                 <div className="relative overflow-hidden aspect-video">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold mb-3 text-brand-primary group-hover:text-brand-primaryHover transition-colors">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                        {item.description}
                    </p>
                    <div className="flex items-center text-brand-primary font-medium text-sm mt-4">
                        <ArrowRight className="w-4 h-4 mr-2" />
                        Explore
                    </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
