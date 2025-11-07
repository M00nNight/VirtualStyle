import React from 'react';

const FlipkartIcon = ({ className }: { className?: string }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24"
        className={className}
        aria-label="Flipkart"
        role="img"
    >
        <defs>
            <linearGradient id="flipkartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#2874f0'}} />
            <stop offset="100%" style={{stopColor: '#1e5fc0'}} />
            </linearGradient>
        </defs>
        <path fill="url(#flipkartGradient)" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.82 13.59h-2.1v-1.92h-2.18v1.92H9.37V8.41h2.17v3.26h2.1V8.41h2.18v7.18z" />
        <path fill="#ffc200" d="M9.37 8.41h2.17v3.26h2.1V8.41h2.18L12 4.66z" />
    </svg>
);

export default FlipkartIcon;
