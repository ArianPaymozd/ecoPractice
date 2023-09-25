import { useState } from 'react';
import React from 'react';
import { useSpring, a } from '@react-spring/native';
import { Path } from 'react-native-svg';

function Letter({ color, background, d, toggle, delay, fillDelay }) {
  function useAnimatedPath({ toggle, delay }) {
    const [length, setLength] = useState(null);
    const animatedStyle = useSpring({
      config: { mass: 5, tension: 1000, friction: 300 },
      strokeDashoffset: toggle ? 0 : length,
      strokeDasharray: length,
      delay,
    });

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

  const animatedStyle = useAnimatedPath({ toggle, delay });
  const animationFillStyle = useSpring({
    fill: color,
    fillOpacity: toggle ? 1 : 0,
    delay: fillDelay,
  });
  return (
    <Path
      {...animatedStyle}
      // style={{
      //   ...animationFillStyle,
      //   ...animatedStyle.style,
      // }}
      stroke={color}
      strokeWidth={15}
      d={d}
    />
  );
}

export default Letter;
