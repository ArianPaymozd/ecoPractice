import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity, Text } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';


const ColoredSnapCard = ({ number=0, subtext, color }) => {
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
        zIndex: 100,
				width: Device.deviceType==='TABLET' ? getResponsiveWidth(231) : getResponsiveWidth(358),
				borderColor: color,
				borderWidth: Device.deviceType==='TABLET' ? getResponsiveHeight(1.5) : getResponsiveHeight(2),
				borderRadius: 6,
				flexDirection: 'column',
				justifyContent: 'center',
				paddingVertical: Device.deviceType==='TABLET' ? getResponsiveHeight(16) : getResponsiveHeight(16),
				paddingHorizontal: Device.deviceType==='TABLET' ? getResponsiveWidth(16) : getResponsiveHeight(24),
      }}
    >
			<Text
				style={{
					fontSize: Device.deviceType==='TABLET' ? getResponsiveHeight(15) : getResponsiveHeight(18),
					fontFamily: 'Poppins-SemiBold',
					color:'#F1F1F1',
				}}
			>
				{number === 0 ? 'One-off' : number === 1 ? '1 Photo' : `${number} Photos`}
			</Text>

			<Text style={{
				fontSize: Device.deviceType==='TABLET' ? getResponsiveHeight(14) : getResponsiveHeight(13),
				color: '#F1F1F1',
				fontFamily: 'Poppins-Italic',
				marginTop: Device.deviceType==='TABLET' ? getResponsiveHeight(16) : getResponsiveHeight(20),
			}}>
				{subtext}
			</Text>
    </View>
  );
};

export default ColoredSnapCard;