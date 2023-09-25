import { useSpring, a } from '@react-spring/native';
import React from "react"

export default function Button2({
  customClass,
  text,
  handler = () => {},
  frontColor1 = "#0d98ba",
  frontColor2 = "#00FF00",
  backColor = "#93ddff",
  small = false
}) {

  const up = small ? "-3px" : "-6px"

  const hover = small ? "-1px" : "-3px"

  //this animation uses the translate y css property to move the top level div up and down over the bottom div, this gives the feeling of pressing a physical button

  const [style, api] = useSpring(
    () => ({
      config: {
        velocity: 1000,
        tension: 300,
        clamp: true
      },
      from: {
        transform: `translateY(${up})`,
        background: frontColor1
      }
    }),
    []
  );

  const handleMouseEnter = () => {
    api.start({
      transform: `translateY(${hover})`,
      background: frontColor2
    });
  };

  const handleMouseLeave = () => {
    api.start({
      transform: `translateY(${up})`,
      background: frontColor1
    });
  };

  const handleMouseDown = () => {
    api.start({
      transform: `translateY(0px)`
    });
    handler()
  };

  const handleMouseUp = () => {
    api.start({
      transform: `translateY(${hover})`
    });
  };

  return (
    <div style={{background: backColor}} className={`button ${customClass}`}>
      <a.div
        onMouseUp={() => handleMouseUp()}
        onMouseDown={() => handleMouseDown()}
        onMouseEnter={() => handleMouseEnter()}
        onMouseLeave={() => handleMouseLeave()}
        style={{...style, width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center"}}
        className={`top-half-${customClass}`}
      >
        {text}
      </a.div>
    </div>
  );
}
