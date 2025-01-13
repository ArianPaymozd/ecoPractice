import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity, Text } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';


const EcoButton = ({ subtext, disabled, border=false, color='transparent', borderColor='transparent', width=Device.deviceType==='TABLET' ? 145 : 155, textColor='#f1f1f1', onPress}) => {
  const { 
    deviceHeight, 
    deviceWidth, 
    getResponsiveWidth, 
    getResponsiveHeight 
  } = useUniversalState();
  
  return ( 
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={{
				borderRadius: 9999,
				alignItems: 'center',
				justifyContent: 'center',
				paddingVertical: Device.deviceType==='TABLET' ? getResponsiveHeight(8) : getResponsiveHeight(10),
				borderWidth: border ? (Device.deviceType==='TABLET' ? 2 : 1.3) : 0,
        width: width,
        backgroundColor: color,
        borderColor: borderColor,
      }}
    >
			<Text
				style={{
					color: textColor,
					fontSize: Device.deviceType==='TABLET' ? getResponsiveHeight(13) : getResponsiveHeight(14),
					fontFamily: 'Poppins-SemiBold',
				}}
			>
				{subtext}
			</Text>
    </TouchableOpacity>
  );
};

export default EcoButton;