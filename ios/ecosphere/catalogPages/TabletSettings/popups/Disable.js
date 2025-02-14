import {
  Text,
  TextInput,
  View,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';

import EcoEyeOpen from '../../../assets/icons/EcoEyeOpen.svg';
import EcoEyeClosed from '../../../assets/icons/EcoEyeClosed.svg';
import EcoWarning from '../../../assets/icons/EcoWarning.svg';
import SvgButton from '../../../../ecoUI/SvgButton';

const Disable = ({useSettingsHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();


  const {
    setSelectedSetting,
    password, setPassword,
    hideConfirmPass, setHideConfirmPass,
    disablePassErrMsgState, setDisablePassErrMsgState,



    popupButtonDimentions,



    handleDisableUser,



    styles,
  } = useSettingsHelpers;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ ...gridArea(844, 9, [0, 1, 844, 8]), zIndex: 15, alignItems: 'center', justifyContent: 'center' }}
    >
      <View style={{ ...styles.popup, paddingHorizontal: getResponsiveWidth(16), paddingVertical: getResponsiveHeight(24) }}>
        <Text style={{ ...styles.popupHeader }}>Disable Account</Text>
        <Text style={{ marginTop: getResponsiveHeight(20), ...styles.normalText }}>
          Disabling your account will temporarily deactivate your account and gray your name from your existing
          organizations on EcoSphere.{'\n\n'}Your license(s) will also be returned to your organization
          administrator(s).{'\n\n'}You can reactivate your account anytime by logging back in.
        </Text>
        <Text style={{ ...styles.inputQuestion, marginTop: getResponsiveHeight(60) }}>Password *</Text>
        <View
          style={{
            marginTop: getResponsiveHeight(20),
            ...styles.inputLine,
            borderBottomColor: disablePassErrMsgState.length ? '#CF6679' : '#717171',
          }}
        >
          <TextInput
            placeholder='Enter Password'
            value={password}
            onChangeText={setPassword}
            secureTextEntry={hideConfirmPass}
            style={{ ...styles.inputText, flex: 1 }}
            placeholderTextColor={styles.placeInputText.color}
            placeholderStyle={{ ...styles.placeInputText.fontFamily }}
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
        {disablePassErrMsgState.length > 0 &&
          <View style={{ flexDirection: 'row', marginTop: getResponsiveHeight(8) }}>
            <EcoWarning />
            <Text style={{ ...styles.errorText, marginLeft: getResponsiveWidth(8) }}>{disablePassErrMsgState}</Text>
          </View>
        }
        <View style={{ marginTop: getResponsiveHeight(52), flexDirection: 'row', justifyContent: 'space-between' }}>
          <TouchableOpacity
            style={{ ...styles.popupCancel, alignItems: 'center', ...popupButtonDimentions, justifyContent: 'center' }}
            onPress={() => {
              setSelectedSetting('');
              setPassword('');
              setDisablePassErrMsgState('');
            }}
          >
            <Text style={{ ...styles.popupButtonText }}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            disabled={!password.length}
            style={{
              borderRadius: 9999,
              ...popupButtonDimentions,
              backgroundColor: password.length ? '#CF6679' : '#3f3f3f',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onPress={() => handleDisableUser()}
          >
            <Text style={{ ...styles.popupButtonText, color: password.length ? '#F1F1F1' : '#727272' }}>
              Disable
            </Text>
          </TouchableOpacity>
          {/* <Button title="Cancel" onPress={() => {setSelectedSetting(""); setPassword("")}} />
                          <Button title="Disable" onPress={() => handleDisableUser()} /> */}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default Disable;
