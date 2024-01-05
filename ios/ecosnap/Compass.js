import { Image, Text, View } from 'react-native';
import { useUniversalState } from '../Context';
import { TextPath } from 'react-native-svg';
import { useEffect, useState } from 'react';

const Compass = ({ bearing, dir }) => {
  const { deviceWidth } = useUniversalState();
  const [firstLeft, setFirstLeft] = useState(-2520 + deviceWidth / 2);
  const [secondLeft, setSecondLeft] = useState(deviceWidth / 2);

  const renderTicks = () => {
    const dirMap = {
      0: { name: 'North', value: 'N', bearing: 0 },
      45: { name: 'North East', value: 'NE', bearing: 45 },
      90: { name: 'East', value: 'E', bearing: 90 },
      135: { name: 'South East', value: 'SE', bearing: 135 },
      180: { name: 'South', value: 'S', bearing: 180 },
      225: { name: 'South West', value: 'SW', bearing: 225 },
      270: { name: 'West', value: 'W', bearing: 270 },
      315: { name: 'North West', value: 'NW', bearing: 315 },
    };
    const arr = Array(360).fill('');
    return arr.map((tick, idx) => {
      return dirMap[idx] ?
          <View
            key={idx}
            style={{
              height: 20,
              width: 1,
              backgroundColor: 'white',
              margin: 6,
              position: 'relative',
              overflow: 'visible',
            }}
          >
            <Text
              style={{
                position: 'absolute',
                top: -30,
                left: dirMap[idx].value.length > 1 ? -9 : -4,
                width: dirMap[idx].value.length > 1 ? 19 : 9,
              }}
            ></Text>
          </View>
        : <View key={idx} style={{ height: 5, width: 1, backgroundColor: 'white', margin: 6 }}></View>;
    });
  };

  return (
    <View style={{ width: deviceWidth, height: 20, display: 'flex', flexDirection: 'row', position: 'relative' }}>
      {/* <View style={{display: "flex", flexDirection: "row", alignItems: "center", position: "absolute", right: deviceWidth - secondLeft}}>
                {renderTickty
                    
                    
                    ^s()}
            </View> */}
      <View
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          position: 'absolute',
          transform: [{ translateX: bearing - 585 }],
        }}
      >
        {/* {renderTicks()} */}
        {/* {renderTicks()}
                {renderTicks()} */}
        <Image
          resizeMode='contain'
          style={{ overflow: 'visible', height: 40, width: 585 }}
          source={require('./ecoSnap-optimize-start-ticks.png')}
        />
        <Image
          resizeMode='contain'
          style={{ overflow: 'hidden', height: 40, width: 4680 }}
          source={require('./ecoSnap-ticks.png')}
        />
        <Image
          resizeMode='contain'
          style={{ overflow: 'visible', height: 40, width: 1170 }}
          source={require('./ecoSnap-optimize-end-ticks.png')}
        />
      </View>
    </View>
  );
};

export default Compass;
