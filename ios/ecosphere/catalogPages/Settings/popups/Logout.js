import {
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';

const Logout = ({useSettingsHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();

  const {
    setSelectedSetting,
    setPassword,



    popupButtonDimentions,



    handleLogout,



    styles,
  } = useSettingsHelpers;

  return (
    <View
      style={{ ...gridArea(844, 9, [0, 1, 844, 8]), zIndex: 200, alignItems: 'center', justifyContent: 'center' }}
    >
      <View style={{ ...styles.popup, paddingHorizontal: getResponsiveWidth(16), paddingVertical: getResponsiveHeight(24), width: getResponsiveWidth(358) }}>
        <Text style={{ ...styles.popupHeader }}>Log Out</Text>
        <Text style={{ marginTop: getResponsiveHeight(20), ...styles.normalText }}>Are you sure you want to log out?</Text>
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
            style={{
              ...styles.popupButton,
              backgroundColor: '#cf6679',
              alignItems: 'center',
              justifyContent: 'center',
              ...popupButtonDimentions,
            }}
            onPress={() => handleLogout()}
          >
            <Text style={{ ...styles.popupButtonText }}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Logout;
