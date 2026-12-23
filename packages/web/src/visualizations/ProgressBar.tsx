import React, { forwardRef, memo } from 'react';
import { animateProgressBaseSpec } from '@coinbase/cds-common/animation/progress';
import type { ThemeVars } from '@coinbase/cds-common/core/theme';
import type { SharedAccessibilityProps } from '@coinbase/cds-common/types/SharedAccessibilityProps';
import type { SharedProps } from '@coinbase/cds-common/types/SharedProps';
import type { Weight } from '@coinbase/cds-common/types/Weight';
import { getProgressSize } from '@coinbase/cds-common/visualizations/getProgressSize';
import { css } from '@linaria/core';
import { m as motion } from 'framer-motion';

import { cx } from '../cx';
import { useComponentConfig } from '../hooks/useComponentConfig';
import { Box } from '../layout/Box';
import { HStack } from '../layout/HStack';
import type { HintMotionBaseProps } from '../motion/types';
import { useMotionProps } from '../motion/useMotionProps';
import { isRtl } from '../utils/isRtl';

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
  style?: React.CSSProperties;
  className?: string;
  /** Custom styles for individual elements of the ProgressBar component */
  styles?: {
    /** Root element */
    root?: React.CSSProperties;
    /** Progress fill element */
    progress?: React.CSSProperties;
  };
  /** Custom class names for individual elements of the ProgressBar component */
  classNames?: {
    /** Root element */
    root?: string;
    /** Progress fill element */
    progress?: string;
  };
};

const MotionBox = motion(Box);

const boxCss = css`
  contain: content;
`;

const indeterminateSegmentRatioVar = '--progressBar-segmentRatio';

const indeterminateCss = css`
  animation: progressBarIndeterminateSweep 1500ms ease-in-out infinite;

  @keyframes progressBarIndeterminateSweep {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(calc(100% / var(--progressBar-segmentRatio)));
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transform: translateX(calc((100% / var(--progressBar-segmentRatio) - 100%) / 2));
  }
`;

const indeterminateRtlCss = css`
  animation-name: progressBarIndeterminateSweepRtl;

  @keyframes progressBarIndeterminateSweepRtl {
    0% {
      transform: translateX(100%);
    }
    100% {
      transform: translateX(calc(-100% / var(--progressBar-segmentRatio)));
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transform: translateX(calc((100% - 100% / var(--progressBar-segmentRatio)) / 2));
  }
`;

export const ProgressBar = memo(
  forwardRef((_props: ProgressBarProps, forwardedRef: React.ForwardedRef<HTMLDivElement>) => {
    const mergedProps = useComponentConfig('ProgressBar', _props);
    const {
      indeterminate,
      weight = 'normal',
      progress = indeterminate ? 0.4 : 0,
      color = indeterminate ? 'fgMuted' : 'bgPrimary',
      disabled,
      disableAnimateOnMount,
      testID,
      accessibilityLabel = indeterminate ? 'Loading' : undefined,
      style,
      styles,
      className,
      classNames,
      onAnimationEnd,
      onAnimationStart,
    } = mergedProps;
    const height = getProgressSize(weight);

    // start position of the progress bar on mount
    const initialTranslateX = isRtl() ? 100 : -100;

    const translateX = isRtl() ? 100 - progress * 100 : -100 + progress * 100;

    const motionProps = useMotionProps({
      style: {
        originX: isRtl() ? 'right' : 'left',
      },
      animate: {
        x: `${translateX}%`,
        opacity: 1,
      },
      transition: animateProgressBaseSpec,
      initial: !progress || disableAnimateOnMount ? false : { x: `${initialTranslateX}%` }, // skip initial animation if no progress or disableAnimateOnMount is true
    });

    return (
      <HStack
        ref={forwardedRef}
        accessibilityLabel={accessibilityLabel}
        alignItems="center"
        {...(indeterminate
          ? {}
          : { 'aria-valuemax': 100, 'aria-valuemin': 0, 'aria-valuenow': progress * 100 })}
        background="bgLine"
        borderRadius={200}
        className={cx(boxCss, className, classNames?.root)}
        flexGrow={1}
        flexShrink={0}
        height={height}
        justifyContent={isRtl() ? 'flex-end' : 'flex-start'}
        overflow="hidden"
        role="progressbar"
        style={{ ...style, ...styles?.root }}
        testID={testID}
      >
        {indeterminate ? (
          <Box
            background={disabled ? 'bgLineHeavy' : color}
            borderRadius={200}
            className={cx(indeterminateCss, isRtl() && indeterminateRtlCss, classNames?.progress)}
            flexGrow={0}
            flexShrink={0}
            height="100%"
            style={
              {
                [indeterminateSegmentRatioVar]: progress,
                ...styles?.progress,
              } as React.CSSProperties
            }
            testID="cds-progress-bar"
            width={`${progress * 100}%`}
          />
        ) : (
          <MotionBox
            alignItems="center"
            animate={motionProps.animate}
            background={disabled ? 'bgLineHeavy' : color}
            borderRadius={200}
            className={classNames?.progress}
            flexGrow={0}
            flexShrink={0}
            height="100%"
            initial={motionProps.initial}
            justifyContent="flex-start"
            onAnimationComplete={onAnimationEnd}
            onAnimationStart={onAnimationStart}
            opacity={disableAnimateOnMount ? 1 : 0}
            style={{ ...motionProps.style, ...styles?.progress }}
            testID="cds-progress-bar"
            transition={motionProps.transition}
            width="100%"
          />
        )}
      </HStack>
    );
  }),
);
