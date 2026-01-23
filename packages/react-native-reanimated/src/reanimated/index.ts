'use strict';

// Main API
export { withAnimation, getCurrentAnimationConfig } from './withAnimation';
export { Animated } from './Animated';
export { createAnimatedComponent } from './component';
export { TransitionsManager } from './TransitionsManager';

// Types
export * from './types';

// Re-export primitive types for convenience
export type {
  AnimatedViewProps,
  AnimatedTextProps,
  AnimatedImageProps,
  AnimatedScrollViewProps,
  AnimatedFlatListProps,
} from './Animated';
