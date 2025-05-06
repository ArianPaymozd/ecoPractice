import { View } from 'react-native';
import { useUniversalState } from './Context';
import Ecosnap from './ecosnap';
import Ecosphere from './ecosphere/Ecosphere';
import Ecodocs from './ecodocs/EcoDocs';

const RenderApp = () => {
  const { appState, deviceHeight, deviceWidth } = useUniversalState();
  return (
    <>
      <View
        style={{
          height: deviceHeight,
          width: deviceWidth,
          position: 'absolute',
          top: 0,
          left: 0,
          backgroundColor: '#171717',
        }}
      >
        <Ecosphere />
      </View>
      {appState === 1 && (
        <View
          style={{
            height: deviceHeight,
            width: deviceWidth,
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 1,
            backgroundColor: '#171717',
          }}
        >
          <Ecosnap />
        </View>
      )}
      {appState === 2 && (
        <View
          style={{
            height: deviceHeight,
            width: deviceWidth,
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 1,
            backgroundColor: '#171717',
          }}
        >
          <Ecodocs />
        </View>
      )}
    </>
  );
};

export default RenderApp;
