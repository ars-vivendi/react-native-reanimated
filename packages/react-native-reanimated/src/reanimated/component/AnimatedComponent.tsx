'use strict';
import type { ComponentProps, Ref } from 'react';
import { Component } from 'react';
import type { StyleProp } from 'react-native';
import { Platform, StyleSheet } from 'react-native';

import type { AnyComponent, AnyRecord, PlainStyle } from '../../common';
import { IS_JEST, ReanimatedError, SHOULD_BE_USE_WEB } from '../../common';
import type { StyleBuilder } from '../../common';
import { hasStyleBuilder, getStyleBuilder } from '../../css/native/registry';
import { LayoutAnimationType } from '../../commonTypes';
import type {
  InternalHostInstance,
  ShadowNodeWrapper,
} from '../../commonTypes';
import type {
  AnimatedComponentRef,
  IAnimatedComponentInternalBase,
  ViewInfo,
} from '../../createAnimatedComponent/commonTypes';
import { getViewInfo } from '../../createAnimatedComponent/getViewInfo';
import { getShadowNodeWrapperFromRef } from '../../fabricUtils';
import { findHostInstance } from '../../platform-specific/findHostInstance';
import { markNodeAsRemovable, unmarkNodeAsRemovable } from '../../css/native';
import { setViewStyle } from '../../css/native/proxy';
import { updateLayoutAnimations } from '../../UpdateLayoutAnimations';
import { maybeBuild } from '../../animationBuilder';
import { TransitionsManager } from '../TransitionsManager';
import type { AnimatedPrimitiveProps, AnimatedStyle, EntryOrExitLayoutType } from '../types';

// Conditional import for web
let WebManager: typeof import('../web/WebManager').WebManager | null = null;
if (SHOULD_BE_USE_WEB) {
  WebManager = require('../web/WebManager').WebManager;
}

export type AnimatedComponentProps = Record<string, unknown> &
  Partial<AnimatedPrimitiveProps> & {
    ref?: Ref<Component>;
    style?: StyleProp<AnimatedStyle>;
  };

/**
 * Base Animated component that enables automatic property transitions.
 *
 * Unlike CSS animations CSS components which manage transition config per-frame,
 * Animated components register once at mount with a default config that applies
 * to ALL animatable properties. The actual animation timing comes from the
 * global config set by withAnimation() at the time of style changes.
 *
 * Supports entering/exiting layout animations (same as CSS animations).
 */
export default class AnimatedComponent<
    P extends AnyRecord = AnimatedComponentProps,
    S extends AnyRecord = Record<string, unknown>,
  >
  extends Component<P, S>
  implements IAnimatedComponentInternalBase
{
  ChildComponent: AnyComponent;

  _transitionsManager?: TransitionsManager;
  _styleBuilder: StyleBuilder | null = null;

  _viewInfo?: ViewInfo;
  _animatedStyle: AnimatedStyle = {};
  _componentRef: AnimatedComponentRef | HTMLElement | null = null;
  _hasAnimatedRef = false;
  _componentDOMRef: HTMLElement | null = null;
  _willUnmount: boolean = false;

  // Layout animation tracking
  _animatedID: number = Math.random();
  _entering?: EntryOrExitLayoutType;
  _exiting?: EntryOrExitLayoutType;

  constructor(ChildComponent: AnyComponent, props: P) {
    super(props);
    this.ChildComponent = ChildComponent;
  }

  getComponentViewTag() {
    return this._getViewInfo().viewTag as number;
  }

  _onSetLocalRef() {
    // noop - can be overridden in subclasses
  }

  _getViewInfo(): ViewInfo {
    if (this._viewInfo !== undefined) {
      return this._viewInfo;
    }

    let viewTag: number | typeof this._componentRef;
    let shadowNodeWrapper: ShadowNodeWrapper | null = null;
    let DOMElement: HTMLElement | null = null;
    let viewName: string | undefined;

    if (SHOULD_BE_USE_WEB) {
      viewTag = this._componentRef;
      DOMElement = this._componentDOMRef;
    } else {
      const hostInstance = findHostInstance(this);
      if (!hostInstance) {
        throw new ReanimatedError(
          'Cannot find host instance for this component. Maybe it renders nothing?'
        );
      }

      const viewInfo = getViewInfo(hostInstance);
      viewTag = viewInfo.viewTag ?? -1;
      viewName = viewInfo.viewName;
      shadowNodeWrapper = getShadowNodeWrapperFromRef(
        this as InternalHostInstance,
        hostInstance
      );
    }
    this._viewInfo = { viewTag, shadowNodeWrapper, viewName };
    if (DOMElement) {
      this._viewInfo.DOMElement = DOMElement;
    }

    return this._viewInfo;
  }

  _setComponentRef = (ref: Component | HTMLElement) => {
    const forwardedRef = this.props.forwardedRef;
    if (typeof forwardedRef === 'function') {
      forwardedRef(ref);
    } else if (typeof forwardedRef === 'object' && forwardedRef) {
      forwardedRef.current = ref;
    }

    if (!ref) {
      return;
    }
    if (ref !== this._componentRef) {
      this._componentRef = this._resolveComponentRef(ref);
      this._viewInfo = undefined;
    }
    this._onSetLocalRef();
  };

  _resolveComponentRef = (ref: Component | HTMLElement | null) => {
    const componentRef = ref as AnimatedComponentRef;
    if (componentRef && componentRef.getAnimatableRef) {
      this._hasAnimatedRef = true;
      return componentRef.getAnimatableRef();
    }
    if (SHOULD_BE_USE_WEB) {
      if (componentRef && componentRef.elementRef) {
        this._componentDOMRef = componentRef.elementRef.current;
      } else {
        this._componentDOMRef = ref as HTMLElement;
      }
    }
    return componentRef;
  };

  _updateStyles(props: P) {
    this._animatedStyle = StyleSheet.flatten(props.style) ?? {};
  }

  /**
   * Configure a layout animation (entering, exiting).
   * Reuses Reanimated's layout animation system.
   */
  _configureLayoutAnimation(
    type: LayoutAnimationType,
    currentConfig: EntryOrExitLayoutType | undefined,
    previousConfig?: EntryOrExitLayoutType
  ) {
    if (SHOULD_BE_USE_WEB || currentConfig === previousConfig) {
      return;
    }

    updateLayoutAnimations(
      type === LayoutAnimationType.ENTERING
        ? this._animatedID
        : this.getComponentViewTag(),
      type,
      currentConfig && maybeBuild(currentConfig)
    );
  }

  componentDidMount() {
    this._updateStyles(this.props);

    const viewTag = this._viewInfo?.viewTag;
    if (
      !SHOULD_BE_USE_WEB &&
      this._willUnmount &&
      typeof viewTag === 'number'
    ) {
      unmarkNodeAsRemovable(viewTag);
    }

    if (!IS_JEST && !SHOULD_BE_USE_WEB) {
      // Reanimated: Register with TransitionsManager for automatic transitions
      // This registers ONCE with a default config - actual animation timing
      // comes from the global withAnimation() config
      // Note: This is native-only. Web uses CSS transitions directly.
      const viewInfo = this._getViewInfo();
      const viewName = viewInfo.viewName ?? 'RCTView';
      
      // Initialize style builder for normalizing styles (colors, transforms, etc.)
      this._styleBuilder = hasStyleBuilder(viewName)
        ? getStyleBuilder(viewName)
        : null;
      
      // IMPORTANT: Set initial props in StaticPropsRegistry BEFORE attaching transition
      // This establishes the baseline so that subsequent setViewStyle() calls can detect changes.
      // Without this, the first setViewStyle() won't trigger PropsObserver (no old props to compare).
      // Use cached _animatedStyle (already flattened by _updateStyles)
      const normalizedStyle = this._styleBuilder?.buildFrom(this._animatedStyle as Record<string, unknown>);
      if (normalizedStyle) {
        setViewStyle(viewInfo.viewTag as number, normalizedStyle);
      }
      
      const animatableProps = (this.props as AnimatedComponentProps).animatableProps;
      this._transitionsManager ??= new TransitionsManager(
        viewInfo.shadowNodeWrapper!,
        viewInfo.viewTag as number,
        animatableProps
      );
      this._transitionsManager?.attach();
    }

    // Configure entering/exiting layout animations (same as CSS animations)
    const { entering, exiting } = this.props as AnimatedComponentProps;
    
    if (entering) {
      this._entering = entering;
      this._configureLayoutAnimation(LayoutAnimationType.ENTERING, entering);
    }

    // Exiting is configured at mount but activated on unmount
    if (exiting) {
      this._exiting = exiting;
      this._configureLayoutAnimation(LayoutAnimationType.EXITING, exiting);
    }

    this._willUnmount = false;
  }

  componentWillUnmount() {
    if (!IS_JEST && !SHOULD_BE_USE_WEB && this._transitionsManager) {
      this._transitionsManager.detach();
    }

    const wrapper = this._viewInfo?.shadowNodeWrapper;
    if (!SHOULD_BE_USE_WEB && wrapper) {
      markNodeAsRemovable(wrapper);
    }

    this._willUnmount = true;
  }

  shouldComponentUpdate(nextProps: P) {
    this._updateStyles(nextProps);
    
    // Handle entering/exiting prop changes
    const { entering, exiting } = nextProps as AnimatedComponentProps;
    
    if (entering !== this._entering) {
      this._configureLayoutAnimation(
        LayoutAnimationType.ENTERING,
        entering,
        this._entering
      );
      this._entering = entering;
    }
    
    if (exiting !== this._exiting) {
      this._configureLayoutAnimation(
        LayoutAnimationType.EXITING,
        exiting,
        this._exiting
      );
      this._exiting = exiting;
    }
    
    // Reanimated: Notify native side of style changes via setViewStyle
    // This triggers the StaticPropsRegistry observer which runs transitions
    // IMPORTANT: Styles must be normalized (colors to numbers, etc.) before passing to native
    // Use cached _animatedStyle (already flattened by _updateStyles above)
    if (!SHOULD_BE_USE_WEB && this._viewInfo?.viewTag && this._styleBuilder) {
      const viewTag = this._viewInfo.viewTag as number;
      const normalizedStyle = this._styleBuilder.buildFrom(this._animatedStyle as Record<string, unknown>);
      if (normalizedStyle) {
        setViewStyle(viewTag, normalizedStyle);
      }
    }
    
    // For web, apply CSS transition when config is active
    if (SHOULD_BE_USE_WEB && this._componentDOMRef && WebManager) {
      const animatableProps = (nextProps as AnimatedComponentProps).animatableProps ?? 'all';
      WebManager.applyTransitionToElement(this._componentDOMRef, animatableProps);
    }
    
    return true;
  }

  render(props?: ComponentProps<AnyComponent>) {
    const { ChildComponent } = this;

    const platformProps = Platform.select({
      web: {},
      default: { collapsable: false },
    });

    // Flatten the style from props directly - this ensures first render has correct styles
    // Note: _animatedStyle is updated in shouldComponentUpdate for native side props registry,
    // but render() must always use the current props.style for correct display
    const propsStyle = props?.style ?? this.props.style;
    let style = (StyleSheet.flatten(propsStyle) ?? {}) as PlainStyle;
    
    if (SHOULD_BE_USE_WEB && WebManager) {
      const animatableProps = (this.props as AnimatedComponentProps).animatableProps ?? 'all';
      const transitionValue = WebManager.buildCSSTransition(animatableProps);
      if (transitionValue) {
        style = {
          ...style,
          // @ts-expect-error - transition is valid CSS property on web
          transition: transitionValue,
        };
      }
    }

    return (
      <ChildComponent
        {...(props ?? this.props)}
        {...platformProps}
        style={style}
        ref={this._setComponentRef as (ref: Component) => void}
      />
    );
  }
}
