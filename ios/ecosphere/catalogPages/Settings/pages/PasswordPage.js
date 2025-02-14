import {
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from 'react-native';
import { useUniversalState } from '../../../../Context';

import EcoBack from '../../../assets/icons/EcoBack.svg';
import EcoEyeOpen from '../../../assets/icons/EcoEyeOpen.svg';
import EcoEyeClosed from '../../../assets/icons/EcoEyeClosed.svg';
import EcoWarning from '../../../assets/icons/EcoWarning.svg';

import SlideUp from '../../../../universalComponents/SlideUp';
import SvgButton from '../../../../ecoUI/SvgButton';
import EcoButton from '../../../../ecoUI/EcoButton';
import Popup from '../../../../ecoUI/Popup';

const PasswordPage = ({useSettingsHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
    isTablet,
  } = useUniversalState();

  const {
    setSelectedSetting,
    password, setPassword,
    confirmPassword, setConfirmPassword,
    newPassword, setNewPassword,
    passwordMessage, setPasswordMessage,
    passwordError, setPasswordError,
    hideOldPass, setHideOldPass,
    hideNewPass, setHideNewPass,
    hideConfirmPass, setHideConfirmPass,
    avoidanceOffset, setAvoidanceOffset,



    fullPageButtonDimentions,



    
    handleUpdatePassword,



    styles,
  } = useSettingsHelpers;

  return (
    <Popup
      title='Change Password'
    >
    <View style={{
      marginTop: getResponsiveHeight(40),
    }}>
      <Text style={{ ...styles.inputQuestion }}>Old Password *</Text>
    </View>
    <View
      style={{ marginTop: getResponsiveHeight(16), ...styles.inputLine, borderBottomColor: passwordError ? '#CF6679' : '#717171' }}
    >
      <TextInput
        placeholder='Enter old password'
        secureTextEntry={hideOldPass}
        value={password}
        onChangeText={setPassword}
        style={{ ...styles.inputText, flex: 1 }}
        placeholderTextColor={styles.placeInputText.color}
        placeholderStyle={{ ...styles.placeInputText.fontFamily }}
        onFocus={() => {setAvoidanceOffset(-400)}}
        keyboardAppearance="dark"
      />
      <SvgButton onPress={() => setHideOldPass((prev) => !prev)}>
        {hideOldPass &&
          <EcoEyeClosed />
        }
        {!hideOldPass && 
          <EcoEyeOpen />
        }
      </SvgButton>
    </View>
    <View style={{ flexDirection: 'row', marginTop: getResponsiveHeight(8), height: getResponsiveHeight(16) }}>
      {passwordError &&
        <>
          <EcoWarning />
          <Text style={{ ...styles.errorText, marginLeft: getResponsiveWidth(8) }}>
            Your password is incorrect. Please try again.
          </Text>
        </>
      }
    </View>
    <View style={{ marginTop: getResponsiveHeight(40) }}>
      <Text style={{ ...styles.inputQuestion }}>New Password *</Text>
    </View>
    <View
      style={{
        marginTop: getResponsiveHeight(16),
        ...styles.inputLine,
        borderBottomColor: passwordMessage.length ? '#CF6679' : '#717171',
      }}
    >
      <TextInput
        placeholder='Enter new password'
        secureTextEntry={hideNewPass}
        value={newPassword}
        onChangeText={setNewPassword}
        style={{ ...styles.inputText, flex: 1 }}
        placeholderTextColor={styles.placeInputText.color}
        placeholderStyle={{ ...styles.placeInputText.fontFamily }}
        onFocus={() => {setAvoidanceOffset(-400)}}
        keyboardAppearance="dark"
      />
      <SvgButton onPress={() => setHideNewPass((prev) => !prev)}>
        {hideNewPass &&
          <EcoEyeClosed />
        }
        {!hideNewPass && 
          <EcoEyeOpen />
        }
      </SvgButton>
    </View>
    <View style={{ flexDirection: 'row', marginTop: getResponsiveHeight(8), height: getResponsiveHeight(16) }}>
      {passwordMessage.length > 0 &&
        <>
          <EcoWarning />
          <Text style={{ ...styles.errorText, marginLeft: getResponsiveWidth(8) }}>{passwordMessage}</Text>
        </>
      }
    </View>
    <View style={{ marginTop: getResponsiveHeight(40) }}>
      <Text style={{ ...styles.inputQuestion }}>Confirm New Password *</Text>
    </View>
    <View
      style={{
        marginTop: getResponsiveHeight(16),
        ...styles.inputLine,
        borderBottomColor: passwordMessage.length ? '#CF6679' : '#717171',
      }}
    >
      <TextInput
        placeholder='Re-enter new password'
        secureTextEntry={hideConfirmPass}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        style={{ ...styles.inputText, flex: 1 }}
        placeholderTextColor={styles.placeInputText.color}
        placeholderStyle={{ ...styles.placeInputText.fontFamily }}
        onFocus={() => {setAvoidanceOffset(-250)}}
        keyboardAppearance="dark"
      />
      <SvgButton onPress={() => setHideConfirmPass((prev) => !prev)}>
        {hideConfirmPass &&
          <EcoEyeClosed />
        }
        {!hideConfirmPass && 
          <EcoEyeOpen />
        }
      </SvgButton>
    </View>
    <View style={{ flexDirection: 'row', marginTop: getResponsiveHeight(8), height: getResponsiveHeight(16) }}>
      {passwordMessage.length > 0 &&
        <>
          <EcoWarning />
          <Text style={{ ...styles.errorText, marginLeft: getResponsiveWidth(8) }}>{passwordMessage}</Text>
        </>
      }
    </View>

    <View style={{ justifyContent: 'space-between', flexDirection: 'row', marginTop: getResponsiveHeight(52) }}>
      <EcoButton 
        subtext={'Cancel'}
        borderColor='#707070'
        border={true}
        onPress={() => {
          setPassword('');
          setNewPassword('');
          setPasswordError(false);
          setConfirmPassword('');
          setPasswordMessage('');
          setSelectedSetting('');
        }}
        width={isTablet ? 212 : 155}
      />
      <EcoButton
        subtext='Save'
        disabled={!password.length && !newPassword.length && !confirmPassword.length}
        onPress={() => {
          handleUpdatePassword();
        }}
        color= {password.length && newPassword.length && confirmPassword.length ? '#76B1CC' : '#3F3F3F'}
        width={isTablet ? 212 : 155}
        textColor={password.length && newPassword.length && confirmPassword.length ? '#f1f1f1' : '#727272'}
      />
    </View>
  </Popup>
  );
};

export default PasswordPage;
