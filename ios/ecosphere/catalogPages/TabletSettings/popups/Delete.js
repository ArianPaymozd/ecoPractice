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


const Delete = ({useSettingsHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();


  const {
    setSelectedSetting,
    password, setPassword,
    deleteError, 
    deleteErrorMessage, 
    hideConfirmPass, setHideConfirmPass,



    popupButtonDimentions,



    handleDeleteUser,



    styles,
  } = useSettingsHelpers;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ ...gridArea(844, 9, [0, 1, 844, 8]), zIndex: 15, alignItems: 'center', justifyContent: 'center' }}
    >
      <View style={{ ...styles.popup, paddingHorizontal: getResponsiveWidth(16), paddingVertical: getResponsiveHeight(24) }}>
        <Text style={{ ...styles.popupHeader, fontFamily: 'Poppins-Bold' }}>DELETE ACCOUNT?</Text>
        <View style={{ ...styles.redPopup, marginTop: getResponsiveHeight(20) }}>
          <Text style={{ ...styles.normalText, fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>
            Are you sure you want to delete your account?{'\n\n'}This action is irreversible and will permanently
            remove your account.{'\n\n'}Once deleted, you will no longer be able to access your account or its
            contents.
          </Text>
        </View>
        <Text style={{ ...styles.inputQuestion, marginTop: getResponsiveHeight(60) }}>Password *</Text>
        <View style={{ marginTop: getResponsiveHeight(20), ...styles.inputLine }}>
          <TextInput
            placeholder='Enter Password'
            secureTextEntry={hideConfirmPass}
            style={{ ...styles.inputText, flex: 1 }}
            placeholderTextColor={styles.placeInputText.color}
            placeholderStyle={{ ...styles.placeInputText.fontFamily }}
            onChangeText={setPassword}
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
          {deleteError &&
            <>
              <EcoWarning />
              <Text style={{ ...styles.errorText, marginLeft: getResponsiveWidth(8) }}>{deleteErrorMessage}</Text>
            </>
          }
        </View>
        <View style={{ marginTop: getResponsiveHeight(52), flexDirection: 'row', justifyContent: 'space-between' }}>
          <TouchableOpacity
            style={{ ...styles.popupCancel, alignItems: 'center', ...popupButtonDimentions }}
            onPress={() => {
              setSelectedSetting('');
              setPassword('');
            }}
          >
            <Text style={{ ...styles.popupButtonText }}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            disabled={!password.length}
            style={{
              ...styles.popupButton,
              ...popupButtonDimentions,
              backgroundColor: password.length ? '#CF6679' : '#3f3f3f',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onPress={() => handleDeleteUser()}
          >
            <Text style={{ ...styles.popupButtonText, color: password.length ? '#F1F1F1' : '#727272' }}>
              Delete Account
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
        );
};

export default Delete;
