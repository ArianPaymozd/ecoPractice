import {
    Text,
    TouchableOpacity,
  } from 'react-native';
  import React from 'react';
  import { LinearGradient } from 'expo-linear-gradient';
  import { useUniversalState } from '../../../Context';
  
  
  const TwoButtonGradient = ({
    zIndex = 10,
    height = getResponsiveHeight(88), 
    leftText = "Cancel",
    rightText = "Accept",
    leftBackground = "#5e5e5e", 
    rightBackground = "#76b1cc", 
    leftColor = "#f1f1f1", 
    rightColor = "#f1f1f1", 
    leftDisabled = false,
    rightDisabled = false,
    leftHandler = () => {},
    rightHandler = () => {},
  }) => {
  
    const {
      getResponsiveHeight,
      getResponsiveWidth,
      deviceWidth,
    } = useUniversalState();


    return (
        <LinearGradient
          start={[0, 0]}
          end={[0, 1]}
          colors={['transparent', '#222222']}
          style={{ 
            height: getResponsiveHeight(height),
            width: "100%",
            position: 'absolute',
            bottom: 0,
            left: 0,
            paddingHorizontal: getResponsiveWidth(16),
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: zIndex,
           }}
        >
          <TouchableOpacity
              style={{
                backgroundColor: leftBackground,
                borderRadius: 99,
                width: getResponsiveWidth(171),
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: getResponsiveHeight(10),
              }}
              onPress={() => leftHandler()}
              disabled={leftDisabled}
          >
            <Text 
              style={{ 
                fontFamily: 'Poppins-SemiBold',
                fontSize: getResponsiveHeight(14),
                color: leftColor
              }}
            >
              {leftText}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
              style={{
                borderRadius: 99,
                paddingVertical: getResponsiveHeight(10),
                backgroundColor: rightBackground,
                width: getResponsiveWidth(171),
                alignItems: 'center',
                justifyContent: 'center',
              }}
              disabled={rightDisabled}
              onPress={() => rightHandler()}
          >
            <Text 
              style={{ 
                fontFamily: 'Poppins-SemiBold',
                fontSize: getResponsiveHeight(14),
                color: rightColor
              }}
            >
              {rightText}
            </Text>
          </TouchableOpacity>
        </LinearGradient>
    )
}

export default TwoButtonGradient;