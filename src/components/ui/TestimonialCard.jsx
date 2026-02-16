import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialCard = ({ name, role, text, stars = 5 }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-full flex flex-col">
      <div className="flex-grow">
        <div className="flex items-center mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={20}
              className={i < stars ? 'text-yellow-400' : 'text-gray-300'}
              fill={i < stars ? 'currentColor' : 'none'}
            />
          ))}
        </div>
        <div className="relative">
          <Quote size={24} className="absolute -top-2 -left-4 text-gray-200" />
          <p className="text-gray-600 italic relative z-10">{text}</p>
          <Quote size={24} className="absolute -bottom-2 -right-4 text-gray-200 transform scale-x-[-1]" />
        </div>
      </div>
      <div className="mt-4">
        <h3 className="font-bold text-lg text-gray-800">{name}</h3>
        <p className="text-sm text-gray-500">{role}</p>
      </div>
    </div>
  );
};

export default TestimonialCard;
