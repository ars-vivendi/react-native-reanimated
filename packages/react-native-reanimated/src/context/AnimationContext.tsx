'use strict';

import { createContext, useContext } from 'react';
import type { CSSAnimationConfig } from './types';

/**
 * Context value for the current animation configuration.
 * null means no animation is active (changes are immediate).
 */
export type AnimationContextValue = CSSAnimationConfig | null;

/**
 * React Context for global animation configuration.
 * When inside a withAnimation block, this provides the animation config.
 */
export const AnimationContext = createContext<AnimationContextValue>(null);

/**
 * Hook to access the current animation context.
 * Returns null if not inside a withAnimation block.
 */
export function useAnimationContext(): AnimationContextValue {
  return useContext(AnimationContext);
}

/**
 * Hook to check if currently inside an animation context.
 */
export function useIsAnimating(): boolean {
  const context = useAnimationContext();
  return context !== null;
}
