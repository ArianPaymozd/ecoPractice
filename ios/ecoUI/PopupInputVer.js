import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TextInput, Text } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';

const PopupInputVer = ({ 
  title, 
  children, 
  subtext='', 
  inputs=1, 
  inputTitle= inputs > 1 ? [] : '', 
  placeholder= inputs > 1 ? [] : '', 
  value=inputs > 1 ? [] : '', 
  onChangeText=inputs > 1 ? [] : '', 
  offset=-160,
}) => {
  const { 
    deviceHeight, 
    deviceWidth, 
    getResponsiveWidth, 
    getResponsiveHeight,
    getResponsiveTabletHeight, 
    getResponsiveTabletWidth,
    isTablet,
  } = useUniversalState();
  
  return ( 
    <KeyboardAvoidingView
      keyboardVerticalOffset={isTablet ? getResponsiveTabletHeight(offset) : getResponsiveHeight(offset)}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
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
          width: Device.deviceType===2 ? getResponsiveTabletWidth(348) : getResponsiveWidth(358),
          backgroundColor: '#1e1e1e',
          borderRadius: 5,
          paddingHorizontal: Device.deviceType===2 ? getResponsiveTabletWidth(16) : getResponsiveWidth(16),
          flexDirection: 'column',
          paddingVertical: Device.deviceType===2 ? getResponsiveTabletHeight(24) : getResponsiveHeight(24),
        }}
      >
        <Text
          style={{
            color: '#F1F1F1',
            fontSize: Device.deviceType===2 ? getResponsiveTabletHeight(17) : getResponsiveHeight(16),
            fontFamily: 'Poppins-SemiBold',
          }}
        >
          {title}
        </Text>
				{subtext.length > 0 && (
					<Text style={{
						fontSize: Device.deviceType===2 ? getResponsiveTabletHeight(13) : getResponsiveHeight(13),
						color: '#cccccc',
						fontFamily: 'Poppins-Regular',
						marginTop: Device.deviceType === 2 ? getResponsiveHeight(12) : getResponsiveHeight(16),
					}}>
						{subtext}
					</Text>
				)}
        <Pressable onPress={() => Keyboard.dismiss()}> 
          {inputs > 1 ? (
            Array.from({ length: inputs }).map((input, index) => (
              <>
              {index > 0 && (
                <View style={{marginTop: !subtext.length && Device.deviceType === 2 ? getResponsiveTabletHeight(8) : !subtext.length ? getResponsiveHeight(8) : subtext.length && Device.deviceType === 2 ? getResponsiveTabletHeight(4) : getResponsiveHeight(4)}}/>
              )}
              
              <Text style={{
                fontSize: Device.deviceType === 2 ? getResponsiveTabletHeight(13.5) : getResponsiveHeight(12.5),
                color: '#f1f1f1',
                fontFamily: 'Poppins-Medium',
                marginTop: !subtext.length && Device.deviceType === 2 ? getResponsiveTabletHeight(36) : !subtext.length ? getResponsiveHeight(36) : subtext.length && Device.deviceType === 2 ? getResponsiveTabletHeight(40) : getResponsiveHeight(40), 
                marginBottom: Device.deviceType===2 ? getResponsiveTabletHeight(20) : getResponsiveHeight(16),
              }}>
                {inputTitle[index]}
              </Text>

              <TextInput 
                placeholder={placeholder[index]}
                placeholderTextColor= '#cccccc'
                value = {value[index]}
                onChangeText={onChangeText[index]}
                style={{
                  borderBottomColor: '#717171',
                  borderBottomWidth: 1,
                  paddingBottom: Device.deviceType===2 ? getResponsiveTabletHeight(8) : getResponsiveHeight(8),
                  fontFamily: 'Poppins-Regular',
                  fontSize: Device.deviceType===2 ? getResponsiveTabletHeight(14) : getResponsiveHeight(14),
                  color: '#f1f1f1',
                }}
                keyboardAppearance="dark"
              />
            </>
            ))
          ) : (
            <>
              <Text style={{
                fontSize: Device.deviceType === 2 ? getResponsiveTabletHeight(13.5) : getResponsiveHeight(12.5),
                color: '#f1f1f1',
                fontFamily: 'Poppins-Medium',
                marginTop: !subtext.length && Device.deviceType === 2 ? getResponsiveTabletHeight(36) : !subtext.length ? getResponsiveHeight(36) : subtext.length && Device.deviceType === 2 ? getResponsiveTabletHeight(40) : getResponsiveHeight(40), 
                marginBottom: Device.deviceType===2 ? getResponsiveTabletHeight(20) : getResponsiveHeight(16),
              }}>
                {inputTitle}
              </Text>

              <TextInput 
                placeholder={placeholder}
                placeholderTextColor= '#cccccc'
                value = {value}
                onChangeText={onChangeText}
                style={{
                  borderBottomColor: '#717171',
                  borderBottomWidth: 1,
                  paddingBottom: Device.deviceType===2 ? getResponsiveTabletHeight(8) : getResponsiveHeight(8),
                  fontFamily: 'Poppins-Regular',
                  fontSize: Device.deviceType===2 ? getResponsiveTabletHeight(14) : getResponsiveHeight(14),
                  color: '#f1f1f1',
                }}
                keyboardAppearance="dark"
              />
            </>
          )}
        
          <View style={{
            marginTop: Device.deviceType===2 ? getResponsiveTabletHeight(48) : getResponsiveHeight(52),
          }}>
            {children}
          </View>
        </Pressable>
      </Animated.View>
    </KeyboardAvoidingView>
  );
};

export default PopupInputVer;