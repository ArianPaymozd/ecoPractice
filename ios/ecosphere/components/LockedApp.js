import { Text, View } from 'react-native';
import EcoLock from '../assets/icons/EcoLock.svg';
import { useUniversalState } from '../../Context';

const LockedApp = ({ app, color, height = 118 }) => {
  const { deviceWidth } = useUniversalState();
  return (
    <View>
      <View
        style={{
          borderColor: color,
          borderWidth: 1.5,
          borderRadius: 8,
          height: height,
          width: deviceWidth / 2 - 28,
          padding: 16,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <View style={{ marginBottom: 16 }}>
          <EcoLock stroke={color} />
        </View>
        <Text style={{ color: color, fontSize: 14, fontFamily: 'Poppins-SemiBold' }}>{app}</Text>
      </View>
    </View>
  );
};

export default LockedApp;
