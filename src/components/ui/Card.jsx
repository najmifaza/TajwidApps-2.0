import React from 'react';

const Card = ({ children, className = '' }) => {
  return (
    <div
      className={`bg-white shadow-lg rounded-xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
