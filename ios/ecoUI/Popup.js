import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';

const Popup = ({ title, children }) => {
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
          width: getResponsiveWidth(358),
          backgroundColor: '#1e1e1e',
          borderRadius: 7,
          paddingHorizontal: getResponsiveWidth(16),
          flexDirection: 'column',
        }}
      >
        <Text
          style={{
            color: '#F1F1F1',
            fontSize: getResponsiveHeight(16),
            marginTop: getResponsiveHeight(24),
          }}
        >
          {title}
        </Text>
        <View
          style={{
            marginTop: getResponsiveHeight(16),
            marginBottom: getResponsiveHeight(24),
          }}
        >
          {children}
        </View>
      </Animated.View>
    </View>
  );
};

export default Popup;