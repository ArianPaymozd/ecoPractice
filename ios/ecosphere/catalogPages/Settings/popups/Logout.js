import {
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { gridArea } from '../../../../layoutHelpers';

const Logout = ({useSettingsHelpers}) => {

  const {
    setSelectedSetting,
    setPassword,



    popupButtonDimentions,



    handleLogout,



    styles,
  } = useSettingsHelpers;

  return (
    <View
      style={{ ...gridArea(844, 9, [0, 1, 844, 8]), zIndex: 2, alignItems: 'center', justifyContent: 'center' }}
    >
      <View style={{ ...styles.popup, paddingHorizontal: 16, paddingVertical: 24, width: '100%' }}>
        <Text style={{ ...styles.popupHeader }}>Log Out</Text>
        <Text style={{ marginTop: 20, ...styles.normalText }}>Are you sure you want to log out?</Text>
        <View style={{ marginTop: 52, flexDirection: 'row', justifyContent: 'space-between' }}>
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
