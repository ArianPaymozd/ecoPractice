import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';


const EcoButton = ({ handler, children }) => {
  const { 
    deviceHeight, 
    deviceWidth, 
    getResponsiveWidth, 
    getResponsiveHeight 
  } = useUniversalState();
  
  return ( 
    <TouchableOpacity
			onPress={() => handler}
      style={{
				borderRadius: 9999,
				alignItems: 'center',
				justifyContent: 'center',
				paddingVertical: Device.deviceType='TABLET' ? getResponsiveHeight(8) : getResponsiveHeight(9),
				borderWidth: Device.deviceType='TABLET' ? 2 : 1.5
      }}
    >
			<Text
				style={{
					color: '#F1F1F1',
					fontSize: Device.deviceType='TABLET' ? getResponsiveHeight(13) : getResponsiveHeight(14),
					fontFamily: 'Poppins-SemiBold',
				}}
			>
				{children}
			</Text>
    </TouchableOpacity>
  );
};

export default EcoButton;