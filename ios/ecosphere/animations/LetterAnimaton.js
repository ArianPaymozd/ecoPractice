import { useState } from 'react';
import React from 'react';
import { withDelay, withSpring } from 'react-native-reanimated';
import { Path } from 'react-native-svg';
import { Svg, SvgCss, Path } from 'react-native-svg';

function useAnimatedPath({ toggle, delay }) {
  const [length, setLength] = useState(null);
  const animatedStyle = {
    strokeDashoffset: withDelay(delay, withSpring(toggle ? 0 : length, { mass: 5, damping: 1000, stifness: 300 })),
    strokeDasharray: withDelay(delay, withSpring(length, { mass: 5, damping: 1000, stifness: 300 })),
  };

  return {
    style: animatedStyle,
    ref: (ref) => {
      // The ref is `null` on component unmount
      if (ref) {
        setLength(ref.getTotalLength());
      }
    },
  };
}

function Letter({ color, background, d, toggle, delay, fillDelay }) {
  const AnimatedPath = Animated.createAnimatedComponent(Path);
  const animatedStyle = useAnimatedPath({ toggle, delay });
  const animationFillStyle = {
    fill: withDelay(fillDelay, withSpring(color)),
    fillOpacity: withDelay(fillDelay, withSpring(toggle ? 1 : 0)),
  };
  return (
    <AnimatedPath
      {...animatedStyle}
      animatedProps={{
        ...animationFillStyle,
        ...animatedStyle.style,
      }}
      stroke={color}
      strokeWidth="15"
      d={d}
    />
  );
}

export default Letter;
