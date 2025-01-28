import {
  Image,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { useUniversalState } from '../../../../Context';

import EcoBack from '../../../assets/icons/EcoBack.svg';

import SlideUp from '../../../../universalComponents/SlideUp';
import SvgButton from '../../../../ecoUI/SvgButton';
import EcoButton from '../../../../ecoUI/EcoButton';

const LogoPage = ({useSettingsHelpers}) => {

  const {
    logo,
    getResponsiveHeight,
    getResponsiveWidth,
    isTablet,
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
        style={{ marginTop: getResponsiveHeight(32), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <SvgButton
            style={{ marginRight: getResponsiveWidth(14) }}
            onPress={() => {
              setSelectedSetting('');
              setNewLogo(null);
            }}
          >
            <EcoBack />
          </SvgButton>
          <Text style={{ ...styles.header }}>Organization Logo</Text>
        </View>
        <View>
          {newLogo &&
            <TouchableOpacity hitSlop={getResponsiveHeight(10)} onPress={() => handleUpdateLogo()}>
              <Text style={{ ...styles.saveText }}>Save</Text>
            </TouchableOpacity>
          }
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: getResponsiveHeight(10), paddingHorizontal: getResponsiveWidth(29), marginBottom: getResponsiveHeight(4) }}>
        <Text style={{ ...styles.subtitle }}>
          Upload an organization logo to display on your exported documents.
        </Text>
      </View>
      <View
        style={{
          marginTop: getResponsiveHeight(40),
          ...styles.dashedBorder,
          alignItems: 'center',
          height: getResponsiveHeight(230),
          justifyContent: 'center',
        }}
      >
        <TouchableOpacity onPress={() => handleLogoSelection()}>
          {!newLogo && logo && logo.length > 0 &&
            <Image source={{ uri: logo }} style={{ width: getResponsiveWidth(350), height: getResponsiveHeight(220), borderRadius: 10 }} />
          }
          {newLogo &&
            <Image source={{ uri: newLogo.uri }} style={{ width: getResponsiveWidth(359), height: getResponsiveHeight(230), borderRadius: 10 }} />
          }
        </TouchableOpacity>
      </View>
      <View style={{
        marginTop: getResponsiveHeight(48),
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: getResponsiveHeight(80),
      }}>
        <EcoButton
          subtext='Select Photo'
          color= '#76B1CC'
          width={358}
          onPress={() => handleLogoSelection()}
        />
      </View>
    </SlideUp>
  );
};

export default LogoPage;
