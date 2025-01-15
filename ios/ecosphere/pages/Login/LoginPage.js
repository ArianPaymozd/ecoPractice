import { Text, TextInput, View, TouchableOpacity, TouchableWithoutFeedback, Keyboard } from 'react-native';

import { useGlobalState } from '../../Context';
import { useUniversalState } from '../../../Context';

import { gridArea } from '../../../layoutHelpers';

import PasswordReset from './popups/PasswordReset';
import AccountDisabled from './popups/AccountDisabled';
import BufferScreen from '../../../universalComponents/BufferScreen';

import LogoAnimation from '../../animations/LogoAnimation';

import EcoEyeOpen from '../../assets/icons/EcoEyeOpen.svg';
import EcoEyeClosed from '../../assets/icons/EcoEyeClosed.svg';
import EcoWarning from '../../assets/icons/EcoWarning.svg';
import Offline from './pages/OfflinePage';
import useLoginHelpers from './useLoginHelpers';
import EcoButton from '../../../ecoUI/EcoButton';

import Alert from '../../../ecoUI/Alert';

const LoginPage = () => {
  const { 
    accountDisabled, 
    setAccountDisabled 
  } = useGlobalState();
  const {
    userEmail,
    isConnected,
    isTablet,
  } = useUniversalState();

  const helpers = useLoginHelpers();

  const {
    password, setPassword,
    showError,
    errorMessage,
    resetingPassword, setResetingPassword,
    hidePass, setHidePass,




    lowercaseEmail,



    
    handleLogin,



    styles
  } = helpers;

  return (
    <>
      {isConnected &&
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={{ flex: 1 }}>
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
                {hidePass &&
                  <EcoEyeClosed />
                }
                {!hidePass && 
                  <EcoEyeOpen />
                }
              </TouchableOpacity>

            </View>
            <View style={{ ...gridArea(844, 9, [411, 1, 429, 8]) }}>
              {showError &&
                <View style={{ flexDirection: 'row' }}>
                  <EcoWarning />
                  <Text style={{ ...styles.errorText }}>{errorMessage}</Text>
                </View>
              }
            </View>
            <View style={{ ...gridArea(844, 9, [624, 1, 666, 8]) }}>
              <EcoButton 
                subtext={'Log In'}
                color={'#76B1CC'}
                onPress={() => handleLogin()}
                width={isTablet ? 348 : 358}
                fontSize={isTablet ? 17 : 14}
              />
            </View>
            <View style={{ ...gridArea(844, 9, [690, 1, 730, 8]), flexDirection: 'row', justifyContent: 'center' }}>
              <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                <Text style={styles.resetPassPrompt}>Having trouble logging in? </Text>
                <TouchableOpacity onPress={() => setResetingPassword(true)}>
                  <Text style={styles.resetPassBtn}>Reset Password</Text>
                </TouchableOpacity>
              </View>
            </View>
            {resetingPassword && <PasswordReset useLoginHelpers={helpers} />}
            <AccountDisabled 
              useLoginHelpers={helpers}
            />
            <BufferScreen />
            
          </View>
        </TouchableWithoutFeedback>
        
      }
      {!isConnected && 
        <Offline />
      }
    </>
  );
};

export default LoginPage;
