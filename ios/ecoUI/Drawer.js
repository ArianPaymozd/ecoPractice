import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeInLeft, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';

const Drawer = ({ children, isLeft, width=Device.deviceType==='TABLET' ? 145 : 155 }) => {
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
        entering={isLeft ? FadeInLeft : FadeInRight}
        exiting={isLeft ? FadeOutRight : FadeInLeft}
        style={{
          width: getResponsiveWidth(396),
          backgroundColor: '#1e1e1e',
          borderTopLeftRadius: isLeft ? 0 : 5,
					borderTopRightRadius: isLeft ? 5 : 0,
					borderBottomLeftRadius: isLeft ? 0 : 5,
					borderBottomRightRadius: isLeft ? 5 : 0,
          paddingHorizontal: getResponsiveWidth(40),
          flexDirection: 'column',
          paddingVertical: getResponsiveHeight(24),
        }}
      >
        <View>
          {children}
        </View>
      </Animated.View>
    </View>
  );
};

export default Drawer;