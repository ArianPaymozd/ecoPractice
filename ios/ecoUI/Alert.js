import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';
import EcoCloseOffline from '../assets/EcoCloseOffline.svg';

const Alert = ({ subtext, toggler }) => {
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
        justifyContent: 'flex-end',
        alignItems: 'center',
				marginBottom: Device.deviceType='TABLET' ? getResponsiveHeight(56) : getResponsiveHeight(72),
      }}
    >
      <Animated.View
        entering={FadeIn}
        exiting={FadeOut}
        style={{
          width: Device.deviceType='TABLET' ? getResponsiveWidth(348) : getResponsiveWidth(358),
          backgroundColor: '#1e1e1e',
          borderRadius: 5,
          paddingHorizontal: getResponsiveWidth(16),
          flexDirection: 'row',
          paddingVertical: getResponsiveHeight(16),
					justifyContent: 'space-between',
					alignItems: 'center',
        }}
      >
        <Text
          style={{
            color: '#F1F1F1',
            fontSize: Device.deviceType='TABLET' ? getResponsiveHeight(15) : getResponsiveHeight(13.5),
            fontFamily: 'Poppins-Medium',
						width: Device.deviceType='TABLET' ? getResponsiveWidth(263) : getResponsiveWidth(288),
          }}
        >
          {subtext}
        </Text>
				<TouchableOpacity onPress={() => toggler(false)}>
					<EcoCloseOffline 
						height={Device.deviceType='TABLET' ? getResponsiveHeight(24) : getResponsiveHeight(22)}
						width={Device.deviceType='TABLET' ? getResponsiveWidth(24) : getResponsiveWidth(22)}
					/>
				</TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default Alert;