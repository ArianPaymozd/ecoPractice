import { useEffect, useState } from 'react';
import { StyleSheet, } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Linking from 'expo-linking';

import { useGlobalState } from '../../Context';
import { useUniversalState } from '../../../Context';

import { checkOrg, loginUserFetch } from '../../helpers/fetchHelpers';
import { loginUser } from '../../helpers/loginHelpers';


import Config from '../../../Config';
import useInfoHelpers from '../../../useFetchHelpers';
import { useDispatch } from 'react-redux';
import { openJoinOrg, replacePopupMsg, startBuffering, stopBuffering, triggerPopupMsgClear } from '../../../slices/globalValuesSlice';
import { replaceInviteOrgCode, replaceInviteOrgName } from '../../../slices/orgDataSlice';
import { editUserEmail, replaceAuthState, replaceEvents, replaceFirstName, replaceLastName, replaceProfilePicture } from '../../../slices/globalDataSlice';
import { replaceUser, replaceUserModel } from '../../LocalData/sphereSlice';
const REACT_APP_ECOSPHERE_SERVER = Config.ECOSPHERE_SERVER;



const useLoginHelpers = () => {

  // CONTEXT VALUES
  const { 
    setPageState, 
    setHasRequest, 
    setAccountDisabled,
  } = useGlobalState();
  const {
    userEmail: um,
    getResponsiveHeight,
    getResponsiveWidth,
    orgs,
    fillLocalData,
  } = useUniversalState();

  const {
    fillOrgInfo,
    fillPermissionInfo,
    fillRoleInfo,
  } = useInfoHelpers()

  const dispatch = useDispatch();
      
      
      
      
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
  useEffect(() => {
    Linking.getInitialURL().then((url) => {
      if (url) handleDeepLink({ url, orgs });
    });
    const unsubscribe = Linking.addEventListener('url', handleDeepLink);

    return () => {
      unsubscribe.remove();
    } 

  }, []);
      
      
      
      
  // FUNCTIONS
  const lowercaseEmail = (email) => {
    dispatch(editUserEmail(email.toLowerCase()));
  };

  const lowercaseResetEmail = (email) => {
    setEmail(email.toLowerCase());
  };
        
      
      
      
      
  // HANDLERS
  async function handleDeepLink(event,) {
    let { queryParams } = Linking.parse(event.url);
    const { o, oN, u, otp, r } = queryParams;

    try {
      await AsyncStorage.clear();
    } catch (err) {
      console.log('storage clear');
    }
    dispatch(startBuffering());
    const data = await loginUserFetch({
      userEmail: u,
      OTP: otp,
    });
    let authData = null
    if (!data.ok) {
      const res = await data.json();
      setShowError(true);
      setErrorMessage(res.message);
    } else {
      setShowError(false);
      authData = await data.json();
    }
    if (authData === null) {
      setPassword('');
      dispatch(stopBuffering());
      setShowError(true);
      setErrorMessage('Login failed. Please try again.');
      return;
    }
    if (authData.user.disabled) {
      setAccountDisabled(true);
      dispatch(stopBuffering());
      return;
    } else {
      if (authData.auth) {
        await AsyncStorage.setItem('token', JSON.stringify(authData.token));
        dispatch(replaceFirstName(authData.user.firstName));
        dispatch(replaceLastName(authData.user.lastName));

        await fillOrgInfo(u);
        await fillPermissionInfo(u);
        await fillRoleInfo(authData.user.lastOrg);

        dispatch(editUserEmail(u));
        dispatch(replaceInviteOrgName(oN))
        dispatch(replaceInviteOrgCode(o));
        dispatch(replaceInviteRole(parseInt(r)))
        dispatch(openJoinOrg());
        if (authData.user.profilePicture) dispatch(replaceProfilePicture(authData.user.profilePicture));
        dispatch(replaceAuthState(authData.auth));
        if (false) {
          dispatch(stopBuffering());
          return;
        }
        if (false) {
          setPageState(2);
        } else {
          setPageState(3);
        }
      }
    }
    dispatch(stopBuffering());
  }

  const handleLogin = async (userEmail = um, p = password) => {
    try {
      await AsyncStorage.clear();
    } catch (err) {
      console.log('storage clear');
    }
    dispatch(startBuffering());
    const authData = await loginUser(
      {
        userEmail: userEmail,
        password: p,
      },
      setShowError,
      setErrorMessage
    );
    if (authData === undefined) {
      setPassword('');
      dispatch(stopBuffering());
      setShowError(true);
      setErrorMessage('Login failed. Please try again.');
      return;
    }
    if (authData.user.disabled) {
      setAccountDisabled(true);
      dispatch(stopBuffering());
      return;
    } else {
      if (authData.auth) {
        await AsyncStorage.setItem('token', JSON.stringify(authData.token));
        await fillLocalData(authData.user.userEmail, authData.user.lastOrg);
        dispatch(replaceFirstName(authData.user.firstName));
        dispatch(replaceLastName(authData.user.lastName));
        dispatch(replaceUserModel(authData.user));

        await fillOrgInfo(userEmail);
        await fillPermissionInfo(userEmail);
        await fillRoleInfo(authData.user.lastOrg);
        const eventData = await fetch(`${REACT_APP_ECOSPHERE_SERVER}/api/events/get`, {
          method: 'POST',
          headers: {
            Authorization: `JWT ${JSON.parse(await AsyncStorage.getItem('token'))}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ orgCode: authData.user.lastOrg }),
        });
        const events = await eventData.json();
        dispatch(replaceEvents(events));
        if (authData.user.profilePicture) dispatch(replaceProfilePicture(authData.user.profilePicture));
        dispatch(replaceAuthState(authData.auth));
        if (false) {
          dispatch(stopBuffering());
          return;
        }
        if (false) {
          setPageState(2);
        } else {
          setPageState(3);
        }
      }
    }
    dispatch(stopBuffering());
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
          userEmail: um.toLowerCase(),
          password: password,
          status: false,
        }),
      });
      dispatch(replacePopupMsg({ message: 'Success: Your account has been reactivated.', success: true }));
      dispatch(triggerPopupMsgClear());
      await handleLogin();
      setAccountDisabled(false);
    } catch (error) {
      dispatch(replacePopupMsg({ message: 'An error has occurred. Please try again.', success: false }));
      dispatch(triggerPopupMsgClear());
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
      dispatch(replacePopupMsg({ message: `Email does not exist.`, success: false }));
      dispatch(triggerPopupMsgClear());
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
    lowercaseResetEmail,




    handleLogin,
    handleReactivate,
    handleSendEmail,



    styles,
  }
}
    
export default useLoginHelpers;