import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, Text } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';

const Popup = ({ title, children, subtext='' }) => {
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
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Animated.View
        entering={FadeIn}
        exiting={FadeOut}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: deviceWidth,
          height: deviceHeight,
          backgroundColor: 'rgba(0,0,0,0.83)',
        }}
      />
      <Animated.View
        entering={FadeIn}
        exiting={FadeOut}
        style={{
          width: Device.deviceType===2 ? getResponsiveWidth(348) : getResponsiveWidth(358),
          backgroundColor: '#1e1e1e',
          borderRadius: 5,
          paddingHorizontal: getResponsiveWidth(16),
          flexDirection: 'column',
          paddingVertical: getResponsiveHeight(24),
        }}
      >
        <Text
          style={{
            color: '#F1F1F1',
            fontSize: Device.deviceType===2 ? getResponsiveHeight(17) : getResponsiveHeight(17),
            fontFamily: 'Poppins-SemiBold',
          }}
        >
          {title}
        </Text>
				{subtext.length > 0 && (
					<Text style={{
						fontSize: getResponsiveHeight(13),
						color: '#cccccc',
						fontFamily: 'Poppins-Regular',
						marginTop: Device.deviceType === 2 ? getResponsiveHeight(12) : getResponsiveHeight(16),
					}}>
						{subtext}
					</Text>
				)}
        <View style={{
					marginTop: Device.deviceType===2 ? getResponsiveHeight(48) : getResponsiveHeight(52),
				}}>
          {children}
        </View>
      </Animated.View>
    </View>
  );
};

export default Popup;