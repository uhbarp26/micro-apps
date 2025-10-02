import React from 'react';
import { clsx } from 'clsx';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive' | 'success';
  /** Button size */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Loading state */
  loading?: boolean;
  /** Icon only button */
  iconOnly?: boolean;
  /** Pill shaped button */
  pill?: boolean;
  /** Full width button */
  block?: boolean;
  /** Left icon */
  leftIcon?: React.ReactNode;
  /** Right icon */
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'md',
      loading = false,
      iconOnly = false,
      pill = false,
      block = false,
      leftIcon,
      rightIcon,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseClasses = [
      'inline-flex',
      'items-center',
      'justify-center',
      'font-medium',
      'text-center',
      'no-underline',
      'whitespace-nowrap',
      'border',
      'cursor-pointer',
      'select-none',
      'transition-all',
      'duration-150',
      'ease-out',
      'relative',
      'overflow-hidden',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-2',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
      'disabled:pointer-events-none',
    ];

    const sizeClasses = {
      sm: [
        'px-3',
        'py-1.5',
        'text-sm',
        'leading-5',
        'rounded-md',
        'min-h-8',
        iconOnly && 'p-1.5 min-w-8',
        !iconOnly && 'gap-1.5',
      ],
      md: [
        'px-4',
        'py-2',
        'text-base',
        'leading-6',
        'rounded-lg',
        'min-h-10',
        iconOnly && 'p-2 min-w-10',
        !iconOnly && 'gap-2',
      ],
      lg: [
        'px-6',
        'py-3',
        'text-lg',
        'leading-6',
        'rounded-lg',
        'min-h-12',
        iconOnly && 'p-3 min-w-12',
        !iconOnly && 'gap-2',
      ],
      xl: [
        'px-8',
        'py-4',
        'text-xl',
        'leading-6',
        'rounded-lg',
        'min-h-14',
        iconOnly && 'p-4 min-w-14',
        !iconOnly && 'gap-2',
      ],
    };

    const variantClasses = {
      primary: [
        'bg-primary-600',
        'text-white',
        'border-primary-600',
        'shadow-sm',
        'hover:bg-primary-700',
        'hover:border-primary-700',
        'hover:shadow-md',
        'hover:-translate-y-0.5',
        'active:bg-primary-800',
        'active:border-primary-800',
        'active:translate-y-0',
        'active:shadow-sm',
        'focus:ring-primary-500',
      ],
      secondary: [
        'bg-white',
        'text-gray-900',
        'border-gray-300',
        'shadow-sm',
        'hover:bg-gray-50',
        'hover:border-gray-400',
        'hover:shadow-md',
        'hover:-translate-y-0.5',
        'active:bg-gray-100',
        'active:border-gray-500',
        'active:translate-y-0',
        'active:shadow-sm',
        'focus:ring-gray-500',
      ],
      ghost: [
        'bg-transparent',
        'text-gray-900',
        'border-transparent',
        'shadow-none',
        'hover:bg-gray-100',
        'hover:text-primary-600',
        'active:bg-gray-200',
        'focus:ring-gray-500',
      ],
      outline: [
        'bg-transparent',
        'text-primary-600',
        'border-primary-600',
        'shadow-none',
        'hover:bg-primary-600',
        'hover:text-white',
        'hover:shadow-sm',
        'hover:-translate-y-0.5',
        'active:bg-primary-700',
        'active:border-primary-700',
        'active:translate-y-0',
        'focus:ring-primary-500',
      ],
      destructive: [
        'bg-error-600',
        'text-white',
        'border-error-600',
        'shadow-sm',
        'hover:bg-error-700',
        'hover:border-error-700',
        'hover:shadow-md',
        'hover:-translate-y-0.5',
        'active:bg-error-800',
        'active:border-error-800',
        'active:translate-y-0',
        'active:shadow-sm',
        'focus:ring-error-500',
      ],
      success: [
        'bg-success-600',
        'text-white',
        'border-success-600',
        'shadow-sm',
        'hover:bg-success-700',
        'hover:border-success-700',
        'hover:shadow-md',
        'hover:-translate-y-0.5',
        'active:bg-success-800',
        'active:border-success-800',
        'active:translate-y-0',
        'active:shadow-sm',
        'focus:ring-success-500',
      ],
    };

    const modifierClasses = {
      pill: pill && 'rounded-full',
      block: block && 'w-full',
      loading: loading && 'text-transparent',
    };

    const classes = clsx(
      baseClasses,
      sizeClasses[size],
      variantClasses[variant],
      modifierClasses.pill,
      modifierClasses.block,
      modifierClasses.loading,
      className
    );

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <Loader2 className="absolute inset-0 m-auto w-4 h-4 animate-spin" />
        )}
        {!loading && leftIcon && (
          <span className="flex-shrink-0">{leftIcon}</span>
        )}
        {!iconOnly && children}
        {!loading && rightIcon && (
          <span className="flex-shrink-0">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };