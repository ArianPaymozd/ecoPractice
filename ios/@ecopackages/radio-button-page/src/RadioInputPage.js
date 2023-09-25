import React, { useEffect } from 'react';
import './RadioInputPage.css';

const RadioInputpage = (props) => {
  const {
    descriptions,
    textField,
    grid,
    radioHandler,
    checked,
    string,
    stringHandler,
    letter
  } = props;

  const intToChar = (int) => {
    const code = 'a'.charCodeAt(0);
    return String.fromCharCode(code + int).toUpperCase();
  }

  const renderRadioButtons = descriptions !== undefined && descriptions.map((description, idx) => {
    return (
      <div className="radio-input-container" key={idx}>
        <div className='input-letter-container'>
        <input
          onChange={() => radioHandler(idx)}
          checked={checked === idx}
          type="radio"
          id={idx}
          className="radio-input"
          value={idx}
          name={`radio${idx}`}
        />
        {letter ? <h3 className="letter-rating" >{intToChar(idx)}:</h3> : null}
        </div>
        <label htmlFor={idx} className="radio-input-description">
          {description}
        </label>
      </div>
    );
  });

  return (
    <div className="radio-page">
      <form className={grid ? 'radio-input-page-grid' : 'radio-input-page'}>
        {renderRadioButtons}
      </form>
      {textField ? (
        <input
          type="text"
          value={string}
          onChange={(e) => stringHandler(e.target.value)}
          className="radio-page-text-field"
          id="outlined-basic"
          placeholder="Comments"
        />
      ) : null}
    </div>
  );
};

export default RadioInputpage;
