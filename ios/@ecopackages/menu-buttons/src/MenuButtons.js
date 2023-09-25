import { useSpring, useChain, a, useSpringRef } from "react-spring";
import { createRef, useEffect, useRef, useState } from "react";

export default function MenuButtons(props) {
    const {buttons, color, handler, padding, customClass, active} = props
  const refs = useRef([]);

  refs.current = buttons.map((element, i) => refs.current[i] ?? createRef());

  const [top, setTop] = useState();
  const [left, setLeft] = useState();
  const [height, setHeight] = useState();
  const [width, setWidth] = useState();
  const [leftProgress, setLeftProgress] = useState(false);

  // this animation positions an inner circle div behind the chosen menue option to indicate the current selected option

  const smallerRef = useSpringRef();

  const smaller = useSpring({
    ref: smallerRef,
    to: {
      transform: leftProgress ? "scale(1)" : "scale(0.6)",
      boxShadow: leftProgress ? "1px 1px 7px 1px #b6b6b6" : "0 0 0 0 #b6b6b6"
    }
  });

  const biggerRef = useSpringRef();

  const bigger = useSpring({
    ref: biggerRef,
    to: {
      height: height,
      width: width
    }
  });

  const moveRef = useSpringRef();

  const move = useSpring({
    ref: moveRef,
    to: {
      position: "fixed",
      backgroundColor: color,
      top: top,
      left: left,
    }
  });

  useChain([smallerRef, moveRef, biggerRef], [0, 0.2, 0.25]);

  useEffect(() => {
    handleClick(refs.current[0].current, 0)
  }, [])

  const handleClick = (elem, idx) => {
    setLeftProgress(false);
    const data = elem.getBoundingClientRect();
    setTop(data.top);
    setLeft(data.left);
    setHeight(data.height);
    setWidth(data.width);
    setTimeout(() => {
      setLeftProgress(true);
      handler(idx)
    }, [500]);
  };
  return (
    <div style={{ display: "flex", position: "relative" }} className={customClass}>
      <a.div
        style={{
          ...move,
          ...smaller,
          ...bigger,
          borderRadius: "50px"
        }}
      ></a.div>
      {buttons.map((element, i) => (
        <div
          style={{ padding: padding, position: "relative", zIndex: 5 }}
          key={i}
          ref={refs.current[i]}
          onClick={() => handleClick(refs.current[i].current, i)}
        >
          {element}
        </div>
      ))}
    </div>
  );
}

