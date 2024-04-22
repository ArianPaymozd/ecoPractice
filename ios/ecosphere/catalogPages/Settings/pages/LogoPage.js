import {
  Image,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { useUniversalState } from '../../../../Context';

import EcoBack from '../../../assets/icons/EcoBack.svg';

import SlideUp from '../../../../universalComponents/SlideUp';

const LogoPage = ({useSettingsHelpers}) => {

  const {
    logo,
    getResponsiveHeight,
  } = useUniversalState();

  const {
    setSelectedSetting,
    newLogo, setNewLogo,



    
    handleLogoSelection,
    handleUpdateLogo,



    styles,
  } = useSettingsHelpers;


  return (
    <SlideUp
      toggler={() => {
        setSelectedSetting('');
        setNewLogo(null);
      }}
      padding={true}
      avoid={false}
    >
      <View
        style={{ marginTop: 32, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity
            style={{ width: 29 }}
            onPress={() => {
              setSelectedSetting('');
              setNewLogo(null);
            }}
          >
            <EcoBack />
          </TouchableOpacity>
          <Text style={{ ...styles.header }}>Organization Logo</Text>
        </View>
        <View>
          {newLogo &&
            <TouchableOpacity onPress={() => handleUpdateLogo()}>
              <Text style={{ ...styles.saveText }}>Save</Text>
            </TouchableOpacity>
          }
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
        <View style={{ width: 29 }}></View>
        <Text style={{ ...styles.subtitle }}>
          Upload an organization logo to display on your exported documents.
        </Text>
      </View>
      <View
        style={{
          marginTop: 40,
          ...styles.dashedBorder,
          alignItems: 'center',
          height: 230,
          justifyContent: 'center',
        }}
      >
        <TouchableOpacity onPress={() => handleLogoSelection()}>
          {!newLogo && logo && logo.length > 0 &&
            <Image source={{ uri: logo }} style={{ width: 350, height: 220, borderRadius: 10 }} />
          }
          {newLogo &&
            <Image source={{ uri: newLogo.uri }} style={{ width: 359, height: 230, borderRadius: 10 }} />
          }
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={{ marginBottom: getResponsiveHeight(305) }} onPress={() => handleLogoSelection()}>
        <View style={{ marginTop: 48, alignItems: 'center', ...styles.longBlueButton }}>
          <Text style={{ ...styles.longButtonText }}>Select Photo</Text>
        </View>
      </TouchableOpacity>
    </SlideUp>
  );
};

export default LogoPage;
