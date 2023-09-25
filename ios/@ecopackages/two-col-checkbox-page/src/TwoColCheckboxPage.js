import React from 'react';
import './CheckboxPage.css';

const TwoColCheckboxpage = (props) => {
  const {
    descriptions,
    textfield,
    two,
    left,
    col1,
    col2,
    col1CheckString,
    col2CheckString,
    labelDescription,
    checks,
    checksHandler,
    col2Checks,
    stringHandler
  } = props;

  const handleCheck = (idx, checks, checkString, col2Checks, col2CheckString) => {
    const bool = !checks[idx];
    checks.splice(idx, 1, bool);
    if (col2Checks !== undefined) {
      checksHandler(checks, checkString, col2Checks, col2CheckString, idx, bool)
    } else {
      checksHandler(checks, checkString)
    }
  };

  const renderCheckboxes = descriptions.map((description, idx) => {
    return (
      <div
        className={two ? 'checkbox-container' : 'checkbox-one-container'}
        key={idx}
      >
        {left ? null : (
          <span className="checkbox-page-description">{description}</span>
        )}
        <input
          type='checkbox'
          className='checkbox'
          value={checks[idx]}
          checked={checks[idx]}
          onChange={() => handleCheck(idx, checks, col1CheckString, col2Checks, col2CheckString)}
        />
        <input
          type='checkbox'
          className='checkbox'
          value={col2Checks[idx] && checks[idx]}
          checked={col2Checks[idx] && checks[idx]}
          onChange={() => handleCheck(idx, col2Checks, col2CheckString)}
          disabled={!checks[idx]}
        />
        {!left ? null : (
          <span className="checkbox-page-description">{description}</span>
        )}
      </div>
    );
  });

  return (
    
    <div className="check-page">
      <div className="checkbox-page">
        <div className="col-descriptions">
          <p className="col-description">{col1}</p>
          <p className="col-description">{col2}</p>
          <p className="label-description">{labelDescription}</p>
        </div>
        {renderCheckboxes}
      </div>
      {textfield ? (
        <input
          type="text"
          onChange={(e) => stringHandler(e.target.value)}
          className="checkbox-page-text-field"
          id="outlined-basic"
          placeholder="Comments"
        />
      ) : null}
    </div>
  );
};

export default TwoColCheckboxpage;
