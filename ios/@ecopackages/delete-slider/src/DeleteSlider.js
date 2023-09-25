import React, { useState } from 'react';
import { useSpring, animated } from 'react-spring';
import X from './x.svg';
import "./DeleteSlider.css"

const DeleteSlider = (props) => {
  const { handler, content, height, width } = props;
  const [moved, setMoved] = useState(0);
  const [down, setDown] = useState(false);
  const [touch, setTouch] = useState(false);
  const [startX, setStartX] = useState(0);

  let x;

  //this animation changes the absolute positioning of the inner div to allow a slide to delete functionality, the "right" position is matched to the position of the cursor on the screen

  const contentStyle = useSpring({
    right: `${moved}em`,
    top: '0em',
    height: `${height}em`,
    width: `${width}em`,
    position: 'absolute',
    backgroundColor: 'white',
    zIndex: 5,
  });

  const handleDown = (e) => {
    x = e.clientX;
    setStartX(e.clientX);
    setDown(true);
  };

  const handleTouchDown = (e) => {
    x = e.touches[0].clientX;
    setStartX(e.touches[0].clientX);
    setTouch(true);
  };

  const handleUp = () => {
    if (moved < 2.5) setMoved(0);
    if (moved >= 2.5) {
      setMoved(3);
    }
    setDown(false);
    setTouch(false);
    setStartX(0);
    x = 0;
  };

  const handleMove = (e) => {
    if (!down && !touch) return;
    x = touch ? e.touches[0].clientX : e.clientX;
    if (moved >= 0 && moved <= 3) setMoved((startX - x) / 16);
  };

  const handleDelete = () => {
    handler();
  };

  return (
    <div
      onMouseLeave={(e) => handleUp()}
      onMouseUp={(e) => handleUp()}
      onMouseMove={(e) => handleMove(e)}
      onMouseDown={(e) => handleDown(e)}
      onTouchEnd={(e) => handleUp()}
      onTouchMove={(e) => handleMove(e)}
      onTouchStart={(e) => handleTouchDown(e)}
      className="delete-slider"
      style={{
        position: 'relative',
        height: `${height}em`,
        width: `${width}em`,
        overflowX: 'hidden',
        overflowY: 'auto',
        margin: '0px auto',
      }}
    >
      <animated.div style={contentStyle}>
        {content}
        <div style={{height: `${height}em`}} className="dots" onClick={() => setMoved(moved === 3 ? 0 : 3)}>

        </div>
      </animated.div>
      <div
        onClick={() => handleDelete()}
        style={{
          height: `${height}em`,
          width: '3em',
          backgroundColor: 'red',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'absolute',
          right: '0em',
        }}
      >
        <img
          stye={{
            height: `${height}em`,
            width: '3em',
          }}
          src={X}
          alt="delete"
        />
      </div>
    </div>
  );
};

export default DeleteSlider;
