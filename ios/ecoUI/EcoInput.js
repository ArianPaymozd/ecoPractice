import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';

const EcoInput = ({ question, answer, placeholder, handler }) => {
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
          width: Device.deviceType===2 ? getResponsiveWidth(315) : getResponsiveWidth(325),
          flexDirection: 'column',
        }}
      >
        <Text
          style={{
            color: '#F1F1F1',
            fontSize: Device.deviceType===2 ? getResponsiveHeight(13.5) : getResponsiveHeight(12.5),
            fontFamily: 'Poppins-Medium',
						width: Device.deviceType===2 ? getResponsiveWidth(315) : getResponsiveWidth(325),
						marginBottom: Device.deviceType===2 ? getResponsiveHeight(20) : getResponsiveHeight(16),
          }}
        >
          {question}
        </Text>
				<TextInput
					style={{
						color: '#F1F1F1',
						fontSize: getResponsiveHeight(14),
						fontFamily: 'Poppins-Medium',
						width: Device.deviceType===2 ? getResponsiveWidth(315) : getResponsiveWidth(325),
						borderBottomWidth: 1.5,
						borderBottomColor: '#717171',
						paddingBottom: getResponsiveHeight(12),
					}}
					placeholder={placeholder}
					placeholderTextColor='#cccccc'
					value={answer}
					onChangeText={text => handler(text)}
          keyboardAppearance="dark"
				/>
      </Animated.View>
    </View>
  );
};

export default EcoInput;