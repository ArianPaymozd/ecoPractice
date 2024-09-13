import RedPin from '../../assets/images/pin-red.svg';
import BluePin from '../../assets/images/pin-blue.svg';
import GreenPin from '../../assets/images/pin-green.svg';
import { useUniversalState } from '../../../Context';
import { Text, TouchableOpacity, View } from 'react-native';

const PinInfo = ({ useMapHelpers }) => {
  const {
    deviceHeight,
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState();

  const helpers = useMapHelpers;
  const {
    showInfo, setShowInfo,
  } = helpers;

  return (
    <View
      style={{
        position: 'absolute',
        width: deviceWidth,
        height: deviceHeight,
        top: 0,
        left: 0,
        backgroundColor: 'rgba(0,0,0,0.83)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 30,
      }}
    >
      <View
        style={{
          width: getResponsiveWidth(358),
          height: getResponsiveHeight(261),
          borderRadius: 7,
          backgroundColor: '#1e1e1e',
          paddingHorizontal: getResponsiveWidth(16),
        }}
      >
      <View
        style={{
          marginLeft: getResponsiveWidth(8),
          marginTop: getResponsiveHeight(24),
          alignItems: 'center',
          flexDirection: "row"
        }}
      >
        <RedPin width={getResponsiveWidth(18)} height={getResponsiveHeight(32)} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: getResponsiveHeight(14),
            color: '#EDEDED',
            marginLeft: getResponsiveWidth(24),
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
        <BluePin width={getResponsiveWidth(18)} height={getResponsiveHeight(32)} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: getResponsiveHeight(14),
            color: '#EDEDED',
            marginLeft: getResponsiveWidth(24),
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
          flexDirection: "row"
        }}
      >
        <GreenPin width={getResponsiveWidth(18)} height={getResponsiveHeight(32)} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: getResponsiveHeight(14),
            color: '#EDEDED',
            marginLeft: getResponsiveWidth(24),
          }}
        >
          Currently Selected
        </Text>
      </View>
      <TouchableOpacity
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          width: getResponsiveWidth(326),
          height: getResponsiveHeight(41),
          marginTop: getResponsiveHeight(28),
          borderRadius: 29,
          borderWidth: 1.5,
          borderColor: '#5D5D5D',
        }}
        onPress={() => setShowInfo(false)}
      >
        <Text
          style={{
            fontFamily: 'Poppins-SemiBold',
            fontSize: getResponsiveHeight(14),
            color: '#F1F1F1',
          }}
        >
          Close
        </Text>
      </TouchableOpacity>
      </View>
    </View>
  )
}

export default PinInfo;