'use strict';

import type { ShadowNodeWrapper } from '../commonTypes';
import {
  registerCSSTransition,
  unregisterCSSTransition,
} from '../css/native/proxy';
import type { NormalizedCSSTransitionConfig, NormalizedSingleCSSTransitionSettings } from '../css/native/types';

/**
 * Reanimated's simplified transition manager.
 * 
 * Unlike CSS animations CSSTransitionsManager which updates config per-frame,
 * this manager uses Option C: registers once at mount with default config,
 * and the native side reads global config from ReanimatedAnimationManager.
 */
export class TransitionsManager {
  private readonly viewTag: number;
  private readonly shadowNodeWrapper: ShadowNodeWrapper;
  private readonly animatableProps: string[] | 'all';
  private isRegistered = false;

  /**
   * Default settings for instant transitions.
   * This is the fallback when no global animation config is set.
   */
  private static readonly DEFAULT_SETTINGS: NormalizedSingleCSSTransitionSettings = {
    duration: 0,
    timingFunction: 'linear',
    delay: 0,
    allowDiscrete: true,
  };

  constructor(
    shadowNodeWrapper: ShadowNodeWrapper,
    viewTag: number,
    animatableProps: string[] | 'all' = 'all'
  ) {
    this.shadowNodeWrapper = shadowNodeWrapper;
    this.viewTag = viewTag;
    this.animatableProps = animatableProps;
  }

  /**
   * Build the transition config based on animatableProps.
   */
  private buildConfig(): NormalizedCSSTransitionConfig {
    if (this.animatableProps === 'all') {
      // undefined means "all properties" in reanimated's type system
      return {
        properties: undefined,
        settings: {
          all: TransitionsManager.DEFAULT_SETTINGS,
        },
      };
    }

    // Build settings for each specified property
    const settings: Record<string, NormalizedSingleCSSTransitionSettings> = {};
    for (const prop of this.animatableProps) {
      settings[prop] = TransitionsManager.DEFAULT_SETTINGS;
    }

    return {
      properties: this.animatableProps,
      settings,
    };
  }

  /**
   * Register the view for CSS transitions.
   * Called at componentDidMount.
   */
  attach(): void {
    if (!this.isRegistered) {
      const config = this.buildConfig();
      registerCSSTransition(
        this.shadowNodeWrapper,
        config
      );
      this.isRegistered = true;
    }
  }

  /**
   * Unregister the view from CSS transitions.
   * Called at componentWillUnmount.
   */
  detach(): void {
    if (this.isRegistered) {
      unregisterCSSTransition(this.viewTag);
      this.isRegistered = false;
    }
  }
}
