import React from 'react';
import { cn } from '../../utils/cn';

interface GradeBadgeProps {
  grade: 'A' | 'B' | 'C' | 'D';
  className?: string;
}

export const GradeBadge: React.FC<GradeBadgeProps> = ({ grade, className }) => {
  const variants = {
    A: 'bg-gradient-to-r from-green-500 to-green-600 text-white',
    B: 'bg-gradient-to-r from-blue-500 to-blue-600 text-white',
    C: 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white',
    D: 'bg-gradient-to-r from-red-500 to-red-600 text-white'
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-1 rounded-sm text-xs font-semibold',
        variants[grade],
        className
      )}
    >
      Grade {grade}
    </span>
  );
};