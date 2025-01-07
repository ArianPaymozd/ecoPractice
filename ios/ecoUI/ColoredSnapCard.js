import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';


const ColoredSnapCard = ({ number, directions }) => {
  const { 
    deviceHeight, 
    deviceWidth, 
    getResponsiveWidth, 
    getResponsiveHeight 
  } = useUniversalState();
  return ( 
    <TouchableOpacity
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 100,
				width: Device.deviceType='TABLET' ? getResponsiveWidth(348) : getResponsiveWidth(358),
				borderColor: {color},
				borderWidth: Device.deviceType='TABLET' ? getResponsiveHeight(2.3) : getResponsiveHeight(1.35),
				borderRadius: 5,
				flexDirection: 'column',
				// paddingVertical: Device.deviceType='TABLET' ? getResponsiveHeight(16),
				// paddingHorizontal: Device.deviceType='TABLET' ? getResponsiveWidth(24),
      }}
    >
			<View style={{
				flexDirection: 'column',
				justifyContent: 'center',
				alignItems: 'center',
			}}>
				<EcoLocked 
					width={Device.deviceType='TABLET' ? getResponsiveWidth(24) : getResponsiveWidth(20)}
					height={Device.deviceType='TABLET' ? getResponsiveHeight(27) : getResponsiveHeight(23)}
					stroke={color}
				/>
				<Text
					style={{
						color: {color},
						fontSize: Device.deviceType='TABLET' ? getResponsiveHeight(17) : getResponsiveHeight(14),
						fontFamily: 'Poppins-SemiBold',
						marginTop: getResponsiveHeight(16),
					}}
				>
					{appName}
				</Text>
			</View>
    </TouchableOpacity>
  );
};

export default ColoredSnapCard;