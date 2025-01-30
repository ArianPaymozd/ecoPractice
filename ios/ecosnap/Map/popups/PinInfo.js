import RedPin from '../../assets/images/pin-red.svg';
import BluePin from '../../assets/images/pin-blue.svg';
import GreenPin from '../../assets/images/pin-green.svg';
import { useUniversalState } from '../../../Context';
import { Text, TouchableOpacity, View } from 'react-native';
import EcoButton from '../../../ecoUI/EcoButton';
import Popup from '../../../ecoUI/Popup';

const PinInfo = ({ useMapHelpers }) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
    isTablet,
  } = useUniversalState();

  const helpers = useMapHelpers;
  const {
    showInfo, setShowInfo,
  } = helpers;

  return (
    <Popup
      title={'Photo Stations'}
    >
      <View
        style={{
          marginLeft: getResponsiveWidth(8),
          marginTop: getResponsiveHeight(24),
          alignItems: 'center',
          flexDirection: "row"
        }}
      >
        <RedPin width={getResponsiveWidth(16)} height={getResponsiveHeight(32)} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: getResponsiveHeight(14),
            color: '#EDEDED',
            marginLeft: getResponsiveWidth(16),
          }}
        >
          Photo Stations
        </Text>
      </View>
      <View
        style={{
          marginLeft: getResponsiveWidth(8),
          marginTop: getResponsiveHeight(24),
          alignItems: 'center',
          flexDirection: "row"
        }}
      >
        <BluePin width={getResponsiveWidth(16)} height={getResponsiveHeight(32)} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: getResponsiveHeight(14),
            color: '#EDEDED',
            marginLeft: getResponsiveWidth(16),
          }}
        >
          One-off Photos
        </Text>
      </View>
      <View
        style={{
          marginLeft: getResponsiveWidth(8),
          marginTop: getResponsiveHeight(24),
          alignItems: 'center',
          flexDirection: "row", 
          marginBottom: getResponsiveHeight(28)
        }}
      >
        <GreenPin width={getResponsiveWidth(16)} height={getResponsiveHeight(32)} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: getResponsiveHeight(14),
            color: '#EDEDED',
            marginLeft: getResponsiveWidth(16),
          }}
        >
          Currently Selected
        </Text>
      </View>
      <View style={{
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <EcoButton 
          subtext={'Close'}
          borderColor='#707070'
          border={true}
          onPress={() => setShowInfo(false)}
          width={isTablet ? 187 : 171}
        />
      </View>
    </Popup>
  )
}

export default PinInfo;