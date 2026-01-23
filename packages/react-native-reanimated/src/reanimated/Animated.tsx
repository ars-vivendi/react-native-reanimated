'use strict';
import type { ComponentRef } from 'react';
import type {
  FlatList,
  FlatListProps,
  ImageProps,
  ScrollViewProps,
  TextProps,
  ViewProps,
} from 'react-native';
import { FlatList as RNFlatList, Image, ScrollView, Text, View } from 'react-native';

import { createAnimatedComponent } from './component';

/**
 * Animated namespace containing pre-built animated primitives and utilities.
 *
 * Animated components automatically animate style changes when used inside
 * a withAnimation() callback. Simply use these components instead of
 * regular RN components, and wrap your state updates in withAnimation().
 *
 * @example
 * ```tsx
 * import { Animated, withAnimation } from '@ars-vivendi/react-native-reanimated';
 *
 * function Example() {
 *   const [expanded, setExpanded] = useState(false);
 *
 *   return (
 *     <Animated.View
 *       style={{
 *         height: expanded ? 200 : 100,
 *         backgroundColor: expanded ? 'blue' : 'red',
 *       }}
 *     >
 *       <Animated.Text
 *         onPress={() => {
 *           withAnimation({ duration: 300, easing: 'ease-in-out' }, () => {
 *             setExpanded(!expanded);
 *           });
 *         }}
 *       >
 *         Tap to animate
 *       </Animated.Text>
 *     </Animated.View>
 *   );
 * }
 * ```
 */
export const Animated = {
  /**
   * Animated View component. Use instead of `<View>` for automatic transitions.
   */
  View: createAnimatedComponent(View) as ReturnType<
    typeof createAnimatedComponent<typeof View>
  >,

  /**
   * Animated Text component. Use instead of `<Text>` for automatic transitions.
   */
  Text: createAnimatedComponent(Text) as ReturnType<
    typeof createAnimatedComponent<typeof Text>
  >,

  /**
   * Animated Image component. Use instead of `<Image>` for automatic transitions.
   */
  Image: createAnimatedComponent(Image) as ReturnType<
    typeof createAnimatedComponent<typeof Image>
  >,

  /**
   * Animated ScrollView component. Use instead of `<ScrollView>` for automatic transitions.
   */
  ScrollView: createAnimatedComponent(ScrollView) as ReturnType<
    typeof createAnimatedComponent<typeof ScrollView>
  >,

  /**
   * Animated FlatList component. Use instead of `<FlatList>` for automatic transitions.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  FlatList: createAnimatedComponent(RNFlatList) as <T = any>(
    props: FlatListProps<T> & {
      ref?: React.Ref<ComponentRef<typeof RNFlatList<T>>>;
    }
  ) => React.ReactNode,

  /**
   * Create a custom Animated component from any React Native component.
   * @see createAnimatedComponent
   */
  createComponent: createAnimatedComponent,
} as const;

// Type exports for convenience
export type AnimatedViewProps = ViewProps;
export type AnimatedTextProps = TextProps;
export type AnimatedImageProps = ImageProps;
export type AnimatedScrollViewProps = ScrollViewProps;
export type AnimatedFlatListProps<T> = FlatListProps<T>;
