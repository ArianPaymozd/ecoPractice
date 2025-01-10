import { Text, View } from 'react-native';
import EcoLock from '../assets/icons/EcoLock.svg';
import { useUniversalState } from '../../Context';

const LockedApp = ({ app, color, height = 118 }) => {
  const { deviceWidth, getResponsiveHeight, getResponsiveWidth, isTablet, getResponsiveTabletHeight, getResponsiveTabletWidth } = useUniversalState();
  return (
    <View>
      <View
        style={{
          borderColor: color,
          borderWidth: 1.5,
          borderRadius: 8,
          height: isTablet ? getResponsiveTabletWidth(height) : getResponsiveHeight(height),
          width: isTablet ? getResponsiveTabletWidth(348) : getResponsiveWidth(171),
          padding: getResponsiveHeight(16),
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <View style={{ marginBottom: isTablet ? getResponsiveTabletHeight(16) : getResponsiveHeight(16) }}>
          <EcoLock
            width={isTablet ? getResponsiveTabletWidth(24) : getResponsiveWidth(20)}
            height={isTablet ? getResponsiveTabletHeight(27) : getResponsiveHeight(23)}
            stroke={color}
          />
        </View>
        <Text style={{ color: color, fontSize: isTablet ? getResponsiveTabletHeight(17) : getResponsiveHeight(14), fontFamily: 'Poppins-SemiBold' }}>{app}</Text>
      </View>
    </View>
  );
};

export default LockedApp;
