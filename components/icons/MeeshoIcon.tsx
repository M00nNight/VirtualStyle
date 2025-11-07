import React from 'react';

const MeeshoIcon = ({ className }: { className?: string }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24"
        className={className}
        aria-label="Meesho"
        role="img"
    >
        <defs>
            <linearGradient id="meeshoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#f43397'}} />
                <stop offset="100%" style={{stopColor: '#9d257e'}} />
            </linearGradient>
        </defs>
        <path fill="url(#meeshoGradient)" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
        <path fill="#ffffff" d="M12 6.38c-2.4 0-4.35 1.95-4.35 4.35s1.95 4.35 4.35 4.35c1.17 0 2.23-.47 3-1.23v.93h1.72V10.1c0-2.05-1.67-3.72-3.72-3.72zm0 6.98c-1.45 0-2.63-1.18-2.63-2.63s1.18-2.63 2.63-2.63 2.63 1.18 2.63 2.63-1.18 2.63-2.63 2.63z"/>
    </svg>
);

export default MeeshoIcon;
