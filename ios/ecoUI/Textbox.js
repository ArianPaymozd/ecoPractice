import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';

const Textbox = ({ children }) => {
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
        marginBottom: Device.deviceType='TABLET' ? getResponsiveHeight(48) : getResponsiveHeight(108),
      }}
    >
      <Animated.View
        entering={FadeIn}
        exiting={FadeOut}
        style={{
          width: Device.deviceType='TABLET' ? getResponsiveWidth(348) : getResponsiveWidth(358),
          backgroundColor: 'rgba(30,30,30,0.85)',
          borderRadius: 5,
          paddingHorizontal: getResponsiveWidth(16),
          paddingVertical: getResponsiveHeight(16),
					alignItems: 'center',
					justifyContent: 'center',
        }}
      >
        <Text
          style={{
            color: '#F1F1F1',
            fontSize: Device.deviceType='TABLET' ? getResponsiveHeight(16) : getResponsiveHeight(14),
            fontFamily: 'Poppins-Medium',
          }}
        >
          {children}
        </Text>
      </Animated.View>
    </View>
  );
};

export default Textbox;