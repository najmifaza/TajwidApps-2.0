import React from 'react';

const Button = ({ children, onClick, className = '', variant = 'primary' }) => {
  const baseStyles = 'px-6 py-2.5 rounded-full font-semibold transition-all duration-300';
  
  const variants = {
    primary: 'bg-green-600 text-white hover:bg-green-700 shadow-md',
    secondary: 'bg-transparent text-green-600 border border-green-600 hover:bg-green-50',
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
