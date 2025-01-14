import { Keyboard, KeyboardAvoidingView, Platform, Pressable, View, TouchableOpacity, Text } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useUniversalState } from '../Context';
import * as Device from 'expo-device';
import EcoCloseOffline from '../assets/EcoCloseOffline.svg';
import { useDispatch } from 'react-redux';
import { hideOfflineMessage } from '../slices/globalValuesSlice';

const Alert = ({ subtext }) => {
  const { 
    deviceHeight, 
    deviceWidth, 
    getResponsiveWidth, 
    getResponsiveHeight,
    showOfflineMessage,
  } = useUniversalState();

  const dispatch = useDispatch();

  return ( 
    <>
    {
      showOfflineMessage &&       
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
  }}
        >
          <Animated.View
            exiting={FadeOut}          
            style={{
              width: Device.deviceType===2 ? getResponsiveWidth(348) : getResponsiveWidth(358),
              backgroundColor: '#434343',
              borderRadius: 7,
              paddingHorizontal: getResponsiveWidth(16),
              flexDirection: 'row',
              paddingVertical: getResponsiveHeight(16),
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: Device.deviceType===2 ? getResponsiveHeight(56) : getResponsiveHeight(60),
            }}
          >
            <Text
              style={{
                color: '#F1F1F1',
                fontSize: Device.deviceType===2 ? getResponsiveHeight(15) : getResponsiveHeight(14),
                fontFamily: 'Poppins-Medium',
                width: Device.deviceType===2 ? getResponsiveWidth(263) : getResponsiveWidth(288),
              }}
            >
              {subtext}
            </Text>
            <TouchableOpacity onPress={() => dispatch(hideOfflineMessage())}>
              <EcoCloseOffline 
                height={Device.deviceType===2 ? getResponsiveHeight(24) : getResponsiveHeight(25)}
                width={Device.deviceType===2 ? getResponsiveWidth(24) : getResponsiveWidth(25)}
              />
            </TouchableOpacity>
          </Animated.View>
        </View>
    }
    </>
  );
};

export default Alert;