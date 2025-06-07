import React from 'react';

const InventoryIcon = ({ className = '', size = 24 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M20 7h-9" />
      <path d="M14 17H5" />
      <path d="M17 17V7" />
      <path d="M7 7v10" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  );
};

export default InventoryIcon; 