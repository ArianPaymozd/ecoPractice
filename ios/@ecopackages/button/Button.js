import React, { useState, useLayoutEffect, useRef } from 'react';
import { useSpring, animated } from '@react-spring/native';

const Button = (props) => {
  const { handler, text, customClass, fill, moveButton, square } = props;
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  //this animation changes the width of the inner div from 0 to the width of the outer div, this creates an animation that fills the outer div with a chosen color from left to right
  const [styles, animate] = useSpring(() => ({
    config: { clamp: true, mass: 5, tension: 500, friction: 0 },
    to: { width: 0 },
  }));

  const [move, animateMove] = useSpring(() => ({ transform: 'scale(1)' }));

  useLayoutEffect(() => {
    setWidth(ref.current.clientWidth);
    setHeight(ref.current.clientHeight);
  }, []);

  const handleOn = () => {
    animate.start({ width: width });
  };

  const handleOff = () => {
    animate.start({ width: 0 });
  };

  const handleClick = () => {
    if (moveButton === undefined) {
      animateMove.start({
        config: { clamp: true, mass: 1, tension: 500, friction: 0 },
        to: [{ transform: 'scale(0.95)' }, { transform: 'scale(1)' }],
      });

      setTimeout(() => {
        handler();
      }, 250);
    } else {
      handler();
    }
  };

  return (
    <animated.div
      ref={ref}
      style={{ ...move, zIndex: 1, position: 'relative' }}
      onMouseEnter={() => handleOn()}
      onMouseLeave={() => handleOff()}
      onClick={() => handleClick()}
      className={customClass !== undefined ? customClass : 'button'}
    >
      <animated.div
        style={{
          ...styles,
          zIndex: -1,
          height: height,
          backgroundColor: fill ? fill : '#8BD2FC',
          position: 'absolute',
          left: 0,
          borderRadius: square ? '0px' : '2px',
        }}
      ></animated.div>
      <div style={{ zIndex: 10 }}>{text}</div>
    </animated.div>
  );
};

export default Button;
