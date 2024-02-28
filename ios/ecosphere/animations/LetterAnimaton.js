import { useEffect, useRef, useState } from 'react';
import React from 'react';
import Animated, {
  interpolateColor,
  useAnimatedProps,
  useSharedValue,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import { Svg, SvgCss, Path } from 'react-native-svg';
import * as path from 'svg-path-properties';

function useAnimatedPath({ toggle, delay, length }) {
  const lengthVal = useSharedValue(length);
  const animatedStyle = useAnimatedProps(() => {
    return {
      strokeDashoffset: withDelay(
        delay,
        withSpring(toggle ? 0 : lengthVal.value, { mass: 5, damping: 1000, stifness: 300 })
      ),
      strokeDasharray: withDelay(delay, withSpring(lengthVal.value, { mass: 5, damping: 1000, stifness: 300 })),
    };
  });

  return {
    animatedProps: animatedStyle,
    // ref: (ref) => {
    //   // The ref is `null` on component unmount
    //   if (ref) {
    //     console.log("LENGTH", ref.getTotalLength())
    //     length.value += ref.getTotalLength();
    //   }
    // },
  };
}

function Letter({ color, background, d, toggle, delay, fillDelay, loader, progress, loop = false }) {
  const toggleRef = useRef(null);
  toggleRef.current = toggle;
  const properties = path.svgPathProperties(d);
  const length = properties.getTotalLength();
  const lengthVal = useSharedValue(length);
  const fillProgress = useSharedValue(0);
  const AnimatedPath = Animated.createAnimatedComponent(Path);
  useEffect(() => {
    if (loader) {
      if (progress === 1) {
        setTimeout(() => {
          fillProgress.value = withSpring(1, { mass: 5, damping: 1000, stifness: 300 });
        }, 500);
      }
    } else {
      if (loop) {
        if (toggleRef.current) {
          setTimeout(() => {
            fillProgress.value = withSpring(1, { mass: 5, damping: 1000, stifness: 300 });
          }, fillDelay);
        } else {
          fillProgress.value = withSpring(0, { mass: 5, damping: 1000, stifness: 300 });
        }
      } else {
        setTimeout(() => {
          fillProgress.value = withSpring(1, { mass: 5, damping: 1000, stifness: 300 });
        }, fillDelay);
      }
    }
  }, [toggle]);

  useEffect(() => {
    if (loader) {
      withSpring(toggle ? lengthVal.value * (1 - progress) : lengthVal.value, {
        mass: 5,
        damping: 1000,
        stifness: 300,
      });
    }
  }, [progress]);
  const animationFillStyle = useAnimatedProps(() => {
    return {
      strokeDashoffset: withDelay(
        delay,
        withSpring(
          toggle ?
            loader ? lengthVal.value * (1 - progress)
            : 0
          : lengthVal.value,
          { mass: 5, damping: 1000, stifness: 300 }
        )
      ),
      strokeDasharray: withDelay(delay, withSpring(lengthVal.value, { mass: 5, damping: 1000, stifness: 300 })),
      fill: interpolateColor(fillProgress.value, [0, 1], ['transparent', color]),
      // strokeDasharray: animatedStyle.animatedProps.strokeDasharray,
      // strokeDashoffset: animatedStyle.animatedProps.strokeDashoffset,
    };
  });
  return (
    <AnimatedPath
      // {...animatedStyle}
      animatedProps={animationFillStyle}
      // fill={color}
      fillOpacity={1}
      stroke={color}
      strokeWidth='1'
      d={d}
    />
  );
}

export default Letter;
