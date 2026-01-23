# API Cleanup Plan for @ars-vivendi/react-native-reanimated

This document outlines the API cleanup required to align the fork with butter's design philosophy.

## Butter Design Philosophy

The butter fork has these core principles:

1. **NO public useSharedValue, useAnimatedStyle, useAnimatedProps**
2. **NO public withTiming, withSpring, withDecay for update animations**
3. **ONLY `withAnimation()` for triggering update animations**
4. **`Animated.View`, `Animated.Text`, etc. auto-animate style changes**
5. **Entering/exiting animations per-view ARE still allowed**

## Current State

The fork currently exports ~100+ APIs while butter's design only needs ~10 public APIs.

## Target Public API

```typescript
// Core API
export { withAnimation, getCurrentAnimationConfig, Animated, createAnimatedComponent } from './reanimated';

// Types
export type {
  AnimationConfig,
  AnimatedStyle,
  AnimatedProps,
  AnimatedViewProps,
  AnimatedTextProps,
  AnimatedImageProps,
  AnimatedScrollViewProps,
  AnimatedFlatListProps,
} from './reanimated';

// CSS Easing (for withAnimation config)
export { cubicBezier, linear, steps } from './css/easing';
export type { CubicBezierParams, CSSEasingKeyword } from './context';

// Layout animations (entering/exiting - per butter design)
export { FadeIn, FadeOut, SlideIn, SlideOut, /* etc */ } from './layoutReanimation';
```

---

## Categorized APIs

### 1. KEEP INTERNAL (don't export, but code must remain)

These are used internally for butter's core functionality:

| API | Internal Usage | Action |
|-----|----------------|--------|
| `makeMutable` | useAnimatedRef, useAnimatedKeyboard, Sensor, interpolateColor | Remove from public exports |
| `isSharedValue` | InlinePropManager.ts, PropsFilter.tsx, css/utils/props.ts | Remove from public exports |
| `startMapper` / `stopMapper` | InlinePropManager.ts, useDerivedValue (internal) | Remove from public exports |
| `runOnUI` / `runOnJS` | withAnimation.ts, initializers.ts, mutables.ts | Remove from public exports |
| `processColor` | common/style/processors/colors.ts | Remove from public exports |
| `convertToRGBA` / `isColor` | color processing logic | Remove from public exports |
| `makeShareableCloneRecursive` | worklet serialization | Remove from public exports |

### 2. CAN PRUNE (remove export AND code can potentially be removed)

These are not used internally and conflict with butter's design:

| API | Reason | Action |
|-----|--------|--------|
| `useDerivedValue` | Relies on SharedValue concept | Remove export |
| `useAnimatedReaction` | Relies on SharedValue concept | Remove export |
| `useInterpolateConfig` | Manual interpolation hook | Remove export |
| `interpolateColor` (export) | Manual color interpolation | Remove export |
| `ColorSpace`, `Extrapolate` | Only needed for manual interpolation | Remove export |
| `createAnimatedPropAdapter` | Already deprecated, no internal usage | Remove export |
| `getUseOfValueInStyleWarning` | Plugin utility | Remove export |
| `export * from './css'` | Exports css.create, css.keyframes etc. | Replace with selective exports |

### 3. NEED DISCUSSION (feature scope questions)

| API | Question |
|-----|----------|
| `useAnimatedKeyboard` | Is keyboard animation tracking wanted? |
| `useAnimatedSensor` | Is sensor animation tracking wanted? |
| `useAnimatedScrollHandler` | Is scroll handling part of butter's scope? |
| `useEvent`, `useHandler`, `useComposedEventHandler` | Event handling hooks - needed? |

### 4. KEEP AS-IS

| API | Reason |
|-----|--------|
| Layout animations (FadeIn, SlideIn, etc.) | Per-view entering/exiting is allowed |
| `Easing` module | May be used for layout animations internally |
| `clamp` utility | Simple math utility |
| `ReduceMotion`, `ReducedMotionConfig` | Accessibility feature |

---

## Implementation Steps

### Phase 1: Remove Unnecessary Exports (This PR)

1. Update `src/index.ts` to remove:
   - `makeMutable`, `isSharedValue` exports
   - `useDerivedValue`, `useAnimatedReaction` exports
   - `interpolate`, `interpolateColor`, `useInterpolateConfig` exports
   - `Extrapolation`, `Extrapolate`, `ColorSpace` exports
   - `createAnimatedPropAdapter`, `getUseOfValueInStyleWarning` exports
   - `startMapper`, `stopMapper` exports
   - `runOnUI`, `runOnJS`, `runOnRuntime` exports
   - `convertToRGBA`, `isColor`, `processColor` exports

2. Replace `export * from './css'` with:
   ```typescript
   export { cubicBezier, linear, steps } from './css/easing';
   ```

3. Remove color utility exports:
   - `ParsedColorArray` type
   - `DynamicColorIOS`, `PlatformColor`

### Phase 2: Clean Up Naming (This PR)

1. Remove "Butter" prefix type aliases or document why they exist
2. Remove `createAnimatedComponentLegacy` export

### Phase 3: Future Cleanup (Separate PR)

1. Evaluate if unused code can be tree-shaken or removed entirely
2. Consider moving test utilities to separate entry point
3. Evaluate screen transition APIs

---

## Files to Modify

- `packages/react-native-reanimated/src/index.ts` - Main export file

---

## Testing

After changes:
1. Run `yarn build` to ensure compilation succeeds
2. Run example app on iOS and Web to verify functionality
3. Check that `withAnimation` and `Animated` components still work
