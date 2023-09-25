import React from 'react';
import './TextField.css';

const TextField = (props) => {
  const {
    string,
    stringHandler,
    customClass,
    handlerString,
    placeholder,
    textarea = false
  } = props;


  return (
  <>
    {!textarea ? <input
      onChange={(e) => handlerString !== undefined && handlerString.length > 0 ? stringHandler(e.target.value, handlerString) : stringHandler(e.target.value)}
      type="text"
      className={`text-field ${customClass}`}
      defaultValue={string}
      placeholder={placeholder !== undefined && placeholder.length > 0 ? placeholder : null}
    />
    : <textarea
      onChange={(e) => handlerString !== undefined && handlerString.length > 0 ? stringHandler(e.target.value, handlerString) : stringHandler(e.target.value)}
      type="text"
      className={`text-field ${customClass}`}
      defaultValue={string}
      placeholder={placeholder !== undefined && placeholder.length > 0 ? placeholder : null}
    />}
  </>
  );
};

export default TextField;
