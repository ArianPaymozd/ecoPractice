import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity, TextInput } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';
import EcoBackArrow from '../assets/EcoBackArrow.svg';
import EcoSearch from '../assets/EcoSearch.svg';
import EcoClearAll from '../assets/EcoClearAll.svg';
import SvgButton from './SvgButton';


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
          width: Device.deviceType==='TABLET' ? getResponsiveWidth(534) : getResponsiveWidth(358),
          backgroundColor: '#0d0d0d',
          borderRadius: 5,
          paddingHorizontal: getResponsiveWidth(16),
          flexDirection: 'row',
          paddingVertical: getResponsiveHeight(10),
          alignItems: 'center',
          borderColor: searching ? '#3886C7' : '#696969',
          borderWidth: searching ? 1.25 : 1,
          justifyContent: 'center',
        }}
      >
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',  
        }}>
          {searching ?
            <SvgButton 
              onPress={backHandler}
            >
              <EcoBackArrow 
                width={Device.deviceType==='TABLET' ? getResponsiveHeight(8) : getResponsiveHeight(9)}
                height={Device.deviceType==='TABLET' ? getResponsiveHeight(14) : getResponsiveHeight(17)}
              />
            </SvgButton>
            :
            <EcoSearch 
              width={Device.deviceType==='TABLET' ? getResponsiveWidth(23) : getResponsiveWidth(19)}
              height={Device.deviceType==='TABLET' ? getResponsiveHeight(23) : getResponsiveHeight(18)}
            />
          }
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
              fontSize: Device.deviceType==='TABLET' ? getResponsiveHeight(16) : getResponsiveHeight(14.5),
              fontFamily: 'Lato-Medium',
              width: Device.deviceType==='TABLET' ? getResponsiveWidth(440) : getResponsiveWidth(288),
            }}
            numberOfLines={1}
          />
          {searching &&
            <SvgButton onPress={clearHandler}>
              <EcoClearAll 
                height={Device.deviceType==='TABLET' ? getResponsiveHeight(24) : getResponsiveHeight(22)}
                width={Device.deviceType==='TABLET' ? getResponsiveWidth(24) : getResponsiveWidth(22)}
              />
            </SvgButton>
          }
        </View>
      </Animated.View>
    </View>
  );
};

export default Search;