import { 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput, 
  KeyboardAvoidingView 
} from "react-native"
import { useUniversalState } from "../../../../Context"
import SlideUp from "../../../../universalComponents/SlideUp"

import EcoX from '../../../assets/icons/EcoX.svg';
import EcoBackArrow from '../../../../assets/EcoBackArrow.svg';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useEffect } from "react";


const FindAndReplace = ({useModalHelpers, setShowModal}) => {
  const {
    deviceWidth,
    deviceHeight,
    getResponsiveWidth,
    getResponsiveHeight,
    useKeyboard,
  } = useUniversalState()

  const {
    setShowFindAndReplace,
    replacingText, setReplacingText,
    findText, setFindText,


    handleReplaceText,


    styles,
  } = useModalHelpers
  const keyboardHeight = useKeyboard()
  const height = useSharedValue(0)

  const heightStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: withTiming(-height.value) }]
  }))

  useEffect(() => {
    height.value = keyboardHeight
  }, [keyboardHeight])


  return (
    <>
      <View style={{
        paddingHorizontal: getResponsiveWidth(16),
        zIndex: 25,
        backgroundColor: '#1E1E1E',  
        height: getResponsiveHeight(170),
      }}>
        <TouchableOpacity
          onPress={() => setShowModal(false)}
          style={{ 
            marginTop: getResponsiveHeight(76),
            width: getResponsiveHeight(32),
            height: getResponsiveHeight(32),
          }}
        >
          <EcoX />
        </TouchableOpacity>
      </View>

        <Animated.View style={[{
          position: 'absolute',
          bottom: 0,
          paddingHorizontal: getResponsiveWidth(16),
          backgroundColor: '#1E1E1E', 
        }, heightStyle]}>
          <View style={{
            marginTop: getResponsiveHeight(16),
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <TextInput
              placeholder="Find"
              placeholderTextColor= '#cccccc'
              value={findText}
              onChangeText={setFindText}
              style={{
                ...styles.findReplaceBox, 
                width: getResponsiveWidth(358),
                paddingVertical: getResponsiveHeight(8),
                paddingHorizontal: getResponsiveWidth(12),
              }}
              numberOfLines={1}
            />
            {/* <TouchableOpacity 
              width={getResponsiveWidth(6)} 
              height={getResponsiveHeight(12)}
              style={{ 
                transform: [{ rotate: '270deg' }],
                marginRight: getResponsiveWidth(28),
                marginLeft: getResponsiveWidth(20),
               }}
              >
              <EcoBackArrow />
            </TouchableOpacity>

            <TouchableOpacity 
              width={getResponsiveWidth(6)} 
              height={getResponsiveHeight(12)}
              style={{ transform: [{ rotate: '90deg' }] }}
              >
              <EcoBackArrow />
            </TouchableOpacity> */}
          </View>
          <View style={{
            marginTop: getResponsiveHeight(12),
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: getResponsiveHeight(16),
            justifyContent: 'space-between',
          }}>
            <TextInput
              placeholder="Replace with"
              placeholderTextColor= '#cccccc'
              value={replacingText}
              onChangeText={setReplacingText}
              style={{
                ...styles.findReplaceBox,
                width: getResponsiveWidth(192),
                paddingVertical: getResponsiveHeight(8),
                paddingHorizontal: getResponsiveWidth(12),
              }}
              numberOfLines={1}
            />
            <TouchableOpacity 
              style={{
                ...styles.findReplaceBox,
                borderRadius: 4,
                paddingVertical: getResponsiveHeight(8),
                width: getResponsiveWidth(158),
                alignItems: 'center',
              }}
              onPress={() => handleReplaceText()}
            >
              <Text style={{
                fontFamily: 'Inter-Regular',
                fontSize: getResponsiveHeight(14),
                color: '#ededed',
              }}>
                Replace
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
    </>
  )
}

export default FindAndReplace