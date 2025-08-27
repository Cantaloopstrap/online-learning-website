import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  icon = null,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  fullWidth = false,
  onClick = () => {},
  className = '',
  type = 'button',
  rounded = 'lg',
  glow = false,
  pulse = false,
  ...props
}) => {
  const baseClasses = 'relative inline-flex items-center justify-center font-semibold transition-all duration-300 transform focus:outline-none focus:ring-4 focus:ring-offset-2 overflow-hidden';
  
  const roundedVariants = {
    sm: 'rounded',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full',
  };
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white shadow-lg hover:shadow-xl focus:ring-primary-500 border-0',
    secondary: 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white shadow-lg hover:shadow-xl focus:ring-gray-500 border-0',
    outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500 bg-transparent backdrop-blur-sm',
    outlineWhite: 'border-2 border-white text-white hover:bg-white hover:text-primary-600 focus:ring-white bg-transparent backdrop-blur-sm',
    danger: 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-lg hover:shadow-xl focus:ring-red-500 border-0',
    success: 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg hover:shadow-xl focus:ring-green-500 border-0',
    ghost: 'text-gray-700 hover:text-primary-600 hover:bg-gray-100 focus:ring-gray-400 border-0 bg-transparent',
    glass: 'bg-white bg-opacity-20 backdrop-blur-md text-white border border-white border-opacity-30 hover:bg-opacity-30 focus:ring-white shadow-lg',
    neon: 'bg-primary-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.7)] focus:ring-primary-500 border-0',
  };

  const sizes = {
    xs: 'px-3 py-1.5 text-xs',
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
    xl: 'px-8 py-4 text-xl',
  };

  const isDisabled = disabled || loading;
  
  const buttonClasses = [
    baseClasses,
    variants[variant],
    sizes[size],
    roundedVariants[rounded],
    fullWidth ? 'w-full' : '',
    isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:-translate-y-0.5 active:translate-y-0',
    glow && !isDisabled ? 'animate-pulse-slow' : '',
    pulse && !loading ? 'hover:animate-pulse' : '',
    className
  ].filter(Boolean).join(' ');

  const iconSizes = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
    xl: 'w-6 h-6',
  };

  const renderIcon = () => {
    const iconClass = iconSizes[size] || iconSizes.md;
    if (loading) {
      return <FontAwesomeIcon icon={faSpinner} spin className={iconClass} />;
    }
    if (icon) {
      return <FontAwesomeIcon icon={icon} className={`${iconClass} transition-transform group-hover:scale-110`} />;
    }
    return null;
  };

  return (
    <button
      type={type}
      className={`group ${buttonClasses}`}
      onClick={isDisabled ? undefined : onClick}
      disabled={isDisabled}
      {...props}
    >
      {/* Ripple effect for primary/secondary/danger/success variants */}
      {['primary', 'secondary', 'danger', 'success', 'neon'].includes(variant) && !isDisabled && (
        <span className="absolute inset-0 overflow-hidden rounded-inherit">
          <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
        </span>
      )}
      
      {/* Content wrapper */}
      <span className="relative flex items-center justify-center">
        {iconPosition === 'left' && renderIcon() && (
          <span className={children ? 'mr-2' : ''}>{renderIcon()}</span>
        )}
        
        {children && <span className="relative">{children}</span>}
        
        {iconPosition === 'right' && renderIcon() && (
          <span className={children ? 'ml-2' : ''}>{renderIcon()}</span>
        )}
      </span>
      
      {/* Gradient overlay for glass effect */}
      {variant === 'glass' && (
        <span className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/10 pointer-events-none" />
      )}
    </button>
  );
};

// Button Group Component
export const ButtonGroup = ({ children, className = '' }) => {
  return (
    <div className={`inline-flex rounded-lg shadow-sm ${className}`} role="group">
      {React.Children.map(children, (child, index) => {
        if (React.isValidElement(child)) {
          const isFirst = index === 0;
          const isLast = index === React.Children.count(children) - 1;
          const childClassName = `${child.props.className || ''} ${
            !isFirst ? '-ml-px' : ''
          } ${
            isFirst ? 'rounded-r-none' : isLast ? 'rounded-l-none' : 'rounded-none'
          }`;
          return React.cloneElement(child, { className: childClassName });
        }
        return child;
      })}
    </div>
  );
};

export default Button;
