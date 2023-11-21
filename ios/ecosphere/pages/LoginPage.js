import { useState } from "react";
import { 
  Button, StyleSheet, Text, 
  TextInput, View, TouchableOpacity 
} from "react-native"
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useGlobalState } from "../Context";
import { useUniversalState } from "../../Context";

import { checkOrg } from "../helpers/fetchHelpers";
import { loginUser } from "../helpers/loginHelpers";
import { gridArea } from '../helpers/layoutHelpers';

import PasswordReset from "../components/PasswordReset";
import TransferRequest from "../components/TransferRequest";
import AccountDisabled from "../components/AccountDisabled";
import BufferScreen from "../components/BufferScreen";

import LogoAnimation from '../animations/LogoAnimation';

import EcoEyeOpen from '../assets/icons/EcoEyeOpen.svg';
import EcoEyeClosed from '../assets/icons/EcoEyeClosed.svg';



const LoginPage = (props) => {
  const [password, setPassword] = useState("")
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [resetingPassword, setResetingPassword] = useState(false)
  const [buffering, setBuffering] = useState(false);
  const [hidePass, setHidePass] = useState(true)
  const {setOrgCode, setOrgs, setPageState, hasRequest, accountDisabled, setHasRequest, setAccountDisabled} = useGlobalState()
  const {userEmail, setUserEmail, setFirstName, setLastName, setAuthState} = useUniversalState()

  const handleLogin = async () => {
    await AsyncStorage.clear()
    setBuffering(true)
    const authData =  await loginUser({
      userEmail: userEmail.toLowerCase(),
      password: password,
    }, setShowError, setErrorMessage) 
    // if (formState) {
    //   setShowError(true)
    //   setErrorMessage('Please Confirm Your Email')
    // }
    if (authData.user.disabled) {
      setAccountDisabled(true)
      setBuffering(false)
      return
    }
    if (showError) {
      setBuffering(false)
      setErrorMessage(authData.message)
    } else {
      setAuthState(authData.auth);
      if (authData.auth) {
        await AsyncStorage.setItem('token', JSON.stringify(authData.token))
        setFirstName(authData.user.firstName)
        setLastName(authData.user.lastName)
        const {hasOrg, hasRequest} = await checkOrg(userEmail.toLowerCase(), setOrgCode, setOrgs, setHasRequest, true)
        if (hasRequest) {
          setBuffering(false)
          return
        }
        if (!hasOrg) {
          setPageState(2)
        } else {
          setPageState(3)
        }
      }
    }
    setBuffering(false)
  }

  return (
    <View style={{flex: 1}}>
      <View style={{...gridArea(844, 9, [60, 2, 89, 7])}}>
        <LogoAnimation />
      </View>
      <View style={{...gridArea(844, 9, [209, 1, 239, 8])}}>
        <Text style={{...styles.welcomeText}}>Welcome back!</Text>
      </View>
      <View style={{...gridArea(844, 9, [293, 1, 326, 8]), ...styles.inputBorder}}>
        <TextInput
          onChangeText={setUserEmail}
          placeholder="Email Address"
          value={userEmail}
          style={styles.inputText}
          placeholderTextColor={styles.placeInputText.color}
          placeholderStyle={styles.placeInputText.fontFamily}
        />
      </View>
      <View style={{...gridArea(844, 9, [366, 1, 399, 8]), ...styles.inputBorder, justifyContent: 'space-between'}}>
        <TextInput
          onChangeText={setPassword}
          placeholder="Password"
          secureTextEntry={hidePass}
          value={password}
          style={styles.inputText}
          placeholderTextColor={styles.placeInputText.color}
          placeholderStyle={styles.placeInputText.fontFamily}
        />
        <TouchableOpacity onPress={() => setHidePass(prev => !prev)}>
          {hidePass ? <EcoEyeClosed /> : <EcoEyeOpen />}
        </TouchableOpacity>
      </View>
      <View style={{...gridArea(844, 9, [411, 1, 429, 8])}}>
        {showError ? <Text>{errorMessage}</Text> : null}
      </View>
      <View style={{...gridArea(844, 9, [608, 1, 666, 8])}}>
        <TouchableOpacity onPress={() => handleLogin()} style={styles.logInBtn}>
          <Text style={styles.logInText}>Log In</Text>
        </TouchableOpacity>
        {/* <Button
          onPress={() => handleLogin()}
          title="Log In"
        /> */}
      </View>
      <View style={{...gridArea(844, 9, [690, 1, 710, 8]), flexDirection: 'row', justifyContent: 'center'}}>
        <View style={{flexDirection: 'row', justifyContent: 'center'}}>
          <Text style={styles.resetPassPrompt}>Having trouble logging in? </Text>
          <TouchableOpacity onPress={() => setResetingPassword(true)}>
            <Text style={styles.resetPassBtn}>Reset Password</Text>
          </TouchableOpacity>
        </View>
      </View>
      <PasswordReset visible={resetingPassword} setVisible={setResetingPassword} />
      <TransferRequest />
      <AccountDisabled visible={accountDisabled} setVisible={setAccountDisabled} password={password} handleLogin={() => handleLogin()} />
      <BufferScreen visible={buffering} />
    </View>
  )
};

const styles = StyleSheet.create({
  welcomeText: {
    color: '#F1F1F1',
    fontSize: 20,
    fontFamily: 'Poppins-Regular',
    fontWeight: '500'
  },
  inputText: {
    color: '#F1F1F1',
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    fontWeight: '500'
  },
  placeInputText: {
    color: '#cccccc',
    fontFamily: 'Poppins-Regular'
  },
  inputBorder: {
    borderBottomWidth: 1.5,
    borderBottomColor: '#717171',
    flexDirection: 'row',
    alignItems: 'center'
  },
  logInBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#76B1CC',
    height: '100%',
    borderRadius: 50
  },
  logInText: {
    color: '#F1F1F1',
    fontWeight: '600',
    fontSize: 16
  },
  resetPassPrompt: {
    color: '#f1f1f1',
    fontFamily: 'Poppins-Regular',
    fontSize: 14
  },
  resetPassBtn: {
    color: '#93DDFF',
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    fontWeight: '600'

  }
});


export default LoginPage;
