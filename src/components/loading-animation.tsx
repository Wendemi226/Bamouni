'use client';

import { useEffect, useState } from 'react';

const LoadingAnimation = () => {
  const text = 'La lutte continue';
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(false), text.length * 100 + 500);
    return () => clearTimeout(timer);
  }, [text.length]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="sr-only">{text}</h1>
        <div aria-hidden="true" className="font-headline text-4xl md:text-6xl text-primary font-bold tracking-wider">
          {text.split('').map((char, index) => (
            <span
              key={index}
              className="opacity-0 animate-letter-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingAnimation;
