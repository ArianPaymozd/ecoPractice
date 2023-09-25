import React, { useState, useLayoutEffect, useRef } from 'react';
import { useSpring, a } from 'react-spring';
import "./CircleButton.css"

const CircleButton = (props) => {
  const { handler, text, active, customClass, fill } = props;
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);



  //this animation changes the scale of the inner circle div to fill the outer circle div with a chosen color
  const [styles, animate] = useSpring(() => ({ transform: 'scale(0)' }));

  const [move, animateMove] = useSpring(() => ({ transform: 'scale(1)' }));

  useLayoutEffect(() => {
    setWidth(ref.current.clientWidth);
    setHeight(ref.current.clientHeight);
  }, []);

  const handleOn = () => {
    animate.start({ transform: 'scale(1)' });
  };

  const handleOff = () => {
    animate.start({ transform: 'scale(0)' });
  };

  const handleClick = () => {
    animateMove.start({
      config: { clamp: true, mass: 1, tension: 500, friction: 0 },
      to: [{ transform: 'scale(0.95)' }, { transform: 'scale(1)' }],
    });
    setTimeout(() => {
      handler();
    }, [200]);
  };

  return (
    <a.div
      ref={ref}
      style={move}
      onMouseEnter={() => handleOn()}
      onMouseLeave={() => handleOff()}
      onClick={() => handleClick()}
      className={`${active ? 'input-container-active' : 'input-container'} ${customClass}`}
    >
      <a.div
        className="input-container-fill"
        style={{
          ...styles,
          height: height,
          width: width,
          backgroundColor: fill !== undefined && fill
        }}
      ></a.div>
      <div className="input-text">{text}</div>
    </a.div>
  );
};

export default CircleButton;
