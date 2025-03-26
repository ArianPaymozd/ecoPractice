import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity, Text } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';


const EcoButton = ({ 
  subtext, 
  disabled, 
  border=false, 
  color='transparent', 
  borderColor='transparent', 
  width=Device.deviceType===2 ? 145 : 155, 
  textColor='#f1f1f1', 
  onPress, 
  fontSize=Device.deviceType===2 ? 13.5 : 14,
  borderRadius=9999,
  paddingVertical=7.5,

}) => {
  
  const { 
    deviceHeight, 
    deviceWidth, 
    getResponsiveWidth, 
    getResponsiveHeight,
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
  } = useUniversalState();
  
  return ( 
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={{
				borderRadius: borderRadius,
				alignItems: 'center',
				justifyContent: 'center',
				paddingVertical: Device.deviceType===2 ? getResponsiveTabletHeight(8) : getResponsiveHeight(paddingVertical),
				borderWidth: border ? (Device.deviceType===2 ? 2 : 1.3) : 0,
        width: Device.deviceType===2 ? getResponsiveTabletWidth(width) : getResponsiveWidth(width),
        backgroundColor: disabled ? '#3f3f3f' : color,
        borderColor: borderColor,
      }}
    >
			<Text
				style={{
					color: disabled ? '#727272' : textColor,
					fontSize: Device.deviceType===2 ? getResponsiveTabletHeight(fontSize) : getResponsiveHeight(fontSize),
					fontFamily: 'Poppins-SemiBold',
				}}
			>
				{subtext}
			</Text>
    </TouchableOpacity>
  );
};

export default EcoButton;