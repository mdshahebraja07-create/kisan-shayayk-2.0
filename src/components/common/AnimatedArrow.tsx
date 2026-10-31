import React from 'react';
import { ArrowRight, ArrowLeft, ArrowDown, ArrowUp, ArrowUpRight, ChevronRight } from 'lucide-react';

export type ArrowDirection = 'right' | 'left' | 'down' | 'up' | 'up-right' | 'chevron-right';

interface AnimatedArrowProps {
  direction?: ArrowDirection;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'glide' | 'subtle' | 'pulse' | 'beacon';
  className?: string;
  glow?: boolean;
}

const SIZE_MAP = {
  xs: 'w-3 h-3',
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

/**
 * AnimatedArrow Component
 * Provides fluid, organic directional movement showing the user where arrows are pointing/going,
 * enhancing navigation clarity, quick prompts, and action buttons.
 */
export const AnimatedArrow: React.FC<AnimatedArrowProps> = ({
  direction = 'right',
  size = 'sm',
  variant = 'glide',
  className = '',
  glow = false,
}) => {
  const sizeClass = SIZE_MAP[size] || SIZE_MAP.sm;

  let animClass = '';
  if (variant === 'glide') {
    if (direction === 'right' || direction === 'chevron-right') {
      animClass = 'animate-arrow-glide-right';
    } else if (direction === 'down') {
      animClass = 'animate-arrow-glide-down';
    } else if (direction === 'up-right') {
      animClass = 'animate-arrow-glide-up-right';
    } else {
      animClass = 'animate-pulse';
    }
  } else if (variant === 'pulse') {
    animClass = 'animate-pulse';
  }

  const renderIcon = () => {
    switch (direction) {
      case 'left':
        return <ArrowLeft className={`${sizeClass} ${animClass}`} />;
      case 'down':
        return <ArrowDown className={`${sizeClass} ${animClass}`} />;
      case 'up':
        return <ArrowUp className={`${sizeClass} ${animClass}`} />;
      case 'up-right':
        return <ArrowUpRight className={`${sizeClass} ${animClass}`} />;
      case 'chevron-right':
        return <ChevronRight className={`${sizeClass} ${animClass}`} />;
      case 'right':
      default:
        return <ArrowRight className={`${sizeClass} ${animClass}`} />;
    }
  };

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 transition-transform ${
        glow ? 'drop-shadow-[0_0_6px_rgba(16,185,129,0.5)]' : ''
      } ${className}`}
      aria-hidden="true"
    >
      {renderIcon()}
    </span>
  );
};
