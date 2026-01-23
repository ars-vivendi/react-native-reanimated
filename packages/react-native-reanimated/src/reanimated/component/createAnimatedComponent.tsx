'use strict';
import type { ComponentRef, ComponentType, ReactNode, Ref } from 'react';
import type React from 'react';
import type { FlatList, FlatListProps } from 'react-native';

import type { AnyRecord } from '../../common';
import type { InitialComponentProps } from '../../createAnimatedComponent/commonTypes';
import type { AnimatedRef } from '../../hook/commonTypes';
import type { AnimatedProps } from '../types';
import type { AnimatedComponentProps } from './AnimatedComponent';
import AnimatedComponentImpl from './AnimatedComponent';

type AnimatedComponentType<
  Props extends AnyRecord = object,
  Instance = unknown,
> = (
  props: Omit<AnimatedProps<Props>, 'ref'> & {
    ref?: Ref<Instance> | AnimatedRef;
  }
) => ReactNode;

/**
 * @deprecated Please use `Animated.FlatList` component instead of calling
 *   `Animated.createComponent(FlatList)` manually.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function createAnimatedComponent<T = any>(
  Component: typeof FlatList<T>
): AnimatedComponentType<
  Readonly<FlatListProps<T>>,
  ComponentRef<typeof FlatList<T>>
>;

/**
 * Creates a Reanimated-enabled version of any React Native component.
 *
 * Animated components automatically animate all style property changes when
 * used inside a withAnimation() callback. No transition configuration needed!
 *
 * @param Component - The component you want to make animatable with Animated.
 * @returns A component that Reanimated can animate.
 *
 * @example
 * ```tsx
 * const AnimatedView = Animated.createComponent(View);
 *
 * function MyComponent() {
 *   const [expanded, setExpanded] = useState(false);
 *
 *   const toggle = () => {
 *     withAnimation({ duration: 300 }, () => {
 *       setExpanded(!expanded);
 *     });
 *   };
 *
 *   return (
 *     <AnimatedView style={{ height: expanded ? 200 : 100 }}>
 *       <Button onPress={toggle} title="Toggle" />
 *     </AnimatedView>
 *   );
 * }
 * ```
 */
export function createAnimatedComponent<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  TInstance extends ComponentType<any>,
>(
  Component: TInstance
): AnimatedComponentType<
  Readonly<React.ComponentProps<TInstance>>,
  ComponentRef<TInstance>
>;

export function createAnimatedComponent<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  TInstance extends ComponentType<any>,
>(
  Component: TInstance
): AnimatedComponentType<
  Readonly<React.ComponentProps<TInstance>>,
  ComponentRef<TInstance>
> {
  class AnimatedComponent extends AnimatedComponentImpl {
    static displayName = `AnimatedComponent(${
      Component.displayName || Component.name || 'Component'
    })`;

    constructor(props: AnimatedComponentProps) {
      super(Component, props);
    }
  }

  const animatedComponent = (
    props: AnimatedProps<InitialComponentProps> & {
      ref?: Ref<ComponentRef<TInstance>> | AnimatedRef;
    }
  ) => {
    return (
      <AnimatedComponent
        {...props}
        ref={null}
        {...(props.ref === null ? null : { forwardedRef: props.ref })}
      />
    );
  };

  animatedComponent.displayName =
    Component.displayName || Component.name || 'Component';

  return animatedComponent;
}
