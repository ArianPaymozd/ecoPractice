import { a } from "react-spring";
import React from "react"

export default function SecondaryNav({
  elements,
  secondaryFade
}) {

  return (
    <a.div className='catalog-util-nav' style={secondaryFade}>
      {elements}
    </a.div>
  );
}
