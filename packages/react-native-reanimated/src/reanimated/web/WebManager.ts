'use strict';

import type { NormalizedAnimationConfig } from '../types';

/**
 * Web-side animation manager for Animated.
 * 
 * On web, we use native CSS transitions. This manager tracks the current
 * global animation config and applies it as inline CSS transition properties.
 */
class WebManagerClass {
  private currentConfig: NormalizedAnimationConfig | null = null;
  private configVersion = 0;
  
  // Track active transition listeners to prevent memory leaks
  private activeTransitionListeners = new WeakMap<HTMLElement, () => void>();

  /**
   * Begin an animation frame with the given config.
   * All subsequent style changes will animate with this config.
   */
  beginAnimationFrame(config: NormalizedAnimationConfig): void {
    this.configVersion++;
    this.currentConfig = config;
  }

  /**
   * End the current animation frame.
   */
  endAnimationFrame(): void {
    this.currentConfig = null;
  }

  /**
   * Get the current animation config.
   */
  getConfig(): NormalizedAnimationConfig | null {
    return this.currentConfig;
  }

  /**
   * Build CSS transition string from the current config.
   * Returns empty string if no animation is active.
   */
  buildCSSTransition(properties: string[] | 'all' = 'all'): string {
    const config = this.currentConfig;
    if (!config) {
      return '';
    }

    const duration = `${config.duration}ms`;
    const easing = config.easing || 'ease';
    const delay = config.delay ? `${config.delay}ms` : '0ms';

    if (properties === 'all') {
      return `all ${duration} ${easing} ${delay}`;
    }

    // Build transition string for each property
    return properties
      .map(prop => `${prop} ${duration} ${easing} ${delay}`)
      .join(', ');
  }

  /**
   * Apply CSS transition to a DOM element.
   * Should be called during style update on web.
   * Uses transitionend event for proper cleanup instead of setTimeout.
   */
  applyTransitionToElement(
    element: HTMLElement,
    animatableProps: string[] | 'all' = 'all'
  ): void {
    const transitionValue = this.buildCSSTransition(animatableProps);
    
    if (transitionValue) {
      // Remove any existing listener before adding a new one
      const existingListener = this.activeTransitionListeners.get(element);
      if (existingListener) {
        element.removeEventListener('transitionend', existingListener);
      }
      
      element.style.transition = transitionValue;
      
      // Create cleanup listener
      const cleanupListener = () => {
        // Only clear if no new animation has started
        if (!this.currentConfig) {
          element.style.transition = '';
        }
        // Clean up the listener reference
        element.removeEventListener('transitionend', cleanupListener);
        this.activeTransitionListeners.delete(element);
      };
      
      // Track the listener for cleanup
      this.activeTransitionListeners.set(element, cleanupListener);
      
      // Use { once: false } because we may have multiple properties transitioning
      // We'll manually remove it after the first one completes
      element.addEventListener('transitionend', cleanupListener, { once: true });
    }
  }

  /**
   * Clear CSS transition from a DOM element.
   */
  clearTransitionFromElement(element: HTMLElement): void {
    element.style.transition = '';
  }
}

// Singleton instance
export const WebManager = new WebManagerClass();
