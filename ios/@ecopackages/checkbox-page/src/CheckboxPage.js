import React from 'react';
import './CheckboxPage.css';

const Checkboxpage = (props) => {
  const {
    descriptions,
    textfield,
    left,
    checks,
    checkHandler,
    stringHandler
  } = props;

  const handleCheck = (idx, checks) => {
    const bool = !checks[idx];
    checks.splice(idx, 1, bool);
    checkHandler(checks);
  };


  const renderCheckboxes = descriptions.map((description, idx) => {
    return (
      <div className="checkbox-one-container" key={idx}>
        {left ? null : (
          <span className="checkbox-page-description">{description}</span>
        )}
        <div className="useless"></div>
        <input
          className='checkbox'
          type='checkbox'
          value={checks[idx]}
          checked={checks[idx]}
          onChange={() => handleCheck(idx, checks)}
        />
        {!left ? null : (
          <span className="checkbox-page-description">{description}</span>
        )}
      </div>
    );
  });

  return (
    <div className="check-page">
      <div className="checkbox-page">{renderCheckboxes}</div>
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

export default Checkboxpage;
