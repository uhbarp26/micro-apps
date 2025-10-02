import React from 'react';
import { clsx } from 'clsx';
import { AlertCircle } from 'lucide-react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Input variant */
  variant?: 'default' | 'error' | 'success';
  /** Input size */
  size?: 'sm' | 'md' | 'lg';
  /** Label text */
  label?: string;
  /** Helper text */
  helperText?: string;
  /** Error message */
  error?: string;
  /** Left icon */
  leftIcon?: React.ReactNode;
  /** Right icon */
  rightIcon?: React.ReactNode;
  /** Whether the input is required */
  required?: boolean;
  /** Container className */
  containerClassName?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant = 'default',
      size = 'md',
      label,
      helperText,
      error,
      leftIcon,
      rightIcon,
      required,
      containerClassName,
      disabled,
      ...props
    },
    ref
  ) => {
    const hasError = Boolean(error);
    const finalVariant = hasError ? 'error' : variant;

    const baseClasses = [
      'w-full',
      'border',
      'rounded-lg',
      'transition-colors',
      'duration-200',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-0',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
      'disabled:bg-gray-50',
    ];

    const sizeClasses = {
      sm: [
        'px-3',
        'py-2',
        'text-sm',
        leftIcon && 'pl-10',
        rightIcon && 'pr-10',
      ],
      md: [
        'px-4',
        'py-2.5',
        'text-base',
        leftIcon && 'pl-11',
        rightIcon && 'pr-11',
      ],
      lg: [
        'px-4',
        'py-3',
        'text-lg',
        leftIcon && 'pl-12',
        rightIcon && 'pr-12',
      ],
    };

    const variantClasses = {
      default: [
        'border-gray-300',
        'bg-white',
        'text-gray-900',
        'placeholder-gray-500',
        'focus:border-primary-500',
        'focus:ring-primary-500',
      ],
      error: [
        'border-error-300',
        'bg-white',
        'text-gray-900',
        'placeholder-gray-500',
        'focus:border-error-500',
        'focus:ring-error-500',
      ],
      success: [
        'border-success-300',
        'bg-white',
        'text-gray-900',
        'placeholder-gray-500',
        'focus:border-success-500',
        'focus:ring-success-500',
      ],
    };

    const iconSizeClasses = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6',
    };

    const iconPositionClasses = {
      sm: {
        left: 'left-3',
        right: 'right-3',
      },
      md: {
        left: 'left-3',
        right: 'right-3',
      },
      lg: {
        left: 'left-3',
        right: 'right-3',
      },
    };

    const inputClasses = clsx(
      baseClasses,
      sizeClasses[size],
      variantClasses[finalVariant],
      className
    );

    return (
      <div className={clsx('relative', containerClassName)}>
        {/* Label */}
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {label}
            {required && <span className="text-error-500 ml-1">*</span>}
          </label>
        )}

        {/* Input Container */}
        <div className="relative">
          {/* Left Icon */}
          {leftIcon && (
            <div className={clsx(
              'absolute top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none',
              iconPositionClasses[size].left
            )}>
              <div className={iconSizeClasses[size]}>
                {leftIcon}
              </div>
            </div>
          )}

          {/* Input */}
          <input
            ref={ref}
            className={inputClasses}
            disabled={disabled}
            {...props}
          />

          {/* Right Icon */}
          {(rightIcon || hasError) && (
            <div className={clsx(
              'absolute top-1/2 transform -translate-y-1/2 pointer-events-none',
              iconPositionClasses[size].right
            )}>
              <div className={clsx(
                iconSizeClasses[size],
                hasError ? 'text-error-500' : 'text-gray-400'
              )}>
                {hasError ? <AlertCircle /> : rightIcon}
              </div>
            </div>
          )}
        </div>

        {/* Helper Text or Error */}
        {(helperText || error) && (
          <p className={clsx(
            'mt-2 text-sm',
            hasError ? 'text-error-600' : 'text-gray-500'
          )}>
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };