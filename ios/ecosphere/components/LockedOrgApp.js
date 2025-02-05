import { Text, View } from 'react-native';
import EcoLock from '../assets/icons/EcoLock.svg';
import { useUniversalState } from '../../Context';
import * as Device from 'expo-device';

const LockedOrgApp = ({ app, color, }) => {
  const { 
    deviceWidth, 
    getResponsiveHeight, 
    getResponsiveWidth, 
    isTablet, 
    getResponsiveTabletHeight, 
    getResponsiveTabletWidth 
  } = useUniversalState();
  return (
    <View>
      <View
        style={{
          borderColor: color,
          borderWidth: 1,
          borderRadius: 4,
          height: isTablet ? getResponsiveTabletHeight(138) : getResponsiveHeight(118),
          width: isTablet ? getResponsiveTabletWidth(348) : getResponsiveWidth(358),
          padding: getResponsiveHeight(16),
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(20),
          flexDirection: 'row',
        }}
      >
        <EcoLock
          width={isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(20)}
          height={isTablet ? getResponsiveTabletHeight(27) : getResponsiveHeight(23)}
          stroke={color}
          strokeWidth={2}
        />
        <Text style={{ 
          color: color, 
          fontSize: isTablet ? getResponsiveTabletHeight(17) : getResponsiveHeight(15), 
          fontFamily: 'Poppins-SemiBold',
          marginLeft: getResponsiveWidth(18),
         }}
        >
          {app}
        </Text>
      </View>
    </View>
  );
};

export default LockedOrgApp;
