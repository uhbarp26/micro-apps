import { clsx, type ClassValue } from 'clsx';

/**
 * Utility function to merge Tailwind CSS classes
 * This is a simple wrapper around clsx for consistent usage
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}