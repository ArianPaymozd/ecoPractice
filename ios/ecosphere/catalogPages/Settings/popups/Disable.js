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

const Disable = ({useSettingsHelpers}) => {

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
    hideConfirmPass, setHideConfirmPass,
    disablePassErrMsgState, setDisablePassErrMsgState,



    popupButtonDimentions,



    handleDisableUser,



    styles,
  } = useSettingsHelpers;

  return (
    <Popup 
      title='Disable Account'
      subtext='Disabling your account will temporarily deactivate your account and gray your name from your existing organizations on EcoSphere. Your license(s) will also be returned to your organization administrator(s). You can reactivate your account anytime by logging back in.'
    >
      <Text style={{ ...styles.inputQuestion}}>
        Password *
      </Text>
      <View
        style={{
          ...styles.inputLine,
          borderBottomColor: disablePassErrMsgState.length ? '#CF6679' : '#717171',
          marginTop: getResponsiveHeight(16),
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
        <EcoButton 
          subtext={'Cancel'}
          onPress={() => {
            setSelectedSetting('');
            setPassword('');
            setDisablePassErrMsgState('');
          }}
          borderColor='#707070'
          border={true}
        />
        <EcoButton 
          subtext={'Disable'}
          color={password.length ? '#cf6679' : '#3f3f3f'}
          textColor={password.length ? '#f1f1f1' : '#727272'}
          disabled={!password.length}
          onPress={() => handleDisableUser()}
        />
      </View>
    </Popup>
  );
};

export default Disable;
