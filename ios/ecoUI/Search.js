import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity, TextInput } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';
import EcoSearchBackArrow from '../assets/EcoSearchBackArrow.svg';
import EcoSearch from '../assets/EcoSearch.svg';
import EcoClearAll from '../assets/EcoClearAll.svg';


const Search = ({ subtext, backHandler, clearHandler, searching=false, autofocus=false, searchValue, searchOnChange}) => {
  const { 
    deviceHeight, 
    deviceWidth, 
    getResponsiveWidth, 
    getResponsiveHeight 
  } = useUniversalState();
  return ( 
    <View
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: deviceWidth,
        height: deviceHeight,
        zIndex: 100,
        alignItems: 'center',
      }}
    >
      <Animated.View
        entering={FadeIn}
        exiting={FadeOut}
        style={{
          width: Device.deviceType='TABLET' ? getResponsiveWidth(534) : getResponsiveWidth(358),
          backgroundColor: '#0d0d0d',
          borderRadius: 4,
          paddingHorizontal: getResponsiveWidth(16),
          flexDirection: 'row',
          paddingVertical: getResponsiveHeight(12),
          alignItems: 'center',
          borderColor: searching ? '#3886C7' : '#696969',
          borderWidth: searching ? 1.25 : 1,
        }}
      >
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',  
        }}>
          <Pressable onPress={() => backHandler}>
            <EcoSearchBackArrow 
              width={Device.deviceType='TABLET' ? getResponsiveHeight(8) : getResponsiveHeight(9)}
              height={Device.deviceType='TABLET' ? getResponsiveHeight(14) : getResponsiveHeight(17)}
            />
          </Pressable>
          <TextInput 
            autoFocus={autofocus}
            placeholder={subtext}
            placeholderTextColor='#7c7c7c'
            placeholderStyle='Lato-Regular'
            value={searchValue}
            onChangeText={searchOnChange}
            style={{
              marginLeft: getResponsiveWidth(16),
              color: '#F1F1F1',
              fontSize: Device.deviceType='TABLET' ? getResponsiveHeight(16) : getResponsiveHeight(14),
              fontFamily: 'Lato-Medium',
              width: Device.deviceType='TABLET' ? getResponsiveWidth(440) : getResponsiveWidth(288),
            }}
            numberOfLines={1}
          />
        </View>
        <Pressable onPress={() => clearHandler}>
          <EcoCloseOffline 
            height={Device.deviceType='TABLET' ? getResponsiveHeight(24) : getResponsiveHeight(22)}
            width={Device.deviceType='TABLET' ? getResponsiveWidth(24) : getResponsiveWidth(22)}
          />
        </Pressable>
      </Animated.View>
    </View>
  );
};

export default Search;