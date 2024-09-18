import { Image, StatusBar, View } from 'react-native';
import { useUniversalState } from '../../../../Context';

const Compass = ({ bearing }) => {
  const { 
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
    navBarHeight,
    deviceHeight,
   } = useUniversalState();

  return (
    <View style={{display: 'flex', flexDirection: 'row', position: 'relative' }}>
      <View
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          transform: [{ translateX: bearing - 585 }],
        }}
      >
        <Image
          resizeMode='contain'
          style={{ overflow: 'visible', height: getResponsiveWidth(40), width: 585 }}
          source={require('../../../assets/images/ecoSnap-optimize-start-ticks.png')}
        />
        <Image
          resizeMode='contain'
          style={{ overflow: 'hidden', height: getResponsiveWidth(40), width: 4680 }}
          source={require('../../../assets/images/ecoSnap-ticks.png')}
        />
        <Image
          resizeMode='contain'
          style={{ overflow: 'visible', height: getResponsiveWidth(40), width: 1170 }}
          source={require('../../../assets/images/ecoSnap-optimize-end-ticks.png')}
        />
      </View>
    </View>
  );
};

export default Compass;
