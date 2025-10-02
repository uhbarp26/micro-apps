import React from 'react';
import { clsx } from 'clsx';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Badge variant */
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'neutral';
  /** Badge size */
  size?: 'sm' | 'md' | 'lg';
  /** Whether the badge should be solid or outlined */
  solid?: boolean;
  /** Left icon */
  leftIcon?: React.ReactNode;
  /** Right icon */
  rightIcon?: React.ReactNode;
  /** Whether the badge is removable */
  removable?: boolean;
  /** Callback when remove is clicked */
  onRemove?: () => void;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'md',
      solid = false,
      leftIcon,
      rightIcon,
      removable = false,
      onRemove,
      ...props
    },
    ref
  ) => {
    const baseClasses = [
      'ds-badge',
      'inline-flex',
      'items-center',
      'gap-1',
      'font-medium',
      'leading-none',
      'uppercase',
      'tracking-wide',
      'rounded-full',
      'border',
      'whitespace-nowrap',
      'transition-all',
      'duration-150',
    ];

    const sizeClasses = {
      sm: ['px-1.5', 'py-0.5', 'text-xs'],
      md: ['px-2', 'py-1', 'text-xs'],
      lg: ['px-3', 'py-1.5', 'text-sm'],
    };

    const variantClasses = {
      primary: solid
        ? ['bg-primary-600', 'text-white', 'border-primary-600']
        : ['bg-primary-100', 'text-primary-800', 'border-primary-200'],
      secondary: solid
        ? ['bg-gray-600', 'text-white', 'border-gray-600']
        : ['bg-gray-100', 'text-gray-800', 'border-gray-200'],
      success: solid
        ? ['bg-success-600', 'text-white', 'border-success-600']
        : ['bg-success-100', 'text-success-800', 'border-success-200'],
      warning: solid
        ? ['bg-warning-600', 'text-white', 'border-warning-600']
        : ['bg-warning-100', 'text-warning-800', 'border-warning-200'],
      error: solid
        ? ['bg-error-600', 'text-white', 'border-error-600']
        : ['bg-error-100', 'text-error-800', 'border-error-200'],
      neutral: solid
        ? ['bg-gray-500', 'text-white', 'border-gray-500']
        : ['bg-gray-100', 'text-gray-700', 'border-gray-300'],
    };

    const classes = clsx(
      baseClasses,
      sizeClasses[size],
      variantClasses[variant],
      className
    );

    return (
      <span ref={ref} className={classes} {...props}>
        {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
        {children}
        {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
        {removable && (
          <button
            type="button"
            onClick={onRemove}
            className="flex-shrink-0 ml-1 hover:bg-black/10 rounded-full p-0.5 transition-colors"
            aria-label="Remove badge"
          >
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };