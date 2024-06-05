import { useState } from 'react';
import { StyleSheet, } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Linking from 'expo-linking';

import { useGlobalState } from '../../Context';
import { useUniversalState } from '../../../Context';

import { checkOrg } from '../../helpers/fetchHelpers';
import { loginUser } from '../../helpers/loginHelpers';


import Config from '../../../Config';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;



const useLoginHelpers = () => {

  // CONTEXT VALUES
  const { 
    setPageState, 
    setHasRequest, 
    setAccountDisabled,
    permissions,
    setPermissions,
  } = useGlobalState();
  const {
    setOrgCode,
    setOrgs,
    setShowJoinOrg,
    setInviteOrgCode,
    setInviteOrgName,
    userEmail,
    setUserEmail,
    setFirstName,
    setLastName,
    setAuthState,
    setBuffering,
    setProfilePicture,
    setLogo,
    setPopupMsgState, 
    setClearPopupState,
    getResponsiveHeight,
    getResponsiveWidth
  } = useUniversalState();
      
      
      
      
  // STATE VALUES
  const [password, setPassword] = useState('');
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [resetingPassword, setResetingPassword] = useState(false);
  const [hidePass, setHidePass] = useState(true);
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState('');
      
  
      
      
  // REFS
      
      
      
      
  // CONSTANTS
      
      
      
      
      
  // ANIMATIONs
      
      
      
      
      
  // useEffects
      
      
      
      
  // FUNCTIONS
  const lowercaseEmail = (email) => {
    setUserEmail(email.toLowerCase());
  };
        
      
      
      
      
  // HANDLERS
  const handleLogin = async () => {
    try {
      await AsyncStorage.clear();
    } catch (err) {
      console.log('storage clear');
    }
    setBuffering(true);
    const authData = await loginUser(
      {
        userEmail: userEmail,
        password: password,
      },
      setShowError,
      setErrorMessage
    );
    if (authData === undefined) {
      setPassword('');
      setBuffering(false);
      setShowError(true);
      setErrorMessage('Login failed. Please try again.');
      return;
    }
    if (authData.user.disabled) {
      setAccountDisabled(true);
      setBuffering(false);
      return;
    } else {
      if (authData.auth) {
        await AsyncStorage.setItem('token', JSON.stringify(authData.token));
        setFirstName(authData.user.firstName);
        setLastName(authData.user.lastName);
        async function handleDeepLink(event, orgs) {
          let { queryParams } = Linking.parse(event.url);
          const { o, oN, u } = queryParams;
          if (u !== userEmail || orgs.some((org) => org.orgCode === o)) return;
          setInviteOrgName(oN);
          setInviteOrgCode(o);
          setShowJoinOrg(true);
        }

        const { hasOrg, hasRequest, orgs } = await checkOrg(
          setLogo,
          authData.user.userEmail,
          setOrgCode,
          setOrgs,
          setHasRequest,
          true
        );
        const permissionsData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/permissions/get-user`, {
          method: 'POST',
          headers: {
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ userEmail: userEmail }),
        });
        const permissions = await permissionsData.json();
        setPermissions(permissions);
        if (authData.user.profilePicture) setProfilePicture(authData.user.profilePicture);
        setAuthState(authData.auth);
        Linking.getInitialURL().then((url) => {
          if (url) handleDeepLink({ url, orgs });
        });
        if (hasRequest) {
          setBuffering(false);
          return;
        }
        if (!hasOrg) {
          setPageState(2);
        } else {
          setPageState(3);
        }
      }
    }
    setBuffering(false);
  };

  const handleReactivate = async () => {
    try {
      await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/disable`, {
        method: 'POST',
        headers: {
          Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userEmail: userEmail.toLowerCase(),
          password: password,
          status: false,
        }),
      });
      setPopupMsgState({ message: 'Success: Your account has been reactivated.', success: true });
      setClearPopupState(true);
      await handleLogin();
      setAccountDisabled(false);
    } catch (error) {
      setPopupMsgState({ message: 'An error has occurred. Please try again.', success: false });
      setClearPopupState(true);
    }
  };

  const handleSendEmail = async () => {
    const sentData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/user/reset-link`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        userEmail: email.toLowerCase(),
      }),
    });
    if (sentData.ok) {
      setSent(true);
    } else {
      setPopupMsgState({ message: `Error: Invalid Email`, success: false });
      setClearPopupState(true);
    }
  };




const styles = StyleSheet.create({
  welcomeText: {
    color: '#F1F1F1',
    fontSize: getResponsiveHeight(20),
    fontFamily: 'Poppins-Medium',
  },
  inputText: {
    color: '#F1F1F1',
    height: getResponsiveHeight(33),
    fontSize: getResponsiveHeight(14),
    fontFamily: 'Poppins-Medium',
  },
  placeInputText: {
    color: '#cccccc',
    fontFamily: 'Poppins-Regular',
  },
  inputBorder: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logInBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#76B1CC',
    height: '100%',
    borderRadius: 50,
  },
  logInText: {
    color: '#F1F1F1',
    fontFamily: 'Poppins-SemiBold',
    fontSize: getResponsiveHeight(16),
  },
  resetPassPrompt: {
    color: '#f1f1f1',
    fontFamily: 'Poppins-Regular',
    fontSize: getResponsiveHeight(14),
  },
  resetPassBtn: {
    color: '#93DDFF',
    fontSize: getResponsiveHeight(13.5),
    fontFamily: 'Poppins-SemiBold',
  },
  errorText: {
    color: '#CF6679',
    fontFamily: 'Poppins-SemiBold',
    fontSize: getResponsiveHeight(12),
    marginLeft: getResponsiveWidth(8),
  },
  headerText: {
    color: '#F1F1F1',
    fontFamily: 'Poppins-SemiBold',
    fontSize: getResponsiveHeight(20),
    marginLeft: getResponsiveWidth(16),
  },
  bodyText: {
    color: '#CCCCCC',
    fontFamily: 'Poppins-Regular',
    marginLeft: getResponsiveWidth(30),
    marginTop: getResponsiveHeight(8),
    marginBottom: getResponsiveHeight(28),
  },
  modalBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: getResponsiveHeight(50),
    borderRadius: 50,
    marginTop: getResponsiveHeight(24),
  },
  btnText: {
    color: '#F1F1F1',
    fontFamily: 'Poppins-SemiBold',
    fontSize: getResponsiveHeight(14),
  },
});


      
      
  return {
    password, setPassword,
    showError, setShowError,
    errorMessage, setErrorMessage,
    resetingPassword, setResetingPassword,
    hidePass, setHidePass,
    sent, setSent,
    email, setEmail,




    lowercaseEmail,




    handleLogin,
    handleReactivate,
    handleSendEmail,



    styles,
  }
}
    
export default useLoginHelpers;