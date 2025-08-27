import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExclamationTriangle, faRedo } from '@fortawesome/free-solid-svg-icons';

const ErrorMessage = ({ 
  message = 'Something went wrong', 
  onRetry = null, 
  className = '',
  showIcon = true 
}) => {
  return (
    <div className={`bg-red-50 border border-red-200 rounded-lg p-6 text-center ${className}`}>
      {showIcon && (
        <FontAwesomeIcon 
          icon={faExclamationTriangle} 
          className="text-red-500 text-3xl mb-3" 
        />
      )}
      <p className="text-red-700 font-medium mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 inline-flex items-center gap-2"
        >
          <FontAwesomeIcon icon={faRedo} />
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
