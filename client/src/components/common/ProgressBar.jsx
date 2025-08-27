import React from 'react';
import { getProgressColor } from '../../utils/helpers';

const ProgressBar = ({ 
  percentage = 0, 
  showLabel = true, 
  size = 'md', 
  className = '',
  animated = false 
}) => {
  const sizes = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
    xl: 'h-6'
  };

  const progressColor = getProgressColor(percentage);
  const width = Math.min(Math.max(percentage, 0), 100);

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm font-semibold text-gray-900">{percentage}%</span>
        </div>
      )}
      
      <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${sizes[size]}`}>
        <div 
          className={`${progressColor} ${sizes[size]} rounded-full transition-all duration-300 ease-out ${
            animated ? 'animate-pulse' : ''
          }`}
          style={{ width: `${width}%` }}
        />
      </div>
      
      {percentage === 100 && (
        <div className="mt-2 text-center">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            ✓ Completed
          </span>
        </div>
      )}
    </div>
  );
};

export default ProgressBar;
