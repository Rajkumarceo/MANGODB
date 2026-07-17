import React from 'react';

export const Heading: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({ children, className = '', ...props }) => (
  <h1 className={`text-4xl md:text-6xl font-bold tracking-tight text-white ${className}`} {...props}>
    {children}
  </h1>
);

export const Subheading: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({ children, className = '', ...props }) => (
  <h2 className={`text-xl md:text-2xl font-medium tracking-wide text-titan-gold ${className}`} {...props}>
    {children}
  </h2>
);

export const Text: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({ children, className = '', ...props }) => (
  <p className={`text-base md:text-lg text-gray-300 font-light leading-relaxed ${className}`} {...props}>
    {children}
  </p>
);
