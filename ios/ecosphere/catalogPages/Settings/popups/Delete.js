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
import EcoButton from '../../../../ecoUI/EcoButton';
import Popup from '../../../../ecoUI/Popup';


const Delete = ({useSettingsHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
    isTablet, 
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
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
    <Popup 
      title='DELETE ACCOUNT?'
    >
      <View style={{ ...styles.redPopup, marginTop: getResponsiveHeight(-28) }}>
        <Text style={{ ...styles.normalText, fontFamily: 'Poppins-Medium', color: '#f1f1f1' }}>
          Are you sure you want to delete your account?{'\n\n'}This action is irreversible and will permanently
          remove your account.{'\n\n'}Once deleted, you will no longer be able to access your account or its
          contents.
        </Text>
      </View>
      <Text style={{ ...styles.inputQuestion, marginTop: getResponsiveHeight(40)}}>
        Password *
      </Text>
      <View
        style={{
          ...styles.inputLine,
          borderBottomColor: deleteErrorMessage.length ? '#CF6679' : '#717171',
          marginTop: getResponsiveHeight(16),
        }}
      >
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
        <EcoButton 
          subtext={'Cancel'}
          onPress={() => {
            setSelectedSetting('');
            setPassword('');
          }}
          borderColor='#707070'
          border={true}
        />
        <EcoButton 
          subtext={'Delete Account'}
          disabled={!password.length}
          onPress={() => handleDeleteUser()}
          color={password.length ? '#cf6679' : '#3f3f3f'}
          textColor={password.length ? '#f1f1f1' : '#727272'}
        />
      </View>
    </Popup>
  );
};

export default Delete;
