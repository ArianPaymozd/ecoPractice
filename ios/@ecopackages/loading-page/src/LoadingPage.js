import React from 'react';
import './LoadingPage.css';
import EAAnimation from './EAAnimation';

const LoadingPage = (props) => {

  return (
    <div className="loading-page">
      <div className="loading-wrapper">
        <div>
          <EAAnimation />
        </div>
        <div>{/* <PropagateLoader color={'#ffffff'} size={15} /> */}</div>
      </div>
    </div>
  );
};

export default LoadingPage;
