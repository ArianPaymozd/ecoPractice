import { Image, StatusBar, View } from 'react-native';
import { useUniversalState } from '../../../../Context';

const Compass = ({ bearing }) => {
  const { 
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
    navBarHeight
   } = useUniversalState();

  return (
    <View style={{ width: deviceWidth - navBarHeight - StatusBar.currentHeight, height: getResponsiveHeight(20), display: 'flex', flexDirection: 'row', position: 'relative' }}>
      <View
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          position: 'absolute',
          transform: [{ translateX: bearing - getResponsiveHeight(585) }],
        }}
      >
        <Image
          resizeMode='contain'
          style={{ overflow: 'visible', height: getResponsiveHeight(40), width: getResponsiveWidth(585) }}
          source={require('../../../assets/images/ecoSnap-optimize-start-ticks.png')}
        />
        <Image
          resizeMode='contain'
          style={{ overflow: 'hidden', height: getResponsiveHeight(40), width: getResponsiveWidth(4680) }}
          source={require('../../../assets/images/ecoSnap-ticks.png')}
        />
        <Image
          resizeMode='contain'
          style={{ overflow: 'visible', height: getResponsiveHeight(40), width: getResponsiveWidth(1170) }}
          source={require('../../../assets/images/ecoSnap-optimize-end-ticks.png')}
        />
      </View>
    </View>
  );
};

export default Compass;
