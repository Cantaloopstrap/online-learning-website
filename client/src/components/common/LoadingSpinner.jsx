import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

const LoadingSpinner = ({ size = 'lg', color = 'primary-600', className = '' }) => {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-4xl'
  };

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <FontAwesomeIcon 
        icon={faSpinner} 
        spin 
        className={`text-${color} ${sizeClasses[size]}`}
      />
    </div>
  );
};

export default LoadingSpinner;
