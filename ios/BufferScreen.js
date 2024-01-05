import { Text, View } from 'react-native';
import { useUniversalState } from './Context';

const BufferScreen = ({ visible }) => {
  const { deviceHeight, deviceWidth, bufferProgress, buffering } = useUniversalState();
  if (!buffering) return;
  const width = deviceWidth * 0.5;
  return (
    <View
      style={{
        width: deviceWidth,
        height: deviceHeight,
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 1000,
        backgroundColor: 'blue',
      }}
    >
      <View
        style={{
          backgroundColor: 'black',
          width: width,
          height: 20,
          left: deviceWidth / 2 - width / 2,
          bottom: 200,
          position: 'absolute',
          justifyContent: 'center',
          alignItems: 'flex-start',
        }}
      >
        <View style={{ backgroundColor: 'white', width: (width - 4) * bufferProgress, height: 16 }} />
      </View>
    </View>
  );
};

export default BufferScreen;
