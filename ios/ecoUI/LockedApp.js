import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';
import EcoLocked from '../assets/EcoLocked';


const LockedApp = ({ appName, color }) => {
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
				width: Device.deviceType='TABLET' ? getResponsiveWidth(348) : getResponsiveWidth(171),
				borderColor: {color},
				borderWidth: Device.deviceType='TABLET' ? getResponsiveHeight(2.3) : getResponsiveHeight(1.5),
				borderRadius: 5,
				height: Device.deviceType='TABLET' ? getResponsiveHeight(138) : getResponsiveHeight(118),
				flexDirection: 'column',
				justifyContent: 'center',
				alignItems: 'center',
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
    </View>
  );
};

export default LockedApp;