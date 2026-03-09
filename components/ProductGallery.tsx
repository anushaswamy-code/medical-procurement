import React, { useState, useEffect } from 'react';
import { ImageOff, Heart } from 'lucide-react';
import GeminiImage from './GeminiImage';

interface ProductGalleryProps {
  images: string[];
}

const ProductGallery: React.FC<ProductGalleryProps> = ({ images }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Reset index when images change
  useEffect(() => {
    setSelectedIdx(0);
    setIsWishlisted(false);
  }, [images]);

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-[460px] bg-gray-50 rounded-[32px] flex items-center justify-center border border-gray-200 text-gray-400 flex-col space-y-2">
        <ImageOff className="w-12 h-12" />
        <span className="text-sm font-bold">No images available</span>
      </div>
    );
  }

  const currentImage = images[selectedIdx];

  return (
    <div className="flex space-x-6 h-[520px]">
      {/* Thumbnails */}
      <div className="flex flex-col space-y-4 w-24 overflow-y-auto pr-2 hide-scrollbar">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedIdx(idx)}
            className={`flex-shrink-0 w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all bg-white relative ${
              selectedIdx === idx ? 'border-[#009999] shadow-md' : 'border-gray-100 opacity-60 hover:opacity-100'
            }`}
          >
            <GeminiImage src={img} alt={`Thumb ${idx}`} fill />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="flex-1 bg-white rounded-[40px] overflow-hidden border border-gray-200 group relative flex flex-col h-full shadow-sm">
        <button 
            onClick={(e) => {
                e.stopPropagation();
                setIsWishlisted(!isWishlisted);
            }}
            className="absolute top-6 right-6 p-3 bg-white/90 backdrop-blur-md rounded-full shadow-sm hover:bg-white hover:shadow-md transition-all active:scale-95 z-20 group/heart"
        >
            <Heart 
              className={`w-6 h-6 transition-all duration-300 ${isWishlisted ? 'fill-red-500 text-red-500 scale-110' : 'text-gray-400 group-hover/heart:text-red-500'}`} 
            />
        </button>

        <div className="w-full h-full flex items-center justify-center">
            <GeminiImage src={currentImage} alt="Product Main" fill className="w-full h-full" />
        </div>
      </div>
    </div>
  );
};

export default ProductGallery;