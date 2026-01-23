'use strict';

import { SHOULD_BE_USE_WEB } from '../common';
import type { CSSEasingFunction } from '../context/types';
import { ReanimatedModule } from '../ReanimatedModule';
import type { AnimationConfig, NormalizedAnimationConfig } from './types';

// Global type declaration for UI thread animation config
declare global {
  // eslint-disable-next-line no-var
  var _reanimatedAnimationConfig: NormalizedAnimationConfig | null;
}

// Import runOnUISync - only used on native (guarded by SHOULD_BE_USE_WEB checks)
// On web, this import may be tree-shaken or the call is simply never executed
let runOnUISync: ((fn: () => void) => void) | undefined;
if (!SHOULD_BE_USE_WEB) {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  runOnUISync = require('react-native-worklets').runOnUISync;
}

/**
 * Current animation config for the frame.
 * This is also stored on the native side via beginAnimationFrame().
 */
let currentAnimationConfig: AnimationConfig | null = null;

/**
 * Version counter to handle nested/overlapping withAnimation calls.
 */
let configVersion = 0;

/**
 * Normalize easing function to string for native serialization.
 */
function normalizeEasing(easing: CSSEasingFunction | undefined): string {
  if (!easing) {
    return 'ease';
  }
  if (typeof easing === 'string') {
    return easing;
  }
  // cubic-bezier array
  if (Array.isArray(easing)) {
    return `cubic-bezier(${easing.join(',')})`;
  }
  return 'ease';
}

/**
 * Normalize the animation config for native side.
 */
function normalizeConfig(config: AnimationConfig): NormalizedAnimationConfig {
  return {
    duration: config.duration,
    easing: normalizeEasing(config.easing),
    delay: config.delay ?? 0,
  };
}

/**
 * Execute a callback with animation config applied to all style changes.
 * 
 * All Animated.View, Animated.Text, etc. components that update their style
 * during this callback will animate with the given configuration.
 * 
 * @example
 * ```tsx
 * withAnimation({ duration: 300, easing: 'ease-out' }, () => {
 *   setExpanded(!expanded);
 * });
 * ```
 * 
 * @param config - Animation configuration (duration, easing, delay)
 * @param callback - Function that triggers state changes
 * @returns The return value of the callback
 */
export function withAnimation<T>(
  config: AnimationConfig,
  callback: () => T
): T {
  const thisVersion = ++configVersion;
  currentAnimationConfig = config;
  
  // Normalized config for both native and UI thread
  const normalizedConfig = normalizeConfig(config);
  
  // Tell native side to start animation frame with this config (for CSS transitions)
  ReanimatedModule.beginAnimationFrame(normalizedConfig);
  
  // Also set on UI thread for layout animations (worklets) - native only
  if (runOnUISync) {
    runOnUISync(() => {
      'worklet';
      global._reanimatedAnimationConfig = normalizedConfig;
    });
  }
  
  try {
    // Execute callback synchronously - this triggers React re-renders
    return callback();
  } finally {
    // Clear config in microtask (after all synchronous setViewStyle calls complete)
    queueMicrotask(() => {
      if (configVersion === thisVersion) {
        currentAnimationConfig = null;
        ReanimatedModule.endAnimationFrame();
        
        // Clear UI thread config - native only
        if (runOnUISync) {
          runOnUISync(() => {
            'worklet';
            global._reanimatedAnimationConfig = null;
          });
        }
      }
    });
  }
}

/**
 * Get the current animation config (if inside a withAnimation callback).
 * This is primarily for internal use by Reanimated primitives.
 * 
 * @returns Current animation config or null if not in an animation frame
 */
export function getCurrentAnimationConfig(): AnimationConfig | null {
  return currentAnimationConfig;
}
