import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, Text } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';
import EcoClose from '../assets/x.svg';
import SvgButton from './SvgButton';

const Popup = ({ 
  title, 
  children, 
  subtext='', 
  closeButton=false,
  closeHandler,
  width=Device.deviceType===2 ? 348 : 358,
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
          width: Device.deviceType===2 ? getResponsiveTabletWidth(width) : getResponsiveWidth(width),
          backgroundColor: '#171717',
          borderRadius: 5,
          paddingHorizontal: Device.deviceType===2 ? getResponsiveTabletWidth(16) : getResponsiveWidth(16),
          flexDirection: 'column',
          paddingVertical: Device.deviceType===2 ? getResponsiveTabletHeight(24) : getResponsiveHeight(24),
        }}
      >
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Text
            style={{
              color: '#F1F1F1',
              fontSize: Device.deviceType===2 ? getResponsiveTabletHeight(17) : getResponsiveHeight(15.5),
              fontFamily: 'Poppins-SemiBold',
            }}
          >
            {title}
          </Text>
          {closeButton && (
            <SvgButton
              onPress={closeHandler}
            >
              <EcoClose />
            </SvgButton>
          )}
        </View>
				{subtext.length > 0 && (
					<Text style={{
						fontSize: Device.deviceType===2 ? getResponsiveTabletHeight(13) : getResponsiveHeight(13),
						color: '#cccccc',
						fontFamily: 'Poppins-Regular',
						marginTop: Device.deviceType === 2 ? getResponsiveTabletHeight(12) : getResponsiveHeight(16),
					}}>
						{subtext}
					</Text>
				)}
        <Pressable onPress={() => Keyboard.dismiss()}> 
          <View style={{
            marginTop: Device.deviceType===2 ? getResponsiveTabletHeight(48) : !subtext.length ? 0 : getResponsiveHeight(52),
          }}>
            {children}
          </View>
        </Pressable>
      </Animated.View>
    </KeyboardAvoidingView>
  );
};

export default Popup;