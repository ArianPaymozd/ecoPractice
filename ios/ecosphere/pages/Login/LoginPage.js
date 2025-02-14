import { Text, TextInput, View, TouchableOpacity, TouchableWithoutFeedback, Keyboard } from 'react-native';

import { useGlobalState } from '../../Context';
import { useUniversalState } from '../../../Context';
import { useDispatch } from "react-redux"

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
    getResponsiveHeight, 
    getResponsiveWidth, 
    getResponsiveTabletHeight, 
    getResponsiveTabletWidth,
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

  const dispatch = useDispatch()

  return (
    <>
      {isConnected &&
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={{ 
            flex: 1,
            paddingHorizontal: isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(16),
          }}>
            <View style={{ ...gridArea(844, 9, [64, 2, 93, 7]) }}>
              <LogoAnimation />
            </View>
            <View style={{ marginTop: isTablet ? getResponsiveTabletHeight(262) : getResponsiveHeight(209)}}>
              <Text style={{ 
                color: '#F1F1F1',
                fontSize: isTablet ? getResponsiveTabletHeight(24) : getResponsiveHeight(20),
                fontFamily: 'Poppins-Medium',
              }}>
                Welcome back!
              </Text>
            </View>
            <View
              style={{
                ...styles.inputBorder,
                borderBottomWidth: showError ? 2 : 1.5,
                borderBottomColor: showError ? '#CF6679' : '#717171',
                marginTop: isTablet ? getResponsiveTabletHeight(64) : getResponsiveHeight(54),
                paddingBottom: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(8),
              }}
            >
              <TextInput
                placeholder='Email Address'
                value={userEmail}
                onChangeText={lowercaseEmail}
                style={{ 
                  color: '#F1F1F1',
                  fontSize: isTablet ? getResponsiveTabletHeight(17) : getResponsiveHeight(14),
                  fontFamily: 'Poppins-Medium',
                  flex: 1,
                }}
                placeholderTextColor={styles.placeInputText.color}
                placeholderStyle={styles.placeInputText.fontFamily}
                keyboardAppearance="dark"
              />
            </View>
            
            <View
              style={{
                paddingBottom: isTablet ? getResponsiveTabletHeight(12) : getResponsiveHeight(8),
                ...styles.inputBorder,
                marginTop: isTablet ? getResponsiveTabletHeight(56) : getResponsiveHeight(40),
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
                style={{ 
                  color: '#F1F1F1',
                  fontSize: isTablet ? getResponsiveTabletHeight(17) : getResponsiveHeight(14),
                  fontFamily: 'Poppins-Medium',
                  flex: 1 
                }}
                placeholderTextColor={styles.placeInputText.color}
                placeholderStyle={styles.placeInputText.fontFamily}
                keyboardAppearance="dark"
              />
              <TouchableOpacity onPress={() => setHidePass((prev) => !prev)}>
                {hidePass &&
                  <EcoEyeClosed 
                    height={isTablet ? getResponsiveTabletHeight(20) : getResponsiveHeight(18)}
                    width={isTablet ? getResponsiveTabletWidth(26) : getResponsiveWidth(23)}
                  />
                }
                {!hidePass && 
                  <EcoEyeOpen 
                    height={isTablet ? getResponsiveTabletHeight(20) : getResponsiveHeight(16)}
                    width={isTablet ? getResponsiveTabletWidth(26) : getResponsiveWidth(25)}
                  />
                }
              </TouchableOpacity>

            </View>
            <View style={{ 
              marginTop: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(12),
            }}>
              {showError &&
                <View style={{ 
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                  <EcoWarning />
                  <Text style={{ 
                    color: '#CF6679',
                    fontFamily: 'Poppins-SemiBold',
                    fontSize: isTablet ? getResponsiveTabletHeight(14.5) : getResponsiveHeight(12),
                    marginLeft: isTablet ? getResponsiveTabletWidth(12) : getResponsiveWidth(8),
                  }}>
                    {errorMessage}
                  </Text>
                </View>
              }
            </View>
            <View style={{ 
              marginTop: isTablet ? getResponsiveTabletHeight(236) : getResponsiveHeight(209),
              justifyContent: 'center',
              alignItems: 'center'
             }}>
              <EcoButton 
                subtext={'Log In'}
                color={'#76B1CC'}
                onPress={() => handleLogin()}
                width={isTablet ? 348 : 358}
                fontSize={isTablet ? 17 : 14}
              />
            </View>
            <View style={{ 
              marginTop: isTablet ? getResponsiveTabletHeight(24) : getResponsiveHeight(20), 
              flexDirection: 'row', 
              justifyContent: 'center' 
            }}>
              <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                <Text style={{
                  color: '#f1f1f1',
                  fontFamily: 'Poppins-Regular',
                  fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(14),
                  marginRight: isTablet ? getResponsiveTabletWidth(6) : getResponsiveWidth(4),
                }}>
                  Having trouble logging in?
                </Text>
                <TouchableOpacity onPress={() => setResetingPassword(true)}>
                  <Text style={{
                    color: '#93DDFF',
                    fontSize: isTablet ? getResponsiveTabletHeight(15) : getResponsiveHeight(13.5),
                    fontFamily: 'Poppins-SemiBold',
                  }}>
                    Reset Password
                  </Text>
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
