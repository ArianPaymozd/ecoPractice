import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity, Text } from 'react-native';
import Animated, { FadeIn, FadeInLeft, FadeOut, SlideInDown, SlideOutDown, FadeInRight, SlideInLeft, SlideInRight, SlideOutLeft, SlideOutRight} from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import EcoBackArrow from '../assets/EcoBackArrow.svg';;


const Drawer = ({ isLeft=true, width=396, toggler, items, title, }) => {
  const { 
    deviceHeight, 
    deviceWidth, 
    getResponsiveTabletHeight,
    getResponsiveTabletWidth,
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
      >
        <Pressable style={{ width: '100%', height: '100%' }} onPress={() => toggler(false)}></Pressable>
      </Animated.View>
      <Animated.View
        entering={isLeft ? SlideInLeft : SlideInRight}
        exiting={isLeft ? SlideOutLeft : SlideOutRight}
        style={{
          width: width,
          backgroundColor: '#2f2f2f',
          borderTopLeftRadius: isLeft ? 0 : 5,
					borderTopRightRadius: isLeft ? 5 : 0,
					borderBottomLeftRadius: isLeft ? 0 : 5,
					borderBottomRightRadius: isLeft ? 5 : 0,
          paddingHorizontal: getResponsiveWidth(40),
          flexDirection: 'column',
          paddingVertical: getResponsiveHeight(24),
          height: deviceHeight,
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