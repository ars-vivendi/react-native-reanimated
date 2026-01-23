'use strict';

/**
 * CSS-compatible easing functions for Animated.
 *
 * Only supports CSS animation timing functions:
 * - linear
 * - ease
 * - ease-in
 * - ease-out
 * - ease-in-out
 * - cubic-bezier(x1, y1, x2, y2)
 */

export type CSSEasingKeyword =
  | 'linear'
  | 'ease'
  | 'ease-in'
  | 'ease-out'
  | 'ease-in-out';

export interface CubicBezierParams {
  type: 'cubic-bezier';
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export type CSSEasingFunction = CSSEasingKeyword | CubicBezierParams;

/**
 * Animation configuration for withAnimation.
 */
export interface CSSAnimationConfig {
  /** Duration in milliseconds */
  duration: number;
  /** CSS easing function */
  easing?: CSSEasingFunction;
  /** Delay before animation starts (ms) */
  delay?: number;
  /** Callback when animation completes successfully */
  onComplete?: () => void;
  /** Callback when animation is cancelled */
  onCancel?: () => void;
}

/**
 * Default animation configuration.
 */
export const DEFAULT_ANIMATION_CONFIG: Required<
  Omit<CSSAnimationConfig, 'onComplete' | 'onCancel'>
> = {
  duration: 300,
  easing: 'ease',
  delay: 0,
};

/**
 * Pre-defined cubic-bezier values for CSS keywords.
 * https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function
 */
export const CSS_EASING_BEZIER: Record<
  CSSEasingKeyword,
  [number, number, number, number]
> = {
  linear: [0, 0, 1, 1],
  ease: [0.25, 0.1, 0.25, 1],
  'ease-in': [0.42, 0, 1, 1],
  'ease-out': [0, 0, 0.58, 1],
  'ease-in-out': [0.42, 0, 0.58, 1],
};

/**
 * Convert CSS easing to cubic-bezier parameters.
 */
export function easingToBezier(
  easing: CSSEasingFunction
): [number, number, number, number] {
  if (typeof easing === 'string') {
    return CSS_EASING_BEZIER[easing];
  }
  return [easing.x1, easing.y1, easing.x2, easing.y2];
}

/**
 * Helper to create a cubic-bezier config.
 */
export function cubicBezier(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): CubicBezierParams {
  return { type: 'cubic-bezier', x1, y1, x2, y2 };
}
