import React, { useState } from 'react';
import './BlurText.css';

const BlurText = ({ text, blur = true, className = '', delay = 50 }) => {
  const [isBlurred, setIsBlurred] = useState(blur);
  
  return (
    <div
      className={`blur-text-container ${className}`}
      onMouseEnter={() => setIsBlurred(false)}
      onMouseLeave={() => setIsBlurred(blur)}
    >
      {text.split('').map((char, index) => (
        <span
          key={index}
          className="blur-text-char"
          style={{
            filter: isBlurred ? 'blur(8px)' : 'blur(0px)',
            transitionDelay: `${index * delay}ms`,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </div>
  );
};

export default BlurText;