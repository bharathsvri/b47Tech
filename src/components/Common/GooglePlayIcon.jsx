import React from 'react';

export default function GooglePlayIcon({ size = 20, className = "" }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.609 1.814L13.793 12 3.61 22.186c-.37-.367-.61-.9-.61-1.493V3.307c0-.593.24-1.126.61-1.493z" fill="#00C1A6"/>
      <path d="M17.18 8.613L4.852 1.488c-.443-.257-.96-.34-1.243-.174L13.793 12l3.387-3.387z" fill="#00E676"/>
      <path d="M17.18 15.387L13.793 12 3.61 22.686c.282.166.8.083 1.243-.174l12.327-7.125z" fill="#FF334B"/>
      <path d="M21.26 10.963l-4.08-2.35-3.387 3.387 3.387 3.387 4.08-2.35c.987-.57.987-1.504 0-2.074z" fill="#FFD400"/>
    </svg>
  );
}
