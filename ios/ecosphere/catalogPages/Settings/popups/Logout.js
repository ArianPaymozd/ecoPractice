import {
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { gridArea } from '../../../../layoutHelpers';
import { useUniversalState } from '../../../../Context';
import EcoButton from '../../../../ecoUI/EcoButton';
import Popup from '../../../../ecoUI/Popup';

const Logout = ({useSettingsHelpers}) => {

  const {
    getResponsiveHeight,
    getResponsiveWidth,
    isTablet, 
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
  } = useUniversalState();

  const {
    setSelectedSetting,
    setPassword,



    popupButtonDimentions,



    handleLogout,



    styles,
  } = useSettingsHelpers;

  return (
    <Popup
      title={'Log Out'}
      subtext={'Are you sure you want to log out?'}
    >
      <View style={{flexDirection: 'row', justifyContent: 'space-between' }}>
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
          subtext={'Log out'}
          color={'#cf6679'}
          onPress={() => handleLogout()}
        />
      </View>
    </Popup>
  );
};

export default Logout;
