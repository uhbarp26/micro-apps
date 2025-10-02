import React from 'react';
import { clsx } from 'clsx';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card variant */
  variant?: 'default' | 'elevated' | 'outlined';
  /** Padding size */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  /** Whether the card is hoverable */
  hoverable?: boolean;
  /** Whether the card is clickable */
  clickable?: boolean;
}

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Whether to add bottom border */
  bordered?: boolean;
}

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Whether to add top border */
  bordered?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      className,
      variant = 'default',
      padding = 'md',
      hoverable = false,
      clickable = false,
      ...props
    },
    ref
  ) => {
    const baseClasses = [
      'bg-white',
      'rounded-lg',
      'transition-all',
      'duration-200',
    ];

    const variantClasses = {
      default: ['shadow-sm', 'border', 'border-gray-200'],
      elevated: ['shadow-lg'],
      outlined: ['border-2', 'border-gray-200'],
    };

    const paddingClasses = {
      none: '',
      sm: 'p-3',
      md: 'p-4',
      lg: 'p-6',
      xl: 'p-8',
    };

    const interactionClasses = {
      hoverable: hoverable && 'hover:shadow-md',
      clickable: clickable && 'cursor-pointer hover:shadow-md',
    };

    const classes = clsx(
      baseClasses,
      variantClasses[variant],
      paddingClasses[padding],
      interactionClasses.hoverable,
      interactionClasses.clickable,
      className
    );

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ children, className, bordered = true, ...props }, ref) => {
    const classes = clsx(
      'flex flex-col space-y-1.5',
      bordered && 'pb-4 border-b border-gray-200',
      className
    );

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ children, className, ...props }, ref) => {
    const classes = clsx('pt-4', className);

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ children, className, bordered = true, ...props }, ref) => {
    const classes = clsx(
      'flex items-center',
      bordered && 'pt-4 border-t border-gray-200',
      className
    );

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
CardHeader.displayName = 'CardHeader';
CardContent.displayName = 'CardContent';
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardContent, CardFooter };