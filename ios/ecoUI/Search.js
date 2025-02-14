import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity, TextInput } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import React, { useState } from 'react';
import * as Device from 'expo-device';
import EcoBackArrow from '../assets/EcoBackArrow.svg';
import EcoSearch from '../assets/EcoSearch.svg';
import EcoClearAll from '../assets/EcoClearAll.svg';
import SvgButton from './SvgButton';


const Search = ({ 
  placeholder='Search', 
  backHandler, 
  clearHandler, 
  autofocus=false, 
  value, 
  onChangeText,
  width=534,
  v1=true, 
}) => {

  const [isFocused, setIsFocused] = useState(false);

  const { 
    deviceHeight, 
    deviceWidth, 
    getResponsiveTabletWidth, 
    getResponsiveTabletHeight,
    getResponsiveHeight,
    getResponsiveWidth,
  } = useUniversalState();
  
  return ( 

    <Animated.View
      entering={FadeIn}
      exiting={FadeOut}
      style={{
        width: Device.deviceType===2 ? getResponsiveTabletWidth(width) : getResponsiveWidth(358),
        backgroundColor: '#0d0d0d',
        borderRadius: 5,
        paddingHorizontal: Device.deviceType===2 ? getResponsiveTabletWidth(16) : getResponsiveWidth(16),
        flexDirection: 'row',
        paddingVertical: Device.deviceType===2 ? getResponsiveTabletHeight(10) : getResponsiveHeight(10),
        alignItems: 'center',
        borderColor: isFocused ? '#3886C7' : '#696969',
        borderWidth: isFocused ? 1.25 : 1,
        justifyContent: 'space-between',
      }}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
      }}>
        {isFocused && v1 ?
          <SvgButton 
            onPress={backHandler}
          >
            <EcoBackArrow 
              width={Device.deviceType===2 ? getResponsiveTabletHeight(8) : getResponsiveHeight(9)}
              height={Device.deviceType===2 ? getResponsiveTabletHeight(14) : getResponsiveHeight(17)}
            />
          </SvgButton>
          :
          <EcoSearch 
            width={Device.deviceType===2 ? getResponsiveTabletWidth(20) : getResponsiveWidth(19)}
            height={Device.deviceType===2 ? getResponsiveTabletHeight(20) : getResponsiveHeight(18)}
          />
        }
        <TextInput 
          autoFocus={autofocus}
          placeholder={placeholder}
          placeholderTextColor='#7c7c7c'
          placeholderStyle='Lato-Regular'
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            marginLeft: Device.deviceType===2 ? getResponsiveTabletWidth(16) : getResponsiveWidth(16),
            color: '#F1F1F1',
            fontSize: Device.deviceType===2 ? getResponsiveTabletHeight(16) : getResponsiveHeight(14.5),
            fontFamily: 'Lato-Medium',
            maxWidth: Device.deviceType===2 ? getResponsiveTabletWidth(450) : getResponsiveWidth(275),
            width: Device.deviceType===2 ? getResponsiveTabletWidth(450) : getResponsiveWidth(275),
          }}
          numberOfLines={1}
          keyboardAppearance="dark"
        />
      </View>
      {isFocused &&
        <SvgButton onPress={clearHandler}>
          <EcoClearAll 
            height={Device.deviceType===2 ? getResponsiveTabletHeight(24) : getResponsiveHeight(22)}
            width={Device.deviceType===2 ? getResponsiveTabletWidth(24) : getResponsiveWidth(22)}
          />
        </SvgButton>
      }
    </Animated.View>
  );
};

export default Search;