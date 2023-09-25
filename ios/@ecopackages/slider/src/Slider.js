import React, { useState } from 'react';
import { useSpring, a } from 'react-spring';

const Slider = (props) => {
  const { on, setOn, small } = props
  const [hover, setHover] = useState(false);
  const hoverLeft = small === true ? '14px' : '25px'
  const noHoverLeft = small === true ? '17px' : '34px'
  const hoverWidth = small === true ? '1.2em' : '2.5em'
  const noHoverWidth = small === true ? '1em' : '2em'
  let left = hover ? hoverLeft : noHoverLeft;

  //this animation works in the same way as the delete slider, except from the left
  const sliderStyle = useSpring({
    backgroundColor: on ? '#8bd2fc' : '#c4c4c4',
  });

  const sliderButtonStyle = useSpring({
    width: !hover ? noHoverWidth : hoverWidth,
    left: !on ? '2px' : left,
  });
  return (
    <a.div style={sliderStyle} className={small === true ? "slider-small" : "slider"}>
      <a.div
        onMouseEnter={() => setHover(true)}
        onTouchStart={() => setHover(true)}
        onTouchEnd={() => setHover(false)}
        onMouseLeave={() => setHover(false)}
        style={sliderButtonStyle}
        onClick={() => setOn()}
        className={small === true ? "slider-button-small" : "slider-button"}
      ></a.div>
    </a.div>
  );
};

export default Slider;
