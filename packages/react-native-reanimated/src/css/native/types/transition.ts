'use strict';
/**
 * ============================================================================
 * FORK MODIFICATION: CSS Transition Types (Butter Version)
 * ============================================================================
 * 
 * Modified types to support butter's registerCSSTransition approach.
 * - NormalizedCSSTransitionPropertyNames: 'all' | string[] (was string[] | undefined)
 * - Added NormalizedCSSTransitionConfigUpdates for updateCSSTransition
 * ============================================================================
 */
import type { NormalizedCSSTimingFunction } from '../../easing';

export type NormalizedSingleCSSTransitionSettings = {
  duration: number;
  timingFunction: NormalizedCSSTimingFunction;
  delay: number;
  allowDiscrete: boolean;
};

// FORK: Butter uses 'all' | string[] instead of string[] | undefined
export type NormalizedCSSTransitionPropertyNames = 'all' | string[];

export type NormalizedCSSTransitionConfig = {
  properties: NormalizedCSSTransitionPropertyNames;
  settings: Record<string, NormalizedSingleCSSTransitionSettings>;
};

// FORK: Added for updateCSSTransition
export type NormalizedCSSTransitionConfigUpdates =
  Partial<NormalizedCSSTransitionConfig>;

// FORK: Alias for backward compatibility with existing reanimated code
// In butter, only NormalizedCSSTransitionConfig is used, but existing
// reanimated code may reference this type.
export type CSSTransitionConfig = NormalizedCSSTransitionConfig;
