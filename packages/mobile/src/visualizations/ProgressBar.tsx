import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  I18nManager,
  type LayoutChangeEvent,
  type StyleProp,
  type View,
  type ViewStyle,
} from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { animateProgressBaseSpec } from '@coinbase/cds-common/animation/progress';
import type { ThemeVars } from '@coinbase/cds-common/core/theme';
import type { SharedAccessibilityProps } from '@coinbase/cds-common/types/SharedAccessibilityProps';
import type { SharedProps } from '@coinbase/cds-common/types/SharedProps';
import type { Weight } from '@coinbase/cds-common/types/Weight';
import { getProgressSize } from '@coinbase/cds-common/visualizations/getProgressSize';

import { convertMotionConfig } from '../animation/convertMotionConfig';
import { useComponentConfig } from '../hooks/useComponentConfig';
import { useTheme } from '../hooks/useTheme';
import { Box } from '../layout/Box';
import { HStack } from '../layout/HStack';
import type { HintMotionBaseProps } from '../motion/types';

export type ProgressBaseProps = SharedProps &
  Pick<HintMotionBaseProps, 'disableAnimateOnMount'> &
  Pick<SharedAccessibilityProps, 'accessibilityLabel'> & {
    /** Number between 0-1 representing the progress percentage */
    progress?: number;
    /** Toggle used to change thickness of progress visualization
     * @default normal
     * */
    weight?: Weight;
    /**
     * Toggle used to show a disabled progress visualization
     */
    disabled?: boolean;
    /**
     * Custom progress color.
     * @default primary
     */
    color?: ThemeVars.Color;
    /**
     * Toggle used to show an indeterminate progress bar. When true, `progress` sets the width of the sweeping segment (defaulting to 0.4), `color` defaults to `fgMuted`, and the animation callbacks are ignored.
     */
    indeterminate?: boolean;
    /**
     * Callback fired when the progress animation ends.
     */
    onAnimationEnd?: () => void;
    /**
     * Callback fired when the progress animation starts.
     */
    onAnimationStart?: () => void;
  };

export type ProgressBarProps = ProgressBaseProps & {
  style?: StyleProp<ViewStyle>;
  /** Custom styles for individual elements of the ProgressBar component */
  styles?: {
    /** Root element */
    root?: StyleProp<ViewStyle>;
    /** Progress fill element */
    progress?: StyleProp<ViewStyle>;
  };
};

const defaultIndeterminateSegmentRatio = 0.4;
const indeterminateSweepDurationMs = 1500;

export const ProgressBar = memo(
  ({
    ref: forwardedRef,
    ..._props
  }: ProgressBarProps & {
    ref?: React.Ref<View>;
  }) => {
    const mergedProps = useComponentConfig('ProgressBar', _props);
    const {
      indeterminate,
      weight = 'normal',
      progress = indeterminate ? defaultIndeterminateSegmentRatio : 0,
      color = indeterminate ? 'fgMuted' : 'bgPrimary',
      disabled,
      disableAnimateOnMount,
      testID,
      accessibilityLabel = indeterminate ? 'Loading' : undefined,
      style,
      styles,
      onAnimationEnd,
      onAnimationStart,
    } = mergedProps;
    const theme = useTheme();
    const height = getProgressSize(weight);

    const animatedProgress = useRef(new Animated.Value(disableAnimateOnMount ? progress : 0));

    const sweepProgress = useRef(new Animated.Value(0));
    const isReducedMotion = useReducedMotion();

    const [trackWidth, setTrackWidth] = useState<number>(-1);
    const isSweeping = !!indeterminate && !isReducedMotion && trackWidth > 0;

    useEffect(() => {
      if (!isSweeping) return;
      sweepProgress.current.setValue(0);
      const sweep = Animated.loop(
        Animated.timing(sweepProgress.current, {
          toValue: 1,
          duration: indeterminateSweepDurationMs,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
          isInteraction: false,
        }),
      );
      sweep.start();
      return () => sweep.stop();
    }, [isSweeping]);

    useEffect(() => {
      if (!indeterminate && trackWidth > -1) {
        onAnimationStart?.();

        Animated.timing(
          animatedProgress.current,
          convertMotionConfig({
            toValue: progress,
            ...animateProgressBaseSpec,
            useNativeDriver: true,
          }),
        )?.start(({ finished }) => {
          if (finished) onAnimationEnd?.();
        });
      }
    }, [indeterminate, progress, trackWidth, onAnimationEnd, onAnimationStart]);

    const handleLayout = useCallback((event: LayoutChangeEvent) => {
      setTrackWidth(event.nativeEvent.layout.width);
    }, []);

    const trackStyle = useMemo(() => {
      const justifyContent = I18nManager.isRTL ? ('flex-end' as const) : ('flex-start' as const);
      return [
        {
          borderRadius: 200,
          backgroundColor: theme.color.bgLine,
          height,
          overflow: 'hidden' as const,
          alignItems: 'center' as const,
          justifyContent,
        },
        style,
        styles?.root,
      ];
    }, [style, styles?.root, theme.color.bgLine, height]);

    const progressStyle = useMemo(
      () => [
        {
          opacity: trackWidth > -1 ? 1 : 0,
          transform: [
            {
              translateX: animatedProgress.current.interpolate({
                inputRange: [0, 1],
                outputRange: I18nManager.isRTL ? [trackWidth, 0] : [-trackWidth, 0],
              }),
            },
          ],
        },
        styles?.progress,
      ],
      [trackWidth, styles?.progress],
    );

    const indeterminateStyle = useMemo(() => {
      const segmentWidth = Math.max(trackWidth, 0) * progress;
      const sweepRange = I18nManager.isRTL
        ? [trackWidth, -segmentWidth]
        : [-segmentWidth, trackWidth];
      return [
        {
          position: 'absolute' as const,
          left: 0,
          width: segmentWidth,
          opacity: trackWidth > 0 ? 1 : 0,
          transform: [
            {
              translateX: isSweeping
                ? sweepProgress.current.interpolate({ inputRange: [0, 1], outputRange: sweepRange })
                : (trackWidth - segmentWidth) / 2,
            },
          ],
        },
        styles?.progress,
      ];
    }, [isSweeping, trackWidth, progress, styles?.progress]);

    return (
      <HStack
        ref={forwardedRef}
        accessible
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="progressbar"
        accessibilityValue={
          indeterminate ? undefined : { min: 0, max: 100, now: Math.round(progress * 100) }
        }
        alignItems="center"
        flexGrow={1}
        flexShrink={0}
        onLayout={handleLayout}
        style={trackStyle}
        testID={testID}
      >
        <Box
          animated
          alignItems="flex-start"
          background={!disabled ? color : 'bgLineHeavy'}
          borderRadius={200}
          flexGrow={0}
          flexShrink={0}
          height="100%"
          justifyContent="center"
          style={[
            { backgroundColor: !disabled ? theme.color[color] : theme.color.bgLineHeavy },
            indeterminate ? indeterminateStyle : progressStyle,
          ]}
          testID="cds-progress-bar"
          width={indeterminate ? undefined : '100%'}
        />
      </HStack>
    );
  },
);
