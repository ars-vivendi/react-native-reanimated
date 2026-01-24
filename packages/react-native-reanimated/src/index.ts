'use strict';

/**
 * ============================================================================
 * @ars-vivendi/react-native-reanimated - Global Animation Fork
 * ============================================================================
 *
 * FORK DESIGN PRINCIPLES (The Whole Point of This Fork):
 *
 * 1. UPDATE ANIMATION IS ONLY SET BY GLOBAL withAnimation()
 *    - No useAnimatedStyle(), useAnimatedProps(), or useSharedValue()
 *    - No withTiming(), withSpring(), withDecay() for update animations
 *    - Call withAnimation({ duration, easing }, callback) to animate state changes
 *
 * 2. NO PUBLIC VIEW-SPECIFIC UPDATE ANIMATION OR SHAREDVALUE WRAPPING ANIMATION
 *    - Views don't have individual animation configurations for updates
 *    - All update animations flow from the global withAnimation() context
 *    - EXCEPTION: Entering and exiting animations ARE allowed per view
 *
 * 3. ALL ANIMATABLE VIEWS AUTOMATICALLY PARTICIPATE IN LAYOUT ANIMATION
 *    - No explicit "animatable" prop or configuration needed
 *    - Animated.View, Animated.Text, etc. auto-animate style changes
 *    - Layout changes are animated by default when inside withAnimation()
 *
 * WHAT IS KEPT FROM REANIMATED (follow upstream as much as possible):
 * - Layout animations (entering, exiting, layout transitions) - per View
 * - Screen transitions
 * - CSS animations and keyframes
 * - useAnimatedRef, useAnimatedScrollHandler, useAnimatedReaction, etc.
 * - All internal implementation that doesn't conflict with above principles
 *
 * WHAT IS REMOVED (not deprecated - intentionally removed):
 * - useSharedValue() - No explicit shared values
 * - useAnimatedStyle() - Styles animate via withAnimation() context
 * - useAnimatedProps() - Props animate via withAnimation() context
 * - withTiming(), withSpring(), withDecay() - Use withAnimation() instead
 * - withSequence(), withRepeat(), withDelay(), withClamp() for updates
 *
 * @example
 * import { withAnimation, Animated } from '@ars-vivendi/react-native-reanimated';
 *
 * // The ONLY way to trigger update animations
 * withAnimation({ duration: 300, easing: 'ease-out' }, () => {
 *   setExpanded(!expanded);
 * });
 *
 * // All Animated components auto-animate style changes
 * <Animated.View style={{ opacity: expanded ? 1 : 0.5 }} />
 *
 * // Entering/exiting animations are still per-view (allowed)
 * <Animated.View entering={FadeIn} exiting={FadeOut} />
 *
 * ============================================================================
 */

import './publicGlobals';

import { initializeReanimatedModule } from './initializers';
import { ReanimatedModule } from './ReanimatedModule';

// TODO: Specify the initialization pipeline since now there's no
// universal source of truth for it.
// is-tree-shakable-suppress
initializeReanimatedModule(ReanimatedModule);

// eslint-disable-next-line import/first
import * as Animated from './Animated';

export default Animated;

// ============================================================================
// BUTTER API - Global Animation Context
// ============================================================================

/**
 * withAnimation - The ONLY way to trigger update animations.
 * Wrap state changes to animate them globally.
 */
export {
  withAnimation,
  getCurrentAnimationConfig,
  Animated,
  createAnimatedComponent,
} from './reanimated';

export type {
  AnimationConfig,
  AnimatedPrimitiveProps,
  AnimatedStyle,
  AnimatedProps,
  AnimatedViewProps,
  AnimatedTextProps,
  AnimatedImageProps,
  AnimatedScrollViewProps,
  AnimatedFlatListProps,
} from './reanimated';

/**
 * CSS easing functions for use with withAnimation().
 */
export { cubicBezier, linear, steps } from './css/easing';
export type { CubicBezierParams, CSSEasingKeyword } from './context';

// ============================================================================
// REMOVED: SharedValue and Explicit Animation APIs
// ============================================================================
// The following APIs are intentionally removed (not deprecated).
// Use withAnimation() for all update animations instead.

/*
// REMOVED: Explicit animation wrappers for SharedValue
export {
  withClamp,
  withDecay,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from './animation';
*/

// Keep type exports for compatibility (types don't affect runtime behavior)
export type {
  DecayAnimation,
  DelayAnimation,
  RepeatAnimation,
  SequenceAnimation,
  SpringAnimation,
  StyleLayoutAnimation,
  TimingAnimation,
  WithDecayConfig,
  WithSpringConfig,
  WithTimingConfig,
} from './animation';

/*
// REMOVED: Animation functions that wrap SharedValue
// Use withAnimation() instead for all update animations
export {
  cancelAnimation,
  defineAnimation,
  GentleSpringConfig,
  GentleSpringConfigWithDuration,
  Reanimated3DefaultSpringConfig,
  Reanimated3DefaultSpringConfigWithDuration,
  SnappySpringConfig,
  SnappySpringConfigWithDuration,
  WigglySpringConfig,
  WigglySpringConfigWithDuration,
  withClamp,
  withDecay,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from './animation';
*/

// Keep spring configs as they may be useful for layout animations
export {
  cancelAnimation,
  defineAnimation,
  GentleSpringConfig,
  GentleSpringConfigWithDuration,
  Reanimated3DefaultSpringConfig,
  Reanimated3DefaultSpringConfigWithDuration,
  SnappySpringConfig,
  SnappySpringConfigWithDuration,
  WigglySpringConfig,
  WigglySpringConfigWithDuration,
} from './animation';
// Color utilities are internal - not exported
// export type { ParsedColorArray } from './Colors';
// export { convertToRGBA, isColor } from './Colors';
export { ReanimatedLogLevel } from './common';
// Platform color utilities are internal
// export { DynamicColorIOS, PlatformColor, processColor } from './common';
export type {
  AnimatableValue,
  AnimatableValueObject,
  AnimatedKeyboardInfo,
  AnimatedKeyboardOptions,
  AnimatedSensor,
  // AnimatedStyle - exported from ./reanimated
  AnimatedTransform,
  Animation,
  AnimationCallback,
  AnimationObject,
  BaseLayoutAnimationConfig,
  EasingFunction,
  EntryAnimationsValues,
  EntryExitAnimationFunction,
  ExitAnimationsValues,
  IEntryExitAnimationBuilder,
  ILayoutAnimationBuilder,
  KeyframeProps,
  LayoutAnimation,
  LayoutAnimationFunction,
  LayoutAnimationStartFunction,
  LayoutAnimationValues as LayoutAnimationsValues,
  LayoutAnimationType,
  MeasuredDimensions,
  SensorConfig,
  SharedValue,
  StyleProps,
  TransformArrayItem,
  Value3D,
  ValueRotation,
} from './commonTypes';
export {
  InterfaceOrientation,
  IOSReferenceFrame,
  KeyboardState,
  ReduceMotion,
  SensorType,
} from './commonTypes';
export type { FlatListPropsWithLayout } from './component/FlatList';
export { LayoutAnimationConfig } from './component/LayoutAnimationConfig';
export type { PerformanceMonitorProps } from './component/PerformanceMonitor';
export { PerformanceMonitor } from './component/PerformanceMonitor';
export { ReducedMotionConfig } from './component/ReducedMotionConfig';
// AnimatedScrollViewProps - exported from ./reanimated
export { configureReanimatedLogger } from './ConfigHelper';
export {
  enableLayoutAnimations,
  getViewProp,
  isConfigured,
  isReanimated3,
  // makeMutable - internal only, not exported
} from './core';
// Replace wildcard CSS export with selective exports
// export * from './css';
export type { EasingFunctionFactory } from './Easing';
export { Easing } from './Easing';
export {
  getDynamicFeatureFlag,
  getStaticFeatureFlag,
  setDynamicFeatureFlag,
} from './featureFlags';
export type { FrameInfo } from './frameCallback';
// AnimatedProps - exported from ./reanimated
export type { EntryOrExitLayoutType } from './helperTypes';
export type {
  AnimatedRef,
  DerivedValue,
  EventHandler,
  EventHandlerProcessed,
  FrameCallback,
  ReanimatedEvent,
  ScrollEvent,
  ScrollHandler,
  ScrollHandlerProcessed,
  ScrollHandlers,
  UseHandlerContext,
} from './hook';

// Keep only hooks that don't rely on SharedValue concept
export {
  useAnimatedKeyboard,
  // useAnimatedProps,      // REMOVED: Use withAnimation() instead
  // useAnimatedReaction,   // REMOVED: Relies on SharedValue
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedSensor,
  // useAnimatedStyle,      // REMOVED: Use withAnimation() instead - styles auto-animate
  useComposedEventHandler,
  // useDerivedValue,       // REMOVED: Relies on SharedValue
  useEvent,
  useFrameCallback,
  useHandler,
  useReducedMotion,
  useScrollOffset,
  /** @deprecated Please use {@link useScrollOffset} instead. */
  useScrollOffset as useScrollViewOffset,
  // useSharedValue,        // REMOVED: No explicit shared values - use withAnimation()
} from './hook';

/*
// REMOVED: SharedValue and animated style/props hooks
// These are replaced by withAnimation() global animation context
//
// useSharedValue - No explicit shared values
// useAnimatedStyle - Styles animate automatically via withAnimation()
// useAnimatedProps - Props animate automatically via withAnimation()
*/
// Interpolation APIs are internal - butter uses CSS transitions
// export type { InterpolateConfig, InterpolateHSV, InterpolateRGB, InterpolationOptions } from './interpolateColor';
// export { ColorSpace, Extrapolate, interpolateColor, useInterpolateConfig } from './interpolateColor';
// export type { ExtrapolationConfig, ExtrapolationType } from './interpolation';
// export { Extrapolation, interpolate } from './interpolation';
export { clamp } from './interpolation'; // Keep clamp as simple math utility
// isSharedValue is internal
// export { isSharedValue } from './isSharedValue';
// Jest utilities - not exported (user doesn't use jest per requirements)
// export { advanceAnimationByFrame, advanceAnimationByTime, getAnimatedStyle, setUpTests, withReanimatedTimer } from './jestUtils';
export type { ReanimatedKeyframe } from './layoutReanimation';
export {
  BaseAnimationBuilder,
  // Bounce
  BounceIn,
  BounceInDown,
  BounceInLeft,
  BounceInRight,
  BounceInUp,
  BounceOut,
  BounceOutDown,
  BounceOutLeft,
  BounceOutRight,
  BounceOutUp,
  ComplexAnimationBuilder,
  CurvedTransition,
  EntryExitTransition,
  // Fade
  FadeIn,
  FadeInDown,
  FadeInLeft,
  FadeInRight,
  FadeInUp,
  FadeOut,
  FadeOutDown,
  FadeOutLeft,
  FadeOutRight,
  FadeOutUp,
  FadingTransition,
  FlipInEasyX,
  FlipInEasyY,
  FlipInXDown,
  // Flip
  FlipInXUp,
  FlipInYLeft,
  FlipInYRight,
  FlipOutEasyX,
  FlipOutEasyY,
  FlipOutXDown,
  FlipOutXUp,
  FlipOutYLeft,
  FlipOutYRight,
  JumpingTransition,
  Keyframe,
  // Transitions
  Layout,
  LightSpeedInLeft,
  // Lightspeed
  LightSpeedInRight,
  LightSpeedOutLeft,
  LightSpeedOutRight,
  LinearTransition,
  // Pinwheel
  PinwheelIn,
  PinwheelOut,
  // Roll
  RollInLeft,
  RollInRight,
  RollOutLeft,
  RollOutRight,
  // Rotate
  RotateInDownLeft,
  RotateInDownRight,
  RotateInUpLeft,
  RotateInUpRight,
  RotateOutDownLeft,
  RotateOutDownRight,
  RotateOutUpLeft,
  RotateOutUpRight,
  SequencedTransition,
  SharedTransition,
  SlideInDown,
  SlideInLeft,
  // Slide
  SlideInRight,
  SlideInUp,
  SlideOutDown,
  SlideOutLeft,
  SlideOutRight,
  SlideOutUp,
  // Stretch
  StretchInX,
  StretchInY,
  StretchOutX,
  StretchOutY,
  // Zoom
  ZoomIn,
  ZoomInDown,
  ZoomInEasyDown,
  ZoomInEasyUp,
  ZoomInLeft,
  ZoomInRight,
  ZoomInRotate,
  ZoomInUp,
  ZoomOut,
  ZoomOutDown,
  ZoomOutEasyDown,
  ZoomOutEasyUp,
  ZoomOutLeft,
  ZoomOutRight,
  ZoomOutRotate,
  ZoomOutUp,
} from './layoutReanimation';
// Mappers are internal - used by useDerivedValue etc.
// export { startMapper, stopMapper } from './mappers';
export { jsVersion as reanimatedVersion } from './platform-specific/jsVersion';
export type { ComponentCoords } from './platformFunctions';
export {
  dispatchCommand,
  getRelativeCoords,
  measure,
  scrollTo,
  setGestureState,
  setNativeProps,
} from './platformFunctions';
// Plugin utilities are internal
// export { getUseOfValueInStyleWarning } from './pluginUtils';
// export { createAnimatedPropAdapter } from './PropAdapters';
export type {
  AnimatedScreenTransition,
  GoBackGesture,
  ScreenTransitionConfig,
} from './screenTransition';
export {
  finishScreenTransition,
  ScreenTransition,
  startScreenTransition,
} from './screenTransition';
// Worklet functions are internal - used by withAnimation etc.
// export type { WorkletRuntime } from './workletFunctions';
// export { createWorkletRuntime, executeOnUIRuntimeSync, isWorkletFunction, makeShareableCloneRecursive, runOnJS, runOnRuntime, runOnUI } from './workletFunctions';
