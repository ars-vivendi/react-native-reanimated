'use strict';

/**
 * Animation Configuration Types
 */

import type { StyleProp, ViewStyle, TextStyle, ImageStyle } from 'react-native';
import type { EntryExitAnimationFunction } from '../commonTypes';
import type { CSSEasingFunction } from '../context/types';
import type { BaseAnimationBuilder, Keyframe } from '../layoutReanimation';
import type { LayoutAnimationStaticContext } from '../createAnimatedComponent/commonTypes';

/**
 * Type for entering/exiting layout animations.
 * Supports entering/exiting prop type.
 */
export type EntryOrExitLayoutType = (
  | BaseAnimationBuilder
  | typeof BaseAnimationBuilder
  | EntryExitAnimationFunction
  | Keyframe
) &
  LayoutAnimationStaticContext;

/**
 * Configuration for a single animation frame.
 * This is what gets passed to the native side via beginAnimationFrame().
 */
export interface AnimationConfig {
  /** Animation duration in milliseconds */
  duration: number;
  /** CSS easing function (keyword or cubic-bezier) */
  easing?: CSSEasingFunction;
  /** Delay before animation starts in milliseconds */
  delay?: number;
}

/**
 * Normalized config sent to native (all fields required).
 */
export interface NormalizedAnimationConfig {
  duration: number;
  easing: string; // Serialized easing function
  delay: number;
}

/**
 * Props for Animated primitives (View, Text, Image, etc.)
 */
export interface AnimatedPrimitiveProps {
  /** 
   * Which properties to animate. 
   * Default: 'all' - animate all changed properties.
   * Can specify specific properties: ['opacity', 'transform', 'backgroundColor']
   */
  animatableProps?: string[] | 'all';
  
  /** Entering animation (when view mounts). Supports entering prop. */
  entering?: EntryOrExitLayoutType;
  
  /** Exiting animation (when view unmounts). Supports exiting prop. */
  exiting?: EntryOrExitLayoutType;
}

/**
 * Style type for Animated components - standard RN styles.
 * Animates standard RN properties, no special syntax needed.
 */
export type AnimatedStyle = ViewStyle | TextStyle | ImageStyle;

/**
 * Props type helper for Animated components.
 * Combines original component props with animation-specific props.
 */
export type AnimatedProps<P> = Omit<P, 'style'> & {
  style?: StyleProp<AnimatedStyle>;
} & Partial<AnimatedPrimitiveProps>;

