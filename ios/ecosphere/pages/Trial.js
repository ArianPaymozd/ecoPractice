import Button2 from 'button2';
import { useEffect, useState } from 'react';
import { useGlobalState } from '../Context';
import { signupUser } from '../helpers/loginHelpers';
import { handleCreateOrg } from '../helpers/orgHelpers';
import LogoAnimation from '../animations/LogoAnimation';
import { FaUser, FaEnvelope, FaLock, FaTwitterSquare, FaLinkedin, FaInstagramSquare } from 'react-icons/fa';
import { checkTrial } from '../helpers/fetchHelpers';
import { useUniversalState } from '../../Context';

const Trial = (props) => {
  const { password, confirmPassword, setPassword, setConfirmPassword, setPageState, setOrgCode } = useGlobalState();
  const { userEmail, setUserEmail, setAuthState } = useUniversalState();
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formState, setFormState] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const handleSubmit = async () => {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const credentials = {
      userEmail: userEmail,
      password: password,
      firstName: firstName,
      lastName: lastName,
      activated: false,
    };
    if (urlParams.get('email') == true) {
      credentials.activated = true;
    }
    const valid = await checkTrial(urlParams.get('trial'));
    if (!valid.valid) {
      setErrorMessage(valid.message);
      setShowError(true);
      return;
    }
    const authData = await signupUser(
      credentials,
      password,
      confirmPassword,
      setShowError,
      setErrorMessage,
      setOrgCode,
      setPageState
    );
    if (authData.auth) {
      localStorage.setItem('token', JSON.stringify(authData.token));
      if (authData.role) localStorage.setItem('role', JSON.stringify(authData.role));
    } else {
      setErrorMessage('User already exists');
      setShowError(true);
      return;
    }
    await handleCreateOrg(1, `${firstName}'s Org`, setOrgCode, setPageState, credentials.userEmail, false);
    const linkData = await fetch(`${process.env.REACT_APP_ECOSPHERE_SERVER}/api/stripe/create-checkout-session`, {
      method: 'POST',
      headers: {
        Authorization: `JWT ${JSON.parse(localStorage.getItem('token'))}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        customerID: JSON.parse(localStorage.getItem('customerID')),
        key: urlParams.get('trial'),
      }),
    });
    const link = await linkData.json();
    if (!linkData.ok) {
      setErrorMessage(link);
      setShowError(true);
    } else {
      window.location = link;
    }
  };

  return (
    <div className='grid'>
      <div className='login-header-wrapper'>
        <div className='grid-item-centered'>
          <LogoAnimation />
        </div>
      </div>
      <div className='login-decor-wrapper'></div>
      <div className='login-main-wrapper'>
        <div>
          <p style={{ color: 'white' }}>welcome</p>
        </div>
        <div>
          <span style={{ color: 'white', fontSize: '2em' }}>Fill out the form to sign up for EcoAnalytics!</span>
        </div>
      </div>

      <div className='login-form-wrapper'>
        <div className='signup-firstname-input'>
          <input
            onChange={(e) => setFirstName(e.target.value)}
            className='login-input'
            placeholder='First Name'
            type='text'
          />
          <FaUser />
        </div>
        <div className='signup-lastname-input'>
          <input
            onChange={(e) => setLastName(e.target.value)}
            className='login-input'
            placeholder='Last Name'
            type='text'
          />
          <FaUser />
        </div>
        <div className='signup-email-input'>
          <input
            className='login-input'
            placeholder='E-mail Address'
            type='text'
            onChange={(e) => setUserEmail(e.target.value)}
          />
          <FaEnvelope />
        </div>
        <div className='signup-password-input'>
          <input
            className='login-input'
            placeholder='Password'
            type='password'
            onChange={(e) => setPassword(e.target.value)}
          />
          <FaLock />
        </div>
        <div className='signup-confirmpass-input'>
          <input
            className='login-input'
            placeholder='Confirm Password'
            type='password'
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <FaLock />
        </div>
        <div className='signup-tos-container'>
          <input className='signup-tos-chkbox' type='checkbox' />
          <span>
            {' '}
            I agree to the
            <a className='login-link' href='#'>
              {' '}
              terms of service
            </a>
          </span>
        </div>
        <div className='login-error-msg'>{errorMessage}</div>
        {/* <button className='signup-signupsubmit-btn-trial'
              onClick={() => handleSubmit(userEmail, password, setShowError, setErrorMessage, 1, showError, setOrgCode, setPageState, confirmPassword, setAuthState)}>Sign Up</button> */}
        <Button2
          frontColor1='#92dcff'
          frontColor2='#94eaff'
          backColor='#7ac6e9'
          text='Sign Up'
          customClass='signup-signupsubmit-btn-trial'
          handler={() =>
            handleSubmit(
              userEmail,
              password,
              setShowError,
              setErrorMessage,
              1,
              showError,
              setOrgCode,
              setPageState,
              confirmPassword,
              setAuthState
            )
          }
        />
      </div>
      <div className='login-footer-div'>
        <span style={{ fontSize: '0.6em' }}>
          Copyright &copy; {new Date().getFullYear()} EcoAnalytics | All Rights Reserved |{' '}
          <a className='login-link' href='#'>
            {' '}
            Privacy Policy
          </a>
        </span>
      </div>
      <div className='login-socials-div'>
        <FaLinkedin size='2em' style={{ margin: '0 0.2em' }} />
        <FaTwitterSquare size='2em' style={{ margin: '0 0.2em' }} />
        <FaInstagramSquare size='2em' style={{ margin: '0 0.2em' }} />
      </div>
    </div>
  );
};

export default Trial;
