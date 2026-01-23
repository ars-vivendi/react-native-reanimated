'use strict';
/**
 * ============================================================================
 * FORK MODIFICATION: CSS Transition Registration
 * ============================================================================
 * 
 * ESSENTIAL CHANGES for butter/global withAnimation() support:
 * - Added registerCSSTransition(): Register views at mount with default config
 * - Added updateCSSTransition(): Update transition config for a view
 * 
 * These enable the core fork principle: views register at mount with instant
 * config, and global config from withAnimation() overrides in C++.
 * 
 * See: docs/IMPLEMENTATION_DESIGN.md (Observer Lifecycle Summary)
 * ============================================================================
 */
import type { ShadowNodeWrapper, StyleProps } from '../../commonTypes';
import { ReanimatedModule } from '../../ReanimatedModule';
import type {
  CSSAnimationUpdates,
  CSSTransitionConfig,
  NormalizedCSSAnimationKeyframesConfig,
  NormalizedCSSTransitionConfig,
} from './types';

// COMMON

export function setViewStyle(viewTag: number, style: StyleProps) {
  ReanimatedModule.setViewStyle(viewTag, style);
}

export function markNodeAsRemovable(shadowNodeWrapper: ShadowNodeWrapper) {
  ReanimatedModule.markNodeAsRemovable(shadowNodeWrapper);
}

export function unmarkNodeAsRemovable(viewTag: number) {
  ReanimatedModule.unmarkNodeAsRemovable(viewTag);
}

// ANIMATIONS

// Keyframes

export function registerCSSKeyframes(
  animationName: string,
  viewName: string,
  keyframesConfig: NormalizedCSSAnimationKeyframesConfig
) {
  ReanimatedModule.registerCSSKeyframes(
    animationName,
    viewName,
    keyframesConfig
  );
}

export function unregisterCSSKeyframes(
  animationName: string,
  viewName: string
) {
  ReanimatedModule.unregisterCSSKeyframes(animationName, viewName);
}

// View animations

export function applyCSSAnimations(
  shadowNodeWrapper: ShadowNodeWrapper,
  animationUpdates: CSSAnimationUpdates
) {
  ReanimatedModule.applyCSSAnimations(shadowNodeWrapper, animationUpdates);
}

export function unregisterCSSAnimations(viewTag: number) {
  ReanimatedModule.unregisterCSSAnimations(viewTag);
}

// TRANSITIONS

/**
 * FORK: Register a CSS transition for a view at mount.
 * Views are registered with instant (0ms) config by default.
 * Global config from withAnimation() overrides this in C++.
 */
export function registerCSSTransition(
  shadowNodeWrapper: ShadowNodeWrapper,
  transitionConfig: NormalizedCSSTransitionConfig
) {
  ReanimatedModule.registerCSSTransition(shadowNodeWrapper, transitionConfig);
}

/**
 * FORK: Update CSS transition config for a registered view.
 */
export function updateCSSTransition(
  viewTag: number,
  configUpdates: Partial<NormalizedCSSTransitionConfig>
) {
  ReanimatedModule.updateCSSTransition(viewTag, configUpdates);
}

export function runCSSTransition(
  shadowNodeWrapper: ShadowNodeWrapper,
  transitionConfig: CSSTransitionConfig
) {
  ReanimatedModule.runCSSTransition(shadowNodeWrapper, transitionConfig);
}

export function unregisterCSSTransition(viewTag: number) {
  ReanimatedModule.unregisterCSSTransition(viewTag);
}
