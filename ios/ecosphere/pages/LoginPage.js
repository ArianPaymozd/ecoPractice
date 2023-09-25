import React, { useEffect, useState } from 'react';

import Background from '../assets/darkecoheaderphoto.jpg';
import { useGlobalState } from '../Context';
import LogoAnimation from '../animations/LogoAnimation';
import { 
  FaUser, FaEnvelope, FaLock, FaTwitterSquare,
  FaLinkedin, FaInstagramSquare
} from 'react-icons/fa';
// import Button from '../../@ecopackages/button/Button';
import { checkOrg, loginUserFetch, signUpUserFetch } from '../helpers/fetchHelpers';
import { handleSubmit, handleKeyPress } from '../helpers/loginHelpers.js';
import Button2 from '../../@ecopackages/button-2/src/Button2';

const LoginPage = (props) => {
  const {
    userEmail,
    password,
    confirmPassword,
    setAuthState,
    setPassword,
    setConfirmPassword,
    setUserEmail,
    setPageState,
    setOrgCode,
    setOrgs,
    setFirstName,
    setLastName,
    setLicense
  } = useGlobalState();

  const [showError, setShowError] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [formState, setFormState] = useState(true)

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    if (query.get('verify')) {
      setShowError(true)
      setErrorMessage("Please Validate Your Email")
    }
  }, [])


  return (<div className='grid'>
  <div className='login-header-wrapper'>
    <div className='grid-item-centered'>
      <LogoAnimation />
    </div>
  </div>
  <div className='login-decor-wrapper'></div> 
  { formState ? (
    <div className='login-main-wrapper'>
      <div><p style={{color: 'white'}}>welcome back!</p></div>
      <div>
        <span style={{color: 'white', fontSize: '2em'}}>
          Good to have you back. Please sign into EcoAnalytics!
        </span>
      </div>
    </div>
  ) : (
    <div className='login-main-wrapper'>
      <div><p style={{color: 'white'}}>welcome</p></div>
      <div>
        <span style={{color: 'white', fontSize: '2em'}}>
          Fill out the form to sign up for EcoAnalytics!
        </span>
      </div>
    </div>
  )}
  { formState ? (
    <div className='login-form-wrapper'>
      <div className='login-email-input'>
        <input className="login-input" placeholder='E-mail Address' type='text'
        onChange={(e) => setUserEmail(e.target.value)}/>
        <FaEnvelope />
      </div>
      <div className='login-password-input'>
        <input className="login-input" placeholder='Password' type='password'
        onChange={(e) => setPassword(e.target.value)}/>
        <FaLock />
      </div>
      <div className='login-remember-container'>
        <input className='login-remember-chkbox' type='checkbox' />
        <span> Remember Me</span>
      </div>
      <div className="login-error-msg">
        {errorMessage}
      </div>
      {/* <button className='login-loginsubmit-btn' 
            onClick={() => handleSubmit(userEmail, password, setShowError, setErrorMessage, formState, showError, setOrgCode, setPageState, confirmPassword, setAuthState, setOrgs, setFirstName, setLastName)}>Log In</button> */}
        <Button2 frontColor1="#92dcff" frontColor2="#94eaff" backColor="#7ac6e9" text="Log In" customClass="signup-signupsubmit-btn-trial" handler={() => handleSubmit(userEmail, password, setShowError, setErrorMessage, formState, showError, setOrgCode, setPageState, confirmPassword, setAuthState, setOrgs, setFirstName, setLastName)} />
      {/* <button
        className='login-switchsignup-btn'
        onClick={() => setFormState(formState => !formState)}
      >
        Sign Up
      </button> */}
    </div>
  ) : (
    <div className='login-form-wrapper'>
      <div className='signup-firstname-input'>
        <input className="login-input" placeholder='First Name' type='text'/>
        <FaUser />
      </div>
      <div className='signup-lastname-input'>
        <input className="login-input" placeholder='Last Name' type='text'/>
        <FaUser />
      </div>
      <div className='signup-email-input'>
        <input className="login-input" placeholder='E-mail Address' type='text'
        onChange={(e) => setUserEmail(e.target.value)}/>
        <FaEnvelope />
      </div>
      <div className='signup-password-input'>
        <input className="login-input" placeholder='Password' type='password'
        onChange={(e) => setPassword(e.target.value)}/>
        <FaLock />
      </div>
      <div className='signup-confirmpass-input'>
        <input className="login-input" placeholder='Confirm Password' type='password'
        onChange={(e) => setConfirmPassword(e.target.value)}/>
        <FaLock />
      </div>
      <div className='signup-tos-container'>
        <input className='signup-tos-chkbox' type='checkbox' />
        <span> I agree to the 
          <a className="login-link" href='#'> terms of service</a>
        </span>
      </div>
      {/* <button className='signup-signupsubmit-btn'
            onClick={() => handleSubmit(userEmail, password, setShowError, setErrorMessage, formState, showError, setOrgCode, setPageState, confirmPassword, setAuthState)}>Sign Up</button> */}
        <Button2 frontColor1="#92dcff" frontColor2="#94eaff" backColor="#7ac6e9" text="Sign Up" customClass="signup-signupsubmit-btn-trial" handler={() => handleSubmit(userEmail, password, setShowError, setErrorMessage, formState, showError, setOrgCode, setPageState, confirmPassword, setAuthState)} />
      <button 
        className='signup-switchlogin-btn'
        onClick={() => setFormState(formState => !formState)}
      >
        Log In
      </button>
    </div>
  )}
  <div className='login-footer-div'>
    <span style={{fontSize: '0.6em'}}>
      Copyright &copy; {new Date().getFullYear()} EcoAnalytics | All Rights Reserved | <a className="login-link" href='#'> Privacy Policy</a>
    </span>
  </div>
  <div className='login-socials-div'>
    <FaLinkedin size='2em' style={{margin: '0 0.2em'}} />
    <FaTwitterSquare size='2em' style={{margin: '0 0.2em'}} />
    <FaInstagramSquare size='2em' style={{margin: '0 0.2em'}} />
  </div>
</div>
  );
};

// LoginPage.propTypes = {
//   setAuthState: PropTypes.func.isRequired
// }

export default LoginPage;
