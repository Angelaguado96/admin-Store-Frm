import React from 'react';

const Card = ({ 
  children, 
  title,
  subtitle,
  footer,
  className = '',
  padding = true
}) => {
  return (
    <div className={`bg-white rounded-lg shadow-md ${className}`}>
      {(title || subtitle) && (
        <div className="border-b border-gray-200 p-4">
          {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
          {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
        </div>
      )}
      
      <div className={padding ? 'p-4' : ''}>
        {children}
      </div>
      
      {footer && (
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card; 