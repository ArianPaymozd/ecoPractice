import React from 'react';
import { useUniversalState } from '../../../Context';
import { Text, TouchableOpacity, View } from 'react-native';
import { gridArea } from '../../../layoutHelpers';
import EcoButton from '../../../ecoUI/EcoButton';


const Deselecting = ({useMapHelpers}) => {

  const {
    deviceWidth,
    getResponsiveWidth,
    getResponsiveHeight,
  } = useUniversalState();

  const {
    setDeselecting,



    deselectMarker
  } = useMapHelpers


  return (
    <View style={{ ...gridArea(844, 9, [0, 0, 844, 9]), backgroundColor: 'rgba(0,0,0,0.83)', zIndex: 99999999 }}>
      <View style={{ ...gridArea(844, 9, [0, 1, 844, 8]), justifyContent: 'center' }}>
        <View
          style={{
            zIndex: 100,
            borderRadius: 7,
            backgroundColor: '#1e1e1e',
            paddingHorizontal: getResponsiveWidth(16),
            paddingVertical: getResponsiveHeight(24),
            justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: getResponsiveHeight(16), fontFamily: 'Poppins-SemiBold', color: '#f1f1f1' }}>WARNING</Text>
          <Text style={{ fontSize: getResponsiveHeight(13), fontFamily: 'Poppins-Regular', color: '#ededed', marginTop: getResponsiveHeight(16) }}>
            You have unsaved changes. Leaving this page will result in the loss of your progress.
          </Text>
          <View
            style={{
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: getResponsiveHeight(52),
              flexDirection: 'row',
            }}
          >
            <EcoButton 
              subtext={'Cancel'}
              borderColor='#707070'
              border={true}
              onPress={() => {
                setDeselecting(false);
              }}
            />
            <EcoButton 
              subtext={'Leave'}
              color={'#cf6679'}
              onPress={() => {
                deselectMarker();
                setDeselecting(false);
                
              }}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default Deselecting;
