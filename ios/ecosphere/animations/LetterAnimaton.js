import { useEffect, useRef } from 'react';
import React from 'react';
import { Platform } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedProps,
  useSharedValue,
  withDelay,
  withSpring,
  createAnimatedPropAdapter,
  processColor
} from 'react-native-reanimated';
import { Path } from 'react-native-svg';
import * as path from 'svg-path-properties';

function Letter({ color, d, toggle, delay, fillDelay, loader, progress, loop = false }) {
  const toggleRef = useRef(null);
  toggleRef.current = toggle;
  const properties = path.svgPathProperties(d);
  const length = properties.getTotalLength();
  const lengthVal = useSharedValue(length);
  const offsetVal = useSharedValue(lengthVal.value);
  const arrayVal = useSharedValue(0);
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
    offsetVal.value = withDelay(
      delay,
      withSpring(
          loader ? lengthVal.value * (1 - progress)
          : 0
        ,
        { mass: 5, damping: 1000, stifness: 300 }
      )
    )

  }, [])


  useEffect(() => {
    if (loader) {
      withSpring(toggle ? lengthVal.value * (1 - progress) : lengthVal.value, {
        mass: 5,
        damping: 1000,
        stifness: 300,
      });
    }
  }, [progress]);


  const adapter = createAnimatedPropAdapter(
    (props) => {
      if (Object.keys(props).includes('fill')) {
        props.fill = {type: 0, payload: processColor(props.fill)}
      }
    }, ['fill'])
    
  const animationFillStyle = Platform.OS === 'ios' ?  useAnimatedProps(() => {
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
    };
  })
    : useAnimatedProps(() => {
      return {
        strokeDashoffset: parseInt(offsetVal.value),
        strokeDasharray: parseInt(withDelay(delay, withSpring(lengthVal.value, { mass: 5, damping: 1000, stifness: 300 }))),
        fill: interpolateColor(fillProgress.value, [0, 1], ['transparent', color]),
      };
    }
    , [], adapter);
  return <AnimatedPath animatedProps={animationFillStyle} fillOpacity={1} stroke={color} strokeWidth='1' d={d} />;
}

export default Letter;