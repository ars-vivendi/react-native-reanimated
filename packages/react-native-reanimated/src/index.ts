'use strict';

/**
 * ============================================================================
 * @ars-vivendi/react-native-reanimated - Global Animation Fork
 * ============================================================================
 *
 * DESIGN PRINCIPLES:
 *
 * 1. UPDATE ANIMATION IS SET BY GLOBAL withAnimation()
 *    - Call withAnimation({ duration, easing }, callback) to animate state changes
 *    - All Animated.* components auto-animate when styles change inside callback
 *
 * 2. ENTERING/EXITING ANIMATIONS ARE PER-VIEW (allowed)
 *    - Use entering={FadeIn} and exiting={FadeOut} props on Animated.View
 *
 * 3. NO SharedValue, useAnimatedStyle, withTiming, etc.
 *    - These Reanimated concepts are intentionally removed
 *
 * @example
 * import { withAnimation, Animated } from '@ars-vivendi/react-native-reanimated';
 *
 * withAnimation({ duration: 300, easing: 'ease-out' }, () => {
 *   setExpanded(!expanded);
 * });
 *
 * <Animated.View
 *   style={{ opacity: expanded ? 1 : 0.5 }}
 *   entering={FadeIn}
 *   exiting={FadeOut}
 * />
 *
 * ============================================================================
 */

import { initializeReanimatedModule } from './initializers';
import { ReanimatedModule } from './ReanimatedModule';

// Initialize Reanimated module
initializeReanimatedModule(ReanimatedModule);

// ============================================================================
// CORE API
// ============================================================================

export {
  withAnimation,
  getCurrentAnimationConfig,
  Animated,
  createAnimatedComponent,
} from './reanimated';

// Default export is the Animated namespace
export { Animated as default } from './reanimated';

// ============================================================================
// TYPES
// ============================================================================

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

// ============================================================================
// CSS EASING
// ============================================================================

export { cubicBezier, linear, steps } from './css/easing';
export type { CubicBezierParams, CSSEasingKeyword } from './context';

// ============================================================================
// LAYOUT ANIMATIONS (entering, exiting, layout transitions)
// ============================================================================

export type { ReanimatedKeyframe } from './layoutReanimation';
export {
  // Base
  BaseAnimationBuilder,
  ComplexAnimationBuilder,
  Keyframe,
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
  // Flip
  FlipInXUp,
  FlipInXDown,
  FlipInYLeft,
  FlipInYRight,
  FlipInEasyX,
  FlipInEasyY,
  FlipOutXUp,
  FlipOutXDown,
  FlipOutYLeft,
  FlipOutYRight,
  FlipOutEasyX,
  FlipOutEasyY,
  // Lightspeed
  LightSpeedInLeft,
  LightSpeedInRight,
  LightSpeedOutLeft,
  LightSpeedOutRight,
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
  // Slide
  SlideInLeft,
  SlideInRight,
  SlideInUp,
  SlideInDown,
  SlideOutLeft,
  SlideOutRight,
  SlideOutUp,
  SlideOutDown,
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
  // Layout Transitions
  Layout,
  LinearTransition,
  FadingTransition,
  SequencedTransition,
  JumpingTransition,
  CurvedTransition,
  EntryExitTransition,
  SharedTransition,
} from './layoutReanimation';

// ============================================================================
// SCREEN TRANSITIONS
// ============================================================================

export type {
  AnimatedScreenTransition,
  GoBackGesture,
  ScreenTransitionConfig,
} from './screenTransition';

export {
  ScreenTransition,
  startScreenTransition,
  finishScreenTransition,
} from './screenTransition';

// ============================================================================
// HOOKS (non-SharedValue based)
// ============================================================================

export type {
  AnimatedRef,
  FrameCallback,
  ScrollEvent,
  ScrollHandler,
  ScrollHandlerProcessed,
  ScrollHandlers,
} from './hook';

export {
  useAnimatedKeyboard,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedSensor,
  useComposedEventHandler,
  useEvent,
  useFrameCallback,
  useHandler,
  useReducedMotion,
  useScrollOffset,
} from './hook';

// ============================================================================
// UTILITIES
// ============================================================================

export { Easing } from './Easing';
export { ReduceMotion, SensorType, KeyboardState } from './commonTypes';
export { LayoutAnimationConfig } from './component/LayoutAnimationConfig';
export { ReducedMotionConfig } from './component/ReducedMotionConfig';
export { configureReanimatedLogger } from './ConfigHelper';
export { ReanimatedLogLevel } from './common';
export { enableLayoutAnimations, isConfigured, isReanimated3 } from './core';
export { measure, scrollTo, dispatchCommand, setNativeProps, getRelativeCoords } from './platformFunctions';
export { jsVersion as reanimatedVersion } from './platform-specific/jsVersion';

// ============================================================================
// TYPES (for advanced usage)
// ============================================================================

export type {
  AnimatableValue,
  AnimatedKeyboardInfo,
  AnimatedSensor,
  EntryAnimationsValues,
  EntryExitAnimationFunction,
  ExitAnimationsValues,
  MeasuredDimensions,
  SensorConfig,
  Value3D,
  ValueRotation,
} from './commonTypes';

export type { FrameInfo } from './frameCallback';
export type { ComponentCoords } from './platformFunctions';
