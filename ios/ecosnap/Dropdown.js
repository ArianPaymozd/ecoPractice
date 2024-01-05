import React, { useState } from 'react';
import CircleButton from 'circle-button';
import calendar from './assets/calendar.svg';
import Button from 'button';
import { useSpring, a } from 'react-spring';

const Dropdown = ({ children, elements, title, height, customClass }) => {
  const [open, setOpen] = useState(false);
  const vh = `${height}vh`;
  const optionStyles = useSpring({
    opacity: open ? 1 : 0,
    height: open ? vh : '0em',
  });
  return (
    <div className={`manual-date-container ${customClass}`}>
      <span className='datepicker-toggle'>
        <span className='datepicker-toggle-button'>
          <CircleButton
            handler={() => setOpen(!open)}
            customClass='upload-button'
            text={<img src={calendar} alt='calendar' />}
          />
        </span>
        <a.div style={optionStyles} className='date-button-input'>
          {open ? children : null}
        </a.div>
      </span>
      <p>{title}</p>
    </div>
  );
};

export default Dropdown;
