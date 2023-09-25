import { useSpring, a } from "react-spring";
import React from "react"
import eaLogo from './Eco-logo-short2.png';

export default function MainNav({
  options,
  omnibarHoverState,
  omnibarSelectionState,
  setOmnibarHoverState,
  selectHandler = () => {}
}) {

  const renderOptions = options.map((option, idx) => {
    return (
      <div
        className='omnibar-item'
        onClick={() => selectHandler(option.name)}
        onMouseEnter={() => setOmnibarHoverState(option.name)}
        onMouseLeave={() => setOmnibarHoverState(null)}
      >
        <div className='pill-wrapper'>
          <span
            className={`pill ${
              omnibarSelectionState === option.name
                ? 'pill-selection'
                : omnibarHoverState === option.name
                ? 'pill-hover'
                : ''
            }`}
          >
            &nbsp;
          </span>
        </div>
        {option.icon}
      </div>
    )
  })
  return (
    <div className='catalog-omnibar-nav'>
        <img src={eaLogo} alt='EA Logo' className='ea-logo' />
        {/* <EAAnimation customClass="ea-logo" /> */}
        {renderOptions}
      </div>
  );
}
