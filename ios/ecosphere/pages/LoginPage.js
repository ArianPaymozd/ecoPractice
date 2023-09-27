import { useState } from "react";
import {Button, StyleSheet, Text, TextInput, View} from "react-native"
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useGlobalState } from "../Context";
import { checkOrg } from "../helpers/fetchHelpers";
import { loginUser } from "../helpers/loginHelpers";


const LoginPage = (props) => {
  const [password, setPassword] = useState("")
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const {setOrgCode, setOrgs, setFirstName, setLastName, setAuthState, setPageState, userEmail, setUserEmail} = useGlobalState()

  const handleLogin = async () => {
    // await AsyncStorage.clear()
    const authData =  await loginUser({
      userEmail: userEmail.toLowerCase(),
      password: password,
    }, setShowError, setErrorMessage) 
    // if (formState) {
    //   setShowError(true)
    //   setErrorMessage('Please Confirm Your Email')
    // }
    if (showError) {
      setErrorMessage(authData.message)
    } else {
      setAuthState(authData.auth);
      if (authData.auth) {
        await AsyncStorage.setItem('token', JSON.stringify(authData.token))
        setFirstName(authData.user.firstName)
        setLastName(authData.user.lastName)
        const hasOrg = await checkOrg(userEmail.toLowerCase(), setOrgCode, setOrgs)
        if (!hasOrg) {
          setPageState(2)
        } else {
          setPageState(3)
        }
      }
    }
  }
  return (
    <View>
      <TextInput
        style={styles.input}
        onChangeText={setUserEmail}
        placeholder="Email"
        value={userEmail}
      />
      <TextInput
        onChangeText={setPassword}
        value={password}
        placeholder="Password"
        style={styles.input}
      />
      <Button
      onPress={() => handleLogin()}
        title="Press me"
      />
      {showError ? <Text>{errorMessage}</Text> : null}
    </View>
  )
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 50,
    borderWidth: 1,
    padding: 10,
  },
});

export default LoginPage;
