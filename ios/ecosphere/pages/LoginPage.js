import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Linking from 'expo-linking';

import { useGlobalState } from '../Context';
import { useUniversalState } from '../../Context';

import { checkOrg } from '../helpers/fetchHelpers';
import { loginUser } from '../helpers/loginHelpers';
import { gridArea } from '../../layoutHelpers';

import PasswordReset from '../components/PasswordReset';
import TransferRequest from '../components/TransferRequest';
import AccountDisabled from '../components/AccountDisabled';
import BufferScreen from '../../BufferScreen';

import LogoAnimation from '../animations/LogoAnimation';

import EcoEyeOpen from '../assets/icons/EcoEyeOpen.svg';
import EcoEyeClosed from '../assets/icons/EcoEyeClosed.svg';
import EcoWarning from '../assets/icons/EcoWarning.svg';
import Offline from './OfflinePage';

const LoginPage = (props) => {
  const [password, setPassword] = useState('');
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [resetingPassword, setResetingPassword] = useState(false);
  const [hidePass, setHidePass] = useState(true);
  const { setOrgCode, setOrgs, setPageState, hasRequest, accountDisabled, setHasRequest, setAccountDisabled } =
    useGlobalState();
  const { setShowJoinOrg, setInviteOrgCode, setInviteOrgName, userEmail, setUserEmail, setFirstName, setLastName, setAuthState, setBuffering, setProfilePicture, setLogo, isConnected } =
    useUniversalState();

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
    // if (formState) {
    //   setShowError(true)
    //   setErrorMessage('Please Confirm Your Email')
    // }
    console.log(authData);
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
          let { path, queryParams } = Linking.parse(event.url);
          // path: the path of the url
          // queryParams: an object containing the query parameters
          console.log(`Linked to app with path: ${path} and data: ${JSON.stringify(queryParams)}`);
          const { o, oN, u } = queryParams
          console.log(o, oN, u, userEmail)
          if (u !== userEmail || orgs.some(org => org.orgCode === o)) return;
          setInviteOrgName(oN)
          setInviteOrgCode(o)
          setShowJoinOrg(true);
        }
    
    
        // Handle deep link if app was closed
        const { hasOrg, hasRequest, orgs } = await checkOrg(
          setLogo,
          authData.user.userEmail,
          setOrgCode,
          setOrgs,
          setHasRequest,
          true
        );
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

  const lowercaseEmail = (email) => {
    setUserEmail(email.toLowerCase());
  };

  return (
    <>{isConnected ? <View style={{ flex: 1 }}>
      <View style={{ ...gridArea(844, 9, [64, 2, 93, 7]) }}>
        <LogoAnimation />
      </View>
      <View style={{ ...gridArea(844, 9, [209, 1, 239, 8]) }}>
        <Text style={{ ...styles.welcomeText }}>Welcome back!</Text>
      </View>
      <View
        style={{
          ...gridArea(844, 9, [293, 1, 326, 8]),
          ...styles.inputBorder,
          borderBottomWidth: showError ? 2 : 1.5,
          borderBottomColor: showError ? '#CF6679' : '#717171',
        }}
      >
        <TextInput
          onChangeText={lowercaseEmail}
          placeholder='Email Address'
          value={userEmail}
          style={{ ...styles.inputText, flex: 1 }}
          placeholderTextColor={styles.placeInputText.color}
          placeholderStyle={styles.placeInputText.fontFamily}
        />
      </View>
      <View
        style={{
          ...gridArea(844, 9, [366, 1, 399, 8]),
          ...styles.inputBorder,
          borderBottomWidth: showError ? 2 : 1.5,
          borderBottomColor: showError ? '#CF6679' : '#717171',
          justifyContent: 'space-between',
        }}
      >
        <TextInput
          onChangeText={setPassword}
          placeholder='Password'
          secureTextEntry={hidePass}
          value={password}
          style={{ ...styles.inputText, flex: 1 }}
          placeholderTextColor={styles.placeInputText.color}
          placeholderStyle={styles.placeInputText.fontFamily}
        />
        <TouchableOpacity onPress={() => setHidePass((prev) => !prev)}>
          {hidePass ?
            <EcoEyeClosed />
          : <EcoEyeOpen />}
        </TouchableOpacity>
      </View>
      <View style={{ ...gridArea(844, 9, [411, 1, 429, 8]) }}>
        {showError ?
          <View style={{ flexDirection: 'row' }}>
            <EcoWarning />
            <Text style={{ ...styles.errorText }}>{errorMessage}</Text>
          </View>
        : null}
      </View>
      <View style={{ ...gridArea(844, 9, [608, 1, 666, 8]) }}>
        <TouchableOpacity onPress={() => handleLogin()} style={styles.logInBtn}>
          <Text style={styles.logInText}>Log In</Text>
        </TouchableOpacity>
        {/* <Button
          onPress={() => handleLogin()}
          title="Log In"
        /> */}
      </View>
      <View style={{ ...gridArea(844, 9, [690, 1, 710, 8]), flexDirection: 'row', justifyContent: 'center' }}>
        <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
          <Text style={styles.resetPassPrompt}>Having trouble logging in? </Text>
          <TouchableOpacity onPress={() => setResetingPassword(true)}>
            <Text style={styles.resetPassBtn}>Reset Password</Text>
          </TouchableOpacity>
        </View>
      </View>
      <PasswordReset visible={resetingPassword} setVisible={setResetingPassword} />
      <TransferRequest />
      <AccountDisabled
        visible={accountDisabled}
        setVisible={setAccountDisabled}
        password={password}
        handleLogin={() => handleLogin()}
      />
      <BufferScreen />
    </View> : <Offline />}</>
  );
};

const styles = StyleSheet.create({
  welcomeText: {
    color: '#F1F1F1',
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
  },
  inputText: {
    color: '#F1F1F1',
    height: 33,
    fontSize: 14,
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
    fontSize: 16,
  },
  resetPassPrompt: {
    color: '#f1f1f1',
    fontFamily: 'Poppins-Regular',
    fontSize: 13.5,
  },
  resetPassBtn: {
    color: '#93DDFF',
    fontSize: 13.5,
    fontFamily: 'Poppins-SemiBold',
  },
  errorText: {
    color: '#CF6679',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 12,
    marginLeft: 8,
  },
});

export default LoginPage;
