# @ars-vivendi/react-native-reanimated

A fork of [react-native-reanimated](https://github.com/software-mansion/react-native-reanimated) with a global animation context approach.

## Fork Design Principles

This fork exists for **one specific reason**: to replace explicit SharedValue and prop-level animations with a global animation context via `withAnimation()`.

### Core Principles

#### 1. Update Animation is ONLY Set by Global `withAnimation()`

```tsx
import { withAnimation, Animated } from '@ars-vivendi/react-native-reanimated';

// ✅ CORRECT: Use withAnimation() to trigger updates
withAnimation({ duration: 300, easing: 'ease-out' }, () => {
  setExpanded(!expanded);
});

// ❌ REMOVED: No useAnimatedStyle, useSharedValue, withTiming
// const opacity = useSharedValue(0);
// const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
// opacity.value = withTiming(1);
```

#### 2. No Public View-Specific Update Animation

- Views don't have individual animation configurations for updates
- All update animations flow from the global `withAnimation()` context
- **Exception**: Entering and exiting animations ARE allowed per view

```tsx
// ✅ ALLOWED: Entering/exiting animations per view
<Animated.View entering={FadeIn} exiting={FadeOut}>
  {content}
</Animated.View>

// ❌ NOT ALLOWED: View-specific update animation config
// <Animated.View animationConfig={{ duration: 300 }}>
```

#### 3. All Animatable Views Automatically Participate

- No explicit "animatable" prop or configuration needed
- `Animated.View`, `Animated.Text`, etc. auto-animate style changes
- Layout changes are animated by default when inside `withAnimation()`

```tsx
// All style changes animate automatically when withAnimation() is active
<Animated.View style={{ 
  opacity: expanded ? 1 : 0.5,
  height: expanded ? 200 : 50,
}} />
```

## What's Kept from Reanimated

This fork follows upstream react-native-reanimated as much as possible for anything that doesn't conflict with the core principles:

- ✅ Layout animations (entering, exiting, layout transitions)
- ✅ Screen transitions
- ✅ CSS animations and keyframes
- ✅ `useAnimatedRef`, `useAnimatedScrollHandler`, `useAnimatedReaction`
- ✅ `useDerivedValue`, `useAnimatedSensor`, `useAnimatedKeyboard`
- ✅ All internal implementation

## What's Removed

These APIs are **intentionally removed** (not deprecated):

| Removed API | Reason | Alternative |
|-------------|--------|-------------|
| `useSharedValue()` | No explicit shared values | Use React state + `withAnimation()` |
| `useAnimatedStyle()` | Styles animate via global context | Style changes auto-animate |
| `useAnimatedProps()` | Props animate via global context | Prop changes auto-animate |
| `withTiming()` | No explicit animation wrappers | Use `withAnimation()` |
| `withSpring()` | No explicit animation wrappers | Use `withAnimation()` |
| `withDecay()` | No explicit animation wrappers | Use `withAnimation()` |
| `withSequence()` | For SharedValue composition | N/A |
| `withRepeat()` | For SharedValue composition | N/A |
| `withDelay()` | For SharedValue composition | N/A |
| `withClamp()` | For SharedValue composition | N/A |

## Installation

```bash
npm install @ars-vivendi/react-native-reanimated
# or
yarn add @ars-vivendi/react-native-reanimated
```

## Quick Start

```tsx
import { withAnimation, Animated, cubicBezier } from '@ars-vivendi/react-native-reanimated';

function MyComponent() {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    withAnimation({ 
      duration: 300, 
      easing: cubicBezier(0.4, 0, 0.2, 1) 
    }, () => {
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

## Upstream

This is a fork of [react-native-reanimated](https://github.com/software-mansion/react-native-reanimated) by Software Mansion.

## License

MIT
