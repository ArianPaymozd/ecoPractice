import { useState } from 'react';
import React from 'react';
import { useSpring, a } from 'react-spring';

function useAnimatedPath({ toggle, delay }) {
  const [length, setLength] = useState(null);

  //this animation uses svg properties to draw an svg on the screen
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

function Letter({ color, background, d, toggle, delay, fillDelay }) {
  const animatedStyle = useAnimatedPath({ toggle, delay });
  const animationFillStyle = useSpring({
    fill: color,
    fillOpacity: toggle ? 1 : 0,
    delay: fillDelay,
  });
  return (
    <a.path
      {...animatedStyle}
      style={{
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
