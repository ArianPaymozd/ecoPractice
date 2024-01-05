import { checkOrg, loginUserFetch, signUpUserFetch } from './fetchHelpers';
import { handleCreateOrg } from './orgHelpers';

export const loginUser = async (credentials, setShowError, setErrorMessage) => {
  const data = await loginUserFetch(credentials);
  if (!data.ok) {
    const res = await data.json();
    setShowError(true);
    setErrorMessage(res.message);
  } else {
    // const authData = await fetch('/api/user/token', {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({userEmail: credentials.userEmail})
    // })
    // const authToken = await authData.json()
    // console.log(authToken)
    setShowError(false);
    return data.json();
  }
};

export const signupUser = async (
  credentials,
  password,
  confirmPassword,
  setShowError,
  setErrorMessage,
  setOrgCode,
  setPageState
) => {
  if (password === confirmPassword) {
    const data = await signUpUserFetch(credentials);
    const res = await data.json();
    if (!data.ok) {
      setShowError(true);
      setErrorMessage(res.message);
    }
    return res;
  } else {
    setShowError(true);
    setErrorMessage('Passwords Do Not Match');
  }
};

export const handleSubmit = async (
  setLogo,
  userEmail,
  password,
  setShowError,
  setErrorMessage,
  formState,
  showError,
  setOrgCode,
  setPageState,
  confirmPassword,
  setAuthState,
  setOrgs,
  setFirstName,
  setLastName
) => {
  localStorage.clear();
  const authData =
    formState ?
      await loginUser(
        {
          userEmail: userEmail.toLowerCase(),
          password: password,
        },
        setShowError,
        setErrorMessage
      )
    : await signupUser(
        {
          userEmail: userEmail.toLowerCase(),
          password: password,
        },
        password,
        confirmPassword,
        setShowError,
        setErrorMessage,
        setOrgCode,
        setPageState
      );
  // if (formState) {
  //   setShowError(true)
  //   setErrorMessage('Please Confirm Your Email')
  // }
  if (showError) {
    setErrorMessage(authData.message);
  } else {
    setAuthState(authData.auth);
    if (authData.auth) {
      localStorage.setItem('token', JSON.stringify(authData.token));
      localStorage.setItem('role', JSON.stringify(authData.role));
      setFirstName(authData.user.firstName);
      setLastName(authData.user.lastName);
      const queryString = window.location.search;
      const urlParams = new URLSearchParams(queryString);
      const orgCode = urlParams.get('org');
      if (orgCode !== null) localStorage.setItem('orgCode', JSON.stringify(orgCode));
      const hasOrg = await checkOrg(setLogo, userEmail.toLowerCase(), setOrgCode, setOrgs);
      if (orgCode || !hasOrg) {
        setPageState(2);
      } else {
        setPageState(3);
      }
    }
  }
};

export const handleKeyPress = (event) => {
  if (event.key === 'Enter') {
    handleSubmit();
  }
};
