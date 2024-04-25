import { Text, View } from 'react-native';
import EcoLock from '../assets/icons/EcoLock.svg';
import { useUniversalState } from '../../Context';

const LockedApp = ({ app, color, height = 118 }) => {
  const { deviceWidth, getResponsiveHeight, getResponsiveWidth } = useUniversalState();
  return (
    <View>
      <View
        style={{
          borderColor: color,
          borderWidth: 1.5,
          borderRadius: 8,
          height: getResponsiveHeight(height),
          width: getResponsiveWidth(171),
          padding: getResponsiveHeight(16),
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <View style={{ marginBottom: getResponsiveHeight(16) }}>
          <EcoLock stroke={color} />
        </View>
        <Text style={{ color: color, fontSize: getResponsiveHeight(14), fontFamily: 'Poppins-SemiBold' }}>{app}</Text>
      </View>
    </View>
  );
};

export default LockedApp;
