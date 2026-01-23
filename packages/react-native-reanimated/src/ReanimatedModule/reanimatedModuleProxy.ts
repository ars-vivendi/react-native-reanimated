'use strict';

/**
 * ============================================================================
 * FORK MODIFICATION: Global Animation API
 * ============================================================================
 * 
 * ESSENTIAL CHANGES for butter/global withAnimation() support:
 * - Added beginAnimationFrame(config): Sets global animation config in C++
 * - Added endAnimationFrame(): Clears global animation config
 * - Added registerCSSTransition(): Register views at mount with instant config
 * - Added updateCSSTransition(): Update transition config
 * 
 * These methods enable the core fork principle:
 * "UPDATE ANIMATION IS ONLY SET BY GLOBAL withAnimation()"
 * 
 * See: docs/IMPLEMENTATION_DESIGN.md (Option C - Native Global Config)
 * ============================================================================
 */

import type { SerializableRef, WorkletFunction } from 'react-native-worklets';

import type {
  InternalHostInstance,
  LayoutAnimationBatchItem,
  SettledUpdate,
  ShadowNodeWrapper,
  StyleProps,
  Value3D,
  ValueRotation,
} from '../commonTypes';
import type {
  CSSAnimationUpdates,
  NormalizedCSSAnimationKeyframesConfig,
  NormalizedCSSTransitionConfig,
} from '../css/native';
import type { NormalizedAnimationConfig } from '../reanimated/types';

/** Type of `__reanimatedModuleProxy` injected with JSI. */
export interface ReanimatedModuleProxy {
  registerEventHandler<T>(
    eventHandler: SerializableRef<T>,
    eventName: string,
    emitterReactTag: number
  ): number;

  unregisterEventHandler(id: number): void;

  getViewProp<T>(
    viewTagOrShadowNodeWrapper: number | ShadowNodeWrapper,
    propName: string,
    callback?: (result: T) => void
  ): Promise<T>;

  registerSensor(
    sensorType: number,
    interval: number,
    iosReferenceFrame: number,
    handler: SerializableRef<(data: Value3D | ValueRotation) => void>
  ): number;

  unregisterSensor(sensorId: number): void;

  getStaticFeatureFlag(name: string): boolean;

  setDynamicFeatureFlag(name: string, value: boolean): void;

  subscribeForKeyboardEvents(
    handler: SerializableRef<WorkletFunction>,
    isStatusBarTranslucent: boolean,
    isNavigationBarTranslucent: boolean
  ): number;

  unsubscribeFromKeyboardEvents(listenerId: number): void;

  configureLayoutAnimationBatch(
    layoutAnimationsBatch: LayoutAnimationBatchItem[]
  ): void;

  setShouldAnimateExitingForTag(viewTag: number, shouldAnimate: boolean): void;

  setViewStyle(viewTag: number, style: StyleProps): void;

  markNodeAsRemovable(shadowNodeWrapper: ShadowNodeWrapper): void;
  unmarkNodeAsRemovable(viewTag: number): void;

  registerCSSKeyframes(
    animationName: string,
    viewName: string,
    keyframesConfig: NormalizedCSSAnimationKeyframesConfig
  ): void;

  unregisterCSSKeyframes(animationName: string, viewName: string): void;

  applyCSSAnimations(
    shadowNodeWrapper: ShadowNodeWrapper,
    animationUpdates: CSSAnimationUpdates
  ): void;

  unregisterCSSAnimations(viewTag: number): void;

  registerCSSTransition(
    shadowNodeWrapper: ShadowNodeWrapper,
    transitionConfig: NormalizedCSSTransitionConfig
  ): void;

  updateCSSTransition(
    viewTag: number,
    settingsUpdates: Partial<NormalizedCSSTransitionConfig>
  ): void;

  unregisterCSSTransition(viewTag: number): void;

  getSettledUpdates(): SettledUpdate[];

  // ===========================================================================
  // FORK: Global Animation Frame API (Essential for withAnimation())
  // ===========================================================================
  // These methods enable the core fork principle:
  // "UPDATE ANIMATION IS ONLY SET BY GLOBAL withAnimation()"
  //
  // beginAnimationFrame: Sets global config in C++ for CSS transitions
  // endAnimationFrame: Clears global config after microtask
  // registerCSSTransition: Register views at mount with default instant config
  // updateCSSTransition: Update transition config for a view
  // ===========================================================================

  /**
   * Register a CSS transition for a view at mount time.
   * Views are registered with instant (0ms) config by default.
   * Global config from withAnimation() overrides this in C++.
   */
  registerCSSTransition(
    shadowNodeWrapper: ShadowNodeWrapper,
    transitionConfig: NormalizedCSSTransitionConfig
  ): void;

  /**
   * Update CSS transition config for a registered view.
   */
  updateCSSTransition(
    viewTag: number,
    settingsUpdates: Partial<NormalizedCSSTransitionConfig>
  ): void;

  /**
   * Begin animation frame with global config.
   * All CSS transitions during this frame use this config.
   * Called by withAnimation() before executing callback.
   */
  beginAnimationFrame(config: NormalizedAnimationConfig): void;

  /**
   * End animation frame and clear global config.
   * Called by withAnimation() in microtask after callback.
   */
  endAnimationFrame(): void;
}

export interface IReanimatedModule
  extends Omit<ReanimatedModuleProxy, 'getViewProp'> {
  getViewProp<TValue>(
    viewTag: number,
    propName: string,
    component: InternalHostInstance | null,
    callback?: (result: TValue) => void
  ): Promise<TValue>;
}
