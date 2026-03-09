import React from 'react';
import { NavLink } from '../../types';
import { ArrowRight } from 'lucide-react';

interface SectionLinksProps {
  id: string;
  title: string;
  links: NavLink[];
  className?: string;
}

export const SectionLinks: React.FC<SectionLinksProps> = ({ id, title, links, className }) => {
  return (
    <section id={id} className={`py-16 ${className}`}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 text-gray-900">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
          {links.map((link, index) => (
            <a 
              key={index} 
              href={link.href}
              className="group flex items-center text-gray-700 hover:text-brand-primary transition-colors py-3 border-b border-gray-100"
            >
              <span className="flex-grow font-normal">{link.label}</span>
              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-brand-primary" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
