# @ars-vivendi/react-native-reanimated

A fork of [react-native-reanimated](https://github.com/software-mansion/react-native-reanimated) with a **global animation context** approach.

[![npm version](https://img.shields.io/npm/v/@ars-vivendi/react-native-reanimated.svg)](https://www.npmjs.com/package/@ars-vivendi/react-native-reanimated)

## Why This Fork?

This fork replaces explicit `useSharedValue` + `withTiming` patterns with a simpler **CSS-like global animation context**:

```tsx
// Before (standard reanimated)
const opacity = useSharedValue(0);
const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
opacity.value = withTiming(1, { duration: 300 });

// After (this fork)
withAnimation({ duration: 300, easing: 'ease-out' }, () => {
  setExpanded(true); // All Animated.* components auto-animate
});
```

## Installation

```bash
npm install @ars-vivendi/react-native-reanimated
# or
yarn add @ars-vivendi/react-native-reanimated
```

## Quick Start

```tsx
import { withAnimation, Animated, FadeIn, FadeOut } from '@ars-vivendi/react-native-reanimated';

function MyComponent() {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    withAnimation({ duration: 300, easing: 'ease-out' }, () => {
      setExpanded(!expanded);
    });
  };

  return (
    <Animated.View 
      style={{ 
        height: expanded ? 200 : 50,
        opacity: expanded ? 1 : 0.7,
      }}
      entering={FadeIn}
      exiting={FadeOut}
    >
      <Button onPress={handleToggle} title="Toggle" />
    </Animated.View>
  );
}
```

## API

### `withAnimation(config, callback)`

Wraps state changes to animate them globally. All `Animated.*` components that update their styles during the callback will animate.

```tsx
withAnimation({ 
  duration: 300,           // Animation duration in ms
  easing: 'ease-out',      // CSS easing keyword or cubicBezier()
  delay: 0,                // Delay before animation starts
}, () => {
  // State changes here trigger animations
  setState(newValue);
});
```

### `Animated.*` Components

Pre-built animated primitives that auto-animate style changes:

- `Animated.View`
- `Animated.Text`
- `Animated.Image`
- `Animated.ScrollView`
- `Animated.FlatList`

### CSS Easing Functions

```tsx
import { cubicBezier, linear, steps } from '@ars-vivendi/react-native-reanimated';

// CSS easing keywords
withAnimation({ easing: 'ease' }, callback);
withAnimation({ easing: 'ease-in-out' }, callback);
withAnimation({ easing: 'linear' }, callback);

// Custom cubic-bezier
withAnimation({ easing: cubicBezier(0.4, 0, 0.2, 1) }, callback);
```

### Layout Animations

Entering and exiting animations are still per-view (same as upstream reanimated):

```tsx
import { FadeIn, FadeOut, SlideInLeft } from '@ars-vivendi/react-native-reanimated';

<Animated.View entering={FadeIn} exiting={FadeOut}>
  {content}
</Animated.View>
```

## Design Principles

1. **Global Animation Context**: Update animations are set by `withAnimation()`, not per-component
2. **Automatic Participation**: All `Animated.*` components auto-animate when inside `withAnimation()`
3. **Entering/Exiting Per-View**: Layout animations (entering, exiting) remain per-component
4. **CSS-like Approach**: Uses CSS transitions under the hood for smooth, predictable animations

## What's Kept from Reanimated

- ✅ Layout animations (entering, exiting, layout transitions)
- ✅ Screen transitions
- ✅ `useAnimatedRef`, `useAnimatedScrollHandler`
- ✅ `useAnimatedSensor`, `useAnimatedKeyboard`
- ✅ All layout animation builders (FadeIn, SlideIn, etc.)

## What's Removed

| Removed API | Alternative |
|-------------|-------------|
| `useSharedValue()` | Use React state + `withAnimation()` |
| `useAnimatedStyle()` | Styles auto-animate inside `withAnimation()` |
| `useAnimatedProps()` | Props auto-animate inside `withAnimation()` |
| `withTiming()`, `withSpring()` | Use `withAnimation()` |
| `withSequence()`, `withRepeat()` | N/A (use CSS animations for complex sequences) |

## Versioning

This fork uses the format `X.Y.Z-a9.N` where:
- `X.Y.Z` matches the upstream reanimated version
- `-a9` is the fork identifier
- `.N` is the fork patch version

Example: `4.3.0-a9.0` is based on reanimated `4.3.0`.

## Upstream

Fork of [react-native-reanimated](https://github.com/software-mansion/react-native-reanimated) by Software Mansion.

## License

MIT
