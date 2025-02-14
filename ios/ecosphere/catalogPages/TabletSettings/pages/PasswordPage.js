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

const PasswordPage = ({useSettingsHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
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
    <SlideUp
      toggler={() => {
        setPassword('');
        setNewPassword('');
        setPasswordMessage('');
        setPasswordError(false);
        setConfirmPassword('');
        setSelectedSetting('');
      }}
      padding={true}
      offset={avoidanceOffset}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(32) }}>
        <View style={{ marginRight: getResponsiveWidth(14) }}>
          <SvgButton
            onPress={() => {
              setPassword('');
              setNewPassword('');
              setPasswordMessage('');
              setPasswordError(false);
              setConfirmPassword('');
              setSelectedSetting('');
            }}
          >
            <EcoBack />
          </SvgButton>
        </View>
        <Text style={{ ...styles.header }}>Change Password</Text>
      </View>
      <View style={{ marginTop: getResponsiveHeight(52) }}>
        <Text style={{ ...styles.inputQuestion }}>Old Password *</Text>
      </View>
      <View
        style={{ marginTop: getResponsiveHeight(20), ...styles.inputLine, borderBottomColor: passwordError ? '#CF6679' : '#717171' }}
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
      <View style={{ marginTop: getResponsiveHeight(56) }}>
        <Text style={{ ...styles.inputQuestion }}>New Password *</Text>
      </View>
      <View
        style={{
          marginTop: getResponsiveHeight(20),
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
      <View style={{ marginTop: getResponsiveHeight(56) }}>
        <Text style={{ ...styles.inputQuestion }}>Confirm New Password *</Text>
      </View>
      <View
        style={{
          marginTop: getResponsiveHeight(20),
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
      <View style={{ marginTop: getResponsiveHeight(168), marginBottom: getResponsiveHeight(36) }}>
        <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
          <TouchableOpacity
            style={{ ...styles.grayButton, alignItems: 'center', ...fullPageButtonDimentions }}
            onPress={() => {
              setPassword('');
              setNewPassword('');
              setPasswordError(false);
              setConfirmPassword('');
              setPasswordMessage('');
              setSelectedSetting('');
            }}
          >
            <Text style={{ ...styles.buttonText }}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            disabled={!password.length && !newPassword.length && !confirmPassword.length}
            style={
              !password.length && !newPassword.length && !confirmPassword.length ?
                { ...styles.grayButton, alignItems: 'center', ...fullPageButtonDimentions, color: '#727272' }
              : { ...styles.blueButton, alignItems: 'center', ...fullPageButtonDimentions }
            }
            onPress={() => {
              handleUpdatePassword();
            }}
          >
            <Text
              style={{
                ...styles.buttonText,
                color: !password.length && !newPassword.length && !confirmPassword.length ? '#727272' : '#F1F1F1',
              }}
            >
              Save
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SlideUp>
  );
};

export default PasswordPage;
