import { useState } from 'react';
import React from 'react';
import { Path } from 'react-native-svg';
import { Svg, SvgCss, Path } from 'react-native-svg';

function useAnimatedPath({ toggle, delay }) {
  const [length, setLength] = useState(null);
  const animatedStyle = {
    strokeDashoffset: length,
    strokeDasharray: length,
    delay,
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
  const animatedStyle = useAnimatedPath({ toggle, delay });
  // const animationFillStyle = useSpring({
  //   fill: color,
  //   fillOpacity: toggle ? 1 : 0,
  //   delay: fillDelay,
  // });
  return (
    <Path
      {...animatedStyle}
      style={{
        // ...animationFillStyle,
        ...animatedStyle.style,
      }}
      stroke={color}
      strokeWidth="15"
      d={d}
    />
  );
}

export default Letter;
